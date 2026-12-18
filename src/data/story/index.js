import bg from './bg'
import en from './en'
import es from './es'
import zh from './zh'
import bgX from './bg.extra'
import enX from './en.extra'
import esX from './es.extra'
import zhX from './zh.extra'

// Base texts + the mythology/return-to-Baishui layer (inserted paragraphs, new and rewritten scenes)
function merge (base, x) {
  const nodes = {}
  for (const [id, n] of Object.entries(base.nodes)) nodes[id] = { ...n, text: [...n.text], choices: [...n.choices] }
  for (const [id, ins] of Object.entries(x.insert || {})) {
    const t = nodes[id].text
    for (const [at, para] of ins) t.splice(at < 0 ? t.length + at : at, 0, para)
  }
  for (const [id, n] of Object.entries(x.nodes || {})) {
    nodes[id] = { ...(nodes[id] || { title: '', text: [], choices: [] }), ...n }
    if (!nodes[id].choices) nodes[id].choices = []
  }
  return {
    ...base,
    chapters: [...base.chapters, x.chapter8],
    nodes,
    scrolls: { ...base.scrolls, ...(x.scrolls || {}) }
  }
}

const ALL = { bg: merge(bg, bgX), en: merge(en, enX), es: merge(es, esX), zh: merge(zh, zhX) }
export function storyText (locale) { return ALL[locale] || ALL.en }
