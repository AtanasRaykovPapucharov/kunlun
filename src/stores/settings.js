import { defineStore } from 'pinia'
import { Dark } from 'quasar'
import { i18n } from 'boot/i18n'
import { load, save } from './persist'

const KEY = 'kunlun.settings'
export const LOCALES = [
  { value: 'bg', label: 'Български', short: 'БГ' },
  { value: 'en', label: 'English', short: 'EN' },
  { value: 'es', label: 'Español', short: 'ES' },
  { value: 'zh', label: '中文', short: '中' }
]

export const useSettingsStore = defineStore('settings', {
  state: () => load(KEY, {
    locale: i18n.global.locale.value,
    dark: false, // only two modes: light or dark
    freeMode: false, // unlock every lesson regardless of story progress
    textSize: 1
  }),
  actions: {
    apply () {
      Dark.set(this.dark)
      i18n.global.locale.value = this.locale
      document.documentElement.setAttribute('lang', this.locale)
      document.documentElement.style.setProperty('--story-scale', String(this.textSize))
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', this.dark ? '#191a2c' : '#fbf3e8')
    },
    setLocale (l) { this.locale = l; this.apply() },
    toggleDark () { this.dark = !this.dark; this.apply() },
    setTextSize (v) { this.textSize = v; this.apply() },
    persist () { save(KEY, this.$state) }
  }
})
