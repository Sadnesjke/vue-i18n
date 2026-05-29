import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import ru from './locales/ru.json'

const messages = { en, ru }

const savedLocale = localStorage.getItem('locale') || 'ru'

const i18n = createI18n({
  locale: savedLocale,
  fallbackLocale: 'en',
  messages,
  legacy: false,
  globalInjection: true
})

export default i18n