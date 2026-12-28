// Story and lesson texts, loaded one language at a time.
// Each language is its own chunk, so a reader downloads only the language they read in
// (about a quarter of the text). Routes that need the texts await ensureContent() in the
// router guard, and the language switch waits for it before changing, so the getters
// below are always ready when a page renders.
import { shallowReactive, markRaw } from 'vue'
import { merge } from './story/merge'

const STORY = {
  bg: () => Promise.all([import('./story/bg.js'), import('./story/bg.extra.js')]),
  en: () => Promise.all([import('./story/en.js'), import('./story/en.extra.js')]),
  es: () => Promise.all([import('./story/es.js'), import('./story/es.extra.js')]),
  zh: () => Promise.all([import('./story/zh.js'), import('./story/zh.extra.js')])
}
const LESSONS = {
  bg: () => import('./lessons/bg.js'),
  en: () => import('./lessons/en.js'),
  es: () => import('./lessons/es.js'),
  zh: () => import('./lessons/zh.js')
}

const stories = shallowReactive({})
const lessons = shallowReactive({})
const pending = {}

const pick = (loc) => (STORY[loc] ? loc : 'en')

export function ensureContent (locale) {
  const loc = pick(locale)
  if (stories[loc] && lessons[loc]) return Promise.resolve()
  pending[loc] ||= Promise.all([STORY[loc](), LESSONS[loc]()]).then(([[base, extra], les]) => {
    stories[loc] = markRaw(merge(base.default, extra.default))
    lessons[loc] = markRaw(les.default)
  }).catch((e) => { delete pending[loc]; throw e })
  return pending[loc]
}

const any = (map) => Object.values(map)[0]
export const isLoaded = (locale) => !!stories[pick(locale)]
export const storyText = (locale) => stories[pick(locale)] || stories.en || any(stories)
export const lessonsText = (locale) => lessons[pick(locale)] || lessons.en || any(lessons)
