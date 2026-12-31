import { defineStore } from 'pinia'
import { NODES, START_NODE, START_CHI, MAX_CHI, CHAPTERS } from 'src/data/story/structure'
import { load, save } from './persist'
import { LORE_BY_NODE } from 'src/data/lore'

const KEY = 'kunlun.game'

function fresh () {
  return {
    started: false,
    node: START_NODE,
    chi: START_CHI,
    wisdom: 0,
    flags: {},
    learned: [],
    scrolls: [],
    stations: [],
    history: [],
    steps: 0,
    checkpoint: null,
    lastEffects: [],
    runs: 0
  }
}

export const useGameStore = defineStore('game', {
  state: () => ({
    ...load(KEY, { ...fresh(), endings: [], lore: [] })
  }),

  getters: {
    current: (s) => NODES[s.node],
    // a fall in the snow belongs to the chapter where it happened, not to the summit
    chapter: (s) => {
      const n = NODES[s.node]
      if (n?.ending === 'fall' && s.checkpoint) return NODES[s.checkpoint.node]?.chapter ?? 0
      return n?.chapter ?? 0
    },
    chapterInfo () { return CHAPTERS[this.chapter] },
    isEnding: (s) => !!NODES[s.node]?.ending,
    maxChi: () => MAX_CHI,
    progress () {
      // percentage of the climb (chapters) completed
      return Math.round((this.chapter / (CHAPTERS.length - 1)) * 100)
    },
    hasCheckpoint: (s) => !!s.checkpoint
  },

  actions: {
    newGame () {
      const endings = this.endings
      const lore = this.lore || []
      const runs = this.runs + 1
      this.$patch({ ...fresh(), endings, lore, runs, started: true })
      this.enter(START_NODE)
    },

    reqState (choice) {
      const r = choice.req
      if (!r) return { ok: true }
      const missing = []
      if (r.styles) for (const st of r.styles) if (!this.learned.includes(st)) missing.push({ type: 'style', id: st })
      if (r.flag && !this.flags[r.flag]) missing.push({ type: 'flag', id: r.flag })
      if (r.wisdom && this.wisdom < r.wisdom) missing.push({ type: 'wisdom', id: r.wisdom })
      if (r.chi && this.chi < r.chi) missing.push({ type: 'chi', id: r.chi })
      return { ok: missing.length === 0, missing }
    },

    applyEffect (e, log) {
      if (!e) return
      if (e.chi) {
        this.chi = Math.max(0, Math.min(MAX_CHI, this.chi + e.chi))
        log.push({ type: 'chi', value: e.chi })
      }
      if (e.wisdom) {
        this.wisdom = Math.max(0, this.wisdom + e.wisdom)
        log.push({ type: 'wisdom', value: e.wisdom })
      }
      if (e.flag) this.flags = { ...this.flags, [e.flag]: true }
      if (e.learn && !this.learned.includes(e.learn)) {
        this.learned = [...this.learned, e.learn]
        log.push({ type: 'learn', value: e.learn })
      }
      if (e.scroll && !this.scrolls.includes(e.scroll)) {
        this.scrolls = [...this.scrolls, e.scroll]
        log.push({ type: 'scroll', value: e.scroll })
      }
      if (e.station && !this.stations.includes(e.station)) {
        this.stations = [...this.stations, e.station]
        log.push({ type: 'station', value: e.station })
      }
    },

    enter (id, log = []) {
      const node = NODES[id]
      if (!node) return
      this.node = id
      this.steps++
      this.unlockLore(id)
      this.applyEffect(node.enter, log)
      if (this.chi <= 0 && !node.ending) {
        this.node = 'end_fall'
        this.lastEffects = log
        this.recordEnding('fall')
        return
      }
      if (node.ending) this.recordEnding(node.ending)
      if (node.checkpoint) this.saveCheckpoint()
      this.lastEffects = log
    },

    choose (index) {
      const node = NODES[this.node]
      const choice = node?.choices?.[index]
      if (!choice) return
      if (!this.reqState(choice).ok) return
      const log = []
      this.history = [...this.history, { node: this.node, choice: index }].slice(-200)
      this.applyEffect(choice.effect, log)
      let target = choice.to
      if (choice.toIf) {
        const hit = choice.toIf.find(c => this.flags[c.flag])
        if (hit) target = hit.to
      }
      this.enter(target, log)
    },

    // terms of the „Lexicon of the East“ met in this scene (kept across runs, like endings)
    unlockLore (nodeId) {
      const ids = LORE_BY_NODE[nodeId]
      if (!ids) return
      const have = this.lore || []
      const fresh = ids.filter(i => !have.includes(i))
      if (fresh.length) this.lore = [...have, ...fresh]
    },

    // players from before the lexicon: unlock what their past path already passed
    backfillLore () {
      for (const h of this.history || []) this.unlockLore(h.node)
      this.unlockLore(this.node)
    },

    recordEnding (id) {
      if (!this.endings.includes(id)) this.endings = [...this.endings, id]
    },

    saveCheckpoint () {
      const { node, chi, wisdom, flags, learned, scrolls, stations, steps } = this
      this.checkpoint = JSON.parse(JSON.stringify({ node, chi: Math.max(chi, 4), wisdom, flags, learned, scrolls, stations, steps }))
    },

    restoreCheckpoint () {
      if (!this.checkpoint) return this.newGame()
      const cp = JSON.parse(JSON.stringify(this.checkpoint))
      this.$patch({ ...cp, lastEffects: [] })
    },

    persist () { save(KEY, this.$state) },

    wipe () {
      this.$patch({ ...fresh(), endings: [], lore: [] })
      localStorage.removeItem(KEY)
    }
  }
})
