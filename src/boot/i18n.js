import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'

function initialLocale () {
  try {
    const saved = JSON.parse(localStorage.getItem('kunlun.settings') || '{}').locale
    if (saved && messages[saved]) return saved
  } catch (e) { /* ignore */ }
  const nav = (navigator.language || 'bg').slice(0, 2)
  return messages[nav] ? nav : 'bg'
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages
})

export default defineBoot(({ app }) => {
  app.use(i18n)
})
