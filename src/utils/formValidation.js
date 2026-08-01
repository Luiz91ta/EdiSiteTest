import * as yup from 'yup'

function rules(t) {
  const nameRule = yup.string().trim()
    .required(t('forms.validation.required'))
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/, t('forms.validation.name'))
  const emailRule = yup.string().trim()
    .required(t('forms.validation.required'))
    .email(t('forms.validation.email'))
  const optionalPhoneRule = yup.string().trim()
    .test('phone', t('forms.validation.phone'), (value) => {
    if (!value) return true
    return /^\+?\d{8,15}$/.test(value.replace(/[\s().-]/g, ''))
  })
  return { nameRule, emailRule, optionalPhoneRule }
}

export function createContactSchema(t) {
  const { nameRule, emailRule, optionalPhoneRule } = rules(t)
  return yup.object({
  name: nameRule, surname: nameRule, email: emailRule, phone: optionalPhoneRule,
  building: yup
    .string()
    .trim()
    .test(
      'building',
      t('forms.validation.building'),
      (value) => !value || value.length >= 2,
    ),
  message: yup.string().trim().required(t('forms.validation.required')).min(10, t('forms.validation.messageMin')),
  })
}

export function createQuoteSchema(t) {
  const { nameRule, emailRule, optionalPhoneRule } = rules(t)
  return yup.object({
  name: nameRule, surname: nameRule, email: emailRule, phone: optionalPhoneRule,
  address: yup.string().trim().required(t('forms.validation.required')).min(5, t('forms.validation.address')),
  city: yup.string().trim().required(t('forms.validation.required')).min(2, t('forms.validation.city')),
  units: yup
    .number()
    .transform((value, originalValue) => (originalValue === '' ? undefined : value))
    .typeError(t('forms.validation.unitsType'))
    .integer(t('forms.validation.unitsInteger'))
    .min(1, t('forms.validation.unitsMin'))
    .max(9999, t('forms.validation.unitsMax')),
  requestType: yup.string().required(t('forms.validation.requestType')),
  message: yup.string().trim().required(t('forms.validation.required')).min(10, t('forms.validation.quoteMessageMin')),
  privacy: yup.boolean(),
  })
}

export function validateField(schema, name, value, values) {
  try {
    schema.validateSyncAt(name, { ...values, [name]: value })
    return ''
  } catch (error) {
    return error.message
  }
}

export function validateForm(schema, values) {
  try {
    schema.validateSync(values, { abortEarly: false })
    return {}
  } catch (error) {
    return (error.inner || [error]).reduce((result, issue) => {
      if (issue.path && !result[issue.path]) result[issue.path] = issue.message
      return result
    }, {})
  }
}

export function isFormValid(schema, values) {
  return schema.isValidSync(values)
}
