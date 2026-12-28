import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import { ensureContent } from 'src/data/content'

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

export default defineBoot(({ app, router }) => {
  app.use(i18n)
  // pages with story or lesson texts wait for the current language's chunk
  router.beforeEach((to) => {
    if (to.matched.some(r => r.meta.content)) return ensureContent(i18n.global.locale.value).then(() => true, () => true)
    return true
  })
})
