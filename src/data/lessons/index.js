import bg from './bg'
import en from './en'
import es from './es'
import zh from './zh'

const ALL = { bg, en, es, zh }
export function lessonsText (locale) { return ALL[locale] || ALL.en }
