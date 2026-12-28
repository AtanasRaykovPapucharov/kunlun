import { defineStore } from 'pinia'
import { Dark } from 'quasar'
import { i18n } from 'boot/i18n'
import { ensureContent, isLoaded } from 'src/data/content'
import { load, save } from './persist'

const KEY = 'kunlun.settings'
export const LOCALES = [
  { value: 'bg', label: 'Български', short: 'БГ' },
  { value: 'en', label: 'English', short: 'EN' },
  { value: 'es', label: 'Español', short: 'ES' },
  { value: 'zh', label: '中文', short: '中' }
]

// moves that can take part in the form (Form itself and the closing Salute are fixed)
export const FORM_MOVES = ['punch', 'kick', 'sideKick', 'elbow', 'doublePalm', 'horse', 'dropStance', 'crane', 'taiji', 'tiger', 'mantis', 'snake', 'drunken', 'bagua']
const DEFAULT_OFF = ['bagua', 'drunken']

function normaliseForm (list) {
  const known = (Array.isArray(list) ? list : []).filter(m => m && FORM_MOVES.includes(m.key))
  const seen = new Set(known.map(m => m.key))
  for (const k of FORM_MOVES) if (!seen.has(k)) known.push({ key: k, on: !DEFAULT_OFF.includes(k) })
  return known.map(m => ({ key: m.key, on: !!m.on }))
}

export const useSettingsStore = defineStore('settings', {
  state: () => {
    const st = load(KEY, {
      locale: i18n.global.locale.value,
      dark: false, // only two modes: light or dark
      freeMode: false, // unlock every lesson regardless of story progress
      textSize: 1,
      formMoves: null // [{ key, on }] — order and selection of the moves in the form
    })
    st.formMoves = normaliseForm(st.formMoves)
    return st
  },
  actions: {
    apply () {
      Dark.set(this.dark)
      // switch language once its story and lesson texts have arrived
      const loc = this.locale
      const set = () => {
        if (this.locale !== loc) return
        i18n.global.locale.value = loc
        document.documentElement.setAttribute('lang', loc)
      }
      if (isLoaded(loc) || i18n.global.locale.value === loc) set()
      ensureContent(loc).then(set, set)
      document.documentElement.style.setProperty('--story-scale', String(this.textSize))
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', this.dark ? '#191a2c' : '#fbf3e8')
    },
    setLocale (l) { this.locale = l; this.apply() },
    moveForm (from, to) {
      if (from === to || from < 0 || to < 0) return
      const list = [...this.formMoves]
      const [item] = list.splice(from, 1)
      list.splice(to, 0, item)
      this.formMoves = list
    },
    toggleFormMove (key) {
      this.formMoves = this.formMoves.map(m => m.key === key ? { ...m, on: !m.on } : m)
    },
    toggleDark () { this.dark = !this.dark; this.apply() },
    setTextSize (v) { this.textSize = v; this.apply() },
    persist () { save(KEY, this.$state) }
  }
})
