import bg from './bg'
import en from './en'
import es from './es'
import zh from './zh'
import bgX from './bg.extra'
import enX from './en.extra'
import esX from './es.extra'
import zhX from './zh.extra'
import { merge } from './merge'

// All four languages at once — for tools and tests. The app loads one language at a time
// through src/data/content.js.

const ALL = { bg: merge(bg, bgX), en: merge(en, enX), es: merge(es, esX), zh: merge(zh, zhX) }
export function storyText (locale) { return ALL[locale] || ALL.en }
