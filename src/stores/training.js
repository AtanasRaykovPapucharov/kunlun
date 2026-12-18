import { defineStore } from 'pinia'
import { LESSONS } from 'src/data/lessons/structure'
import { load, save } from './persist'

const KEY = 'kunlun.training'
export const SESSIONS_TO_MASTER = 7

const today = () => new Date().toISOString().slice(0, 10)

export const useTrainingStore = defineStore('training', {
  state: () => load(KEY, {
    // records[styleId][techId] = { count, best, total, last }
    records: {},
    days: [], // ISO dates with at least one session
    log: [] // last sessions { date, style, tech, value }
  }),

  getters: {
    techRecord: (s) => (style, tech) => s.records?.[style]?.[tech] || { count: 0, best: 0, total: 0, last: null },
    styleMastery () {
      return (styleId) => {
        const lesson = LESSONS.find(l => l.id === styleId)
        if (!lesson) return 0
        const sum = lesson.techniques.reduce((acc, t) => acc + Math.min(this.techRecord(styleId, t.id).count, SESSIONS_TO_MASTER), 0)
        return Math.round((sum / (lesson.techniques.length * SESSIONS_TO_MASTER)) * 100)
      }
    },
    totalSessions: (s) => Object.values(s.records || {}).reduce((a, st) => a + Object.values(st).reduce((b, r) => b + r.count, 0), 0),
    totalSeconds: (s) => Object.values(s.records || {}).reduce((a, st) => a + Object.values(st).reduce((b, r) => b + (r.unit === 's' ? r.total : 0), 0), 0),
    streak: (s) => {
      const set = new Set(s.days)
      let d = new Date()
      if (!set.has(today())) d.setDate(d.getDate() - 1)
      let n = 0
      while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1) }
      return n
    },
    overallMastery () {
      const vals = LESSONS.map(l => this.styleMastery(l.id))
      return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
    }
  },

  actions: {
    record (style, tech, value, unit) {
      const rec = { ...this.techRecord(style, tech) }
      rec.count += 1
      rec.total += value
      rec.best = Math.max(rec.best, value)
      rec.last = Date.now()
      rec.unit = unit
      this.records = { ...this.records, [style]: { ...(this.records[style] || {}), [tech]: rec } }
      const d = today()
      if (!this.days.includes(d)) this.days = [...this.days, d].slice(-400)
      this.log = [{ date: Date.now(), style, tech, value, unit }, ...this.log].slice(0, 60)
    },
    persist () { save(KEY, this.$state) },
    wipe () {
      this.$patch({ records: {}, days: [], log: [] })
      localStorage.removeItem(KEY)
    }
  }
})
