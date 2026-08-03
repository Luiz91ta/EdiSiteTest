import { ChevronDown } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { notifyFormSuccess } from './FormSuccessToast'
import {
  isFormValid,
  createQuoteSchema,
  validateField,
  validateForm,
} from '../utils/formValidation'

const emptyValues = {
  name: '',
  surname: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  units: '',
  requestType: '',
  message: '',
  privacy: false,
}

const requiredFields = new Set([
  'name',
  'surname',
  'email',
  'address',
  'city',
  'requestType',
  'message',
])

function FieldLabel({ children, required, t }) {
  return (
    <span>
      {children}
      {required && <span className="required-mark" aria-hidden="true"> *</span>}
      <span className="sr-only">{required ? t('forms.requiredSuffix') : t('forms.optionalSuffix')}</span>
    </span>
  )
}

export default function QuoteForm() {
  const { t, i18n } = useTranslation()
  const quoteSchema = useMemo(() => createQuoteSchema(t), [t, i18n.resolvedLanguage])
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [edited, setEdited] = useState({})
  const formRef = useRef(null)
  const canSubmit = useMemo(() => isFormValid(quoteSchema, values), [values])

  const updateField = (name, value) => {
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setEdited((current) => ({ ...current, [name]: true }))
    if (touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(quoteSchema, name, value, nextValues),
      }))
    }
  }

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target
    updateField(name, type === 'checkbox' ? checked : value)
  }

  const handleBlur = (event) => {
    const { name, type, checked, value } = event.target
    if (!edited[name]) return
    const fieldValue = type === 'checkbox' ? checked : value
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({
      ...current,
      [name]: validateField(quoteSchema, name, fieldValue, values),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(quoteSchema, values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      const firstEditedError = Object.keys(nextErrors).find((name) => edited[name])
      if (firstEditedError) {
        setTouched((current) => ({ ...current, [firstEditedError]: true }))
        formRef.current?.querySelector(`[name="${firstEditedError}"]`)?.focus()
      }
      return
    }

    notifyFormSuccess('quote', t)
    setValues(emptyValues)
    setErrors({})
    setTouched({})
    setEdited({})
  }

  const shouldShowError = (name) => Boolean(edited[name] && touched[name] && errors[name])

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': shouldShowError(name),
    'aria-describedby': shouldShowError(name) ? `quote-${name}-error` : undefined,
    required: requiredFields.has(name),
  })

  const fieldError = (name) => shouldShowError(name)
    ? <span className="field-error" id={`quote-${name}-error`} role="alert">{errors[name]}</span>
    : null

  return (
    <form id="modulo-preventivo" ref={formRef} className="quote-form" onSubmit={handleSubmit} noValidate data-reveal="right">
      <div className="quote-form__heading">
        <span>{t('forms.quote.eyebrow')}</span>
        <h2>{t('forms.quote.title')}</h2>
        <p>{t('forms.quote.lead')}</p>
      </div>

      <div className="quote-form__fields">
        <label><FieldLabel required t={t}>{t('forms.quote.fields.name')}</FieldLabel><input {...fieldProps('name')} autoComplete="given-name" />{fieldError('name')}</label>
        <label><FieldLabel required t={t}>{t('forms.quote.fields.surname')}</FieldLabel><input {...fieldProps('surname')} autoComplete="family-name" />{fieldError('surname')}</label>
        <label><FieldLabel required t={t}>{t('forms.quote.fields.email')}</FieldLabel><input {...fieldProps('email')} type="email" autoComplete="email" />{fieldError('email')}</label>
        <label><FieldLabel t={t}>{t('forms.quote.fields.phone')}</FieldLabel><input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" />{fieldError('phone')}</label>
        <label className="quote-form__span-2"><FieldLabel required t={t}>{t('forms.quote.fields.address')}</FieldLabel><input {...fieldProps('address')} autoComplete="street-address" />{fieldError('address')}</label>
        <label><FieldLabel required t={t}>{t('forms.quote.fields.city')}</FieldLabel><input {...fieldProps('city')} autoComplete="address-level2" />{fieldError('city')}</label>
        <label><FieldLabel t={t}>{t('forms.quote.fields.units')}</FieldLabel><input {...fieldProps('units')} type="number" min="1" max="9999" inputMode="numeric" />{fieldError('units')}</label>
        <label className="quote-form__select-field">
          <FieldLabel required t={t}>{t('forms.quote.fields.requestType')}</FieldLabel>
          <span className="quote-form__select-control">
            <select {...fieldProps('requestType')}>
              <option value="">{t('forms.quote.selectPlaceholder')}</option>
              <option value="new-management">{t('forms.quote.requestTypes.newManagement')}</option>
              <option value="management-review">{t('forms.quote.requestTypes.review')}</option>
              <option value="consulting">{t('forms.quote.requestTypes.consulting')}</option>
              <option value="other">{t('forms.quote.requestTypes.other')}</option>
            </select>
            <ChevronDown aria-hidden="true" />
          </span>
          {fieldError('requestType')}
        </label>
        <label className="quote-form__wide">
          <FieldLabel required t={t}>{t('forms.quote.fields.message')}</FieldLabel>
          <textarea {...fieldProps('message')} rows="4" placeholder={t('forms.quote.messagePlaceholder')} />
          {fieldError('message')}
        </label>
        <label className="quote-form__privacy quote-form__wide">
          <input
            name="privacy"
            type="checkbox"
            checked={values.privacy}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={shouldShowError('privacy')}
            aria-describedby={shouldShowError('privacy') ? 'quote-privacy-error' : undefined}
          />
          <span>{t('forms.quote.privacy')}</span>
          {fieldError('privacy')}
        </label>
      </div>

      <button className="quote-form__submit" type="submit" disabled={!canSubmit}>{t('forms.quote.submit')}</button>
      <p className="quote-form__required-note">{t('forms.requiredNote')}</p>
    </form>
  )
}
