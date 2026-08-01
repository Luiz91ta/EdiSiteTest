import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { notifyFormSuccess } from './FormSuccessToast'
import {
  createContactSchema,
  isFormValid,
  validateField,
  validateForm,
} from '../utils/formValidation'

const emptyValues = {
  name: '',
  surname: '',
  email: '',
  phone: '',
  building: '',
  message: '',
}

const requiredFields = new Set(['name', 'surname', 'email', 'message'])

function FieldLabel({ children, required, t }) {
  return (
    <span className="contact-form__field-label">
      {children}
      {required && <span className="required-mark" aria-hidden="true"> *</span>}
      <span className="sr-only">{required ? t('forms.requiredSuffix') : t('forms.optionalSuffix')}</span>
    </span>
  )
}

export default function ContactForm({ variant = 'footer', reveal = true }) {
  const { t, i18n } = useTranslation()
  const contactSchema = useMemo(() => createContactSchema(t), [t, i18n.resolvedLanguage])
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [edited, setEdited] = useState({})
  const formRef = useRef(null)
  const canSubmit = useMemo(() => isFormValid(contactSchema, values), [values])

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setEdited((current) => ({ ...current, [name]: true }))
    if (touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(contactSchema, name, value, nextValues),
      }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    if (!edited[name]) return
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({
      ...current,
      [name]: validateField(contactSchema, name, value, values),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(contactSchema, values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      const firstEditedError = Object.keys(nextErrors).find((name) => edited[name])
      if (firstEditedError) {
        setTouched((current) => ({ ...current, [firstEditedError]: true }))
        formRef.current?.querySelector(`[name="${firstEditedError}"]`)?.focus()
      }
      return
    }

    notifyFormSuccess('contact', t)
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
    'aria-describedby': shouldShowError(name) ? `${variant}-${name}-error` : undefined,
    required: requiredFields.has(name),
  })

  const fieldError = (name) => shouldShowError(name)
    ? <span className="field-error" id={`${variant}-${name}-error`} role="alert">{errors[name]}</span>
    : null

  return (
    <form
      ref={formRef}
      className={`contact-form contact-form--${variant}`}
      onSubmit={handleSubmit}
      noValidate
      {...(reveal ? { 'data-reveal': 'right' } : {})}
    >
      <div className="contact-form__heading">
        <span>{t('forms.contact.eyebrow')}</span>
        <h3>{t(variant === 'page' ? 'forms.contact.pageTitle' : 'forms.contact.footerTitle')}</h3>
        <p>{t('forms.contact.lead')}</p>
      </div>

      <div className="contact-form__fields">
        {['name', 'surname', 'email', 'phone'].map((name) => (
          <label key={name}><FieldLabel required={requiredFields.has(name)} t={t}>{t(`forms.contact.fields.${name}`)}</FieldLabel><input {...fieldProps(name)} placeholder={t(`forms.contact.placeholders.${name}`)} type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'} inputMode={name === 'phone' ? 'tel' : undefined} autoComplete={{ name: 'given-name', surname: 'family-name', email: 'email', phone: 'tel' }[name]} />{fieldError(name)}</label>
        ))}
        <label className="building-field"><FieldLabel t={t}>{t('forms.contact.fields.building')}</FieldLabel><input {...fieldProps('building')} placeholder={t('forms.contact.placeholders.building')} />{fieldError('building')}</label>
        <label className="message-field"><FieldLabel required t={t}>{t('forms.contact.fields.message')}</FieldLabel><textarea {...fieldProps('message')} placeholder={t('forms.contact.placeholders.message')} rows="5" />{fieldError('message')}</label>
      </div>

      <button className="form-submit" type="submit" disabled={!canSubmit}>{t('forms.contact.submit')}</button>
      <p className="form-required-note">{t('forms.requiredNote')}</p>
    </form>
  )
}
