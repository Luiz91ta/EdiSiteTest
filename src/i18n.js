import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import it from './locales/it'
import en from './locales/en'

const supportedLanguages = ['it', 'en']
const storedLanguage = typeof window !== 'undefined'
  ? window.localStorage.getItem('studio-taurino-language')
  : null
const initialLanguage = supportedLanguages.includes(storedLanguage) ? storedLanguage : 'it'

i18n
  .use(initReactI18next)
  .init({
    resources: { it: { translation: it }, en: { translation: en } },
    lng: initialLanguage,
    fallbackLng: 'it',
    supportedLngs: supportedLanguages,
    interpolation: { escapeValue: false },
    returnNull: false,
  })

i18n.on('languageChanged', (language) => {
  const normalized = language.startsWith('en') ? 'en' : 'it'
  if (typeof document !== 'undefined') document.documentElement.lang = normalized
  if (typeof window !== 'undefined') window.localStorage.setItem('studio-taurino-language', normalized)
})

if (typeof document !== 'undefined') document.documentElement.lang = initialLanguage

export const LANGUAGES = [
  { code: 'it', shortLabel: 'IT', labelKey: 'language.italian' },
  { code: 'en', shortLabel: 'ENG', labelKey: 'language.english' },
]

export default i18n
