// =====================================================================
// Game Book Hub – прогрес и резултати в профила на читателя (хъб → Профил → Прогрес).
// Слуша играта и праща към хъба: „докъде си стигнал“ (gbh.status), откритите финали
// (gbh.ending) и завършването с резултат според финала (gbh.complete).
// Кодът на книгата не зависи от това: без хъба (директно отваряне) нищо не се праща.
// Вика се от src/boot/gbh.js, след като книгата е тръгнала.
// =====================================================================
import { watch } from 'vue'
import { useGameStore } from './stores/game'
import { CHAPTERS } from './data/story/structure'
import { ensureContent, storyText } from './data/content'

// ---- общо за всички книги: безопасно извикване (книгата никога не спира заради хъба) ----
export const safe = (fn) => {
  try {
    const r = fn()
    if (r && typeof r.catch === 'function') r.catch(() => {})
  } catch {
    /* книгата продължава */
  }
}

/** финалът се праща към хъба само веднъж (SDK-то помни откритите финали на устройството) */
export const endingOnce = (gbh, id) => {
  if (!id) return
  const seen = gbh.localEndings?.() ?? []
  if (seen.includes(String(id))) return
  safe(() => gbh.ending(String(id)))
}

/** „Докъде си стигнал“ – само ако се е променило (иначе нищо не се праща) */
let lastStatus = ''
export const statusIfChanged = (gbh, s) => {
  const key = JSON.stringify(s)
  if (key === lastStatus) return
  lastStatus = key
  safe(() => gbh.status(s))
}

/** резултат 0–100 според финала (най-добрият → 100) */
const SCORE = { ink: 100, justice: 85, cloud: 60, tiger: 40 }

export async function connectHub ({ store, gbh }) {
  const game = useGameStore(store)
  // chapter and ending names for the hub profile, in Bulgarian and English (loaded lazily)
  await Promise.all([ensureContent('bg'), ensureContent('en')])
  const BG = storyText('bg')
  const EN = storyText('en')
  const last = CHAPTERS.length - 1

  // главата, в която е историята (финал = 100 %)
  const sendStatus = () => {
    if (!game.started) return
    const ch = game.chapter
    const end = game.current?.ending
    const name = (T, e) => T.endings?.[e]?.name || ''
    // „Падението“ е финал, но не и завършване – процентът остава според главата
    const done = end && end !== 'fall'
    statusIfChanged(gbh, {
      label: end ? `Финал: ${name(BG, end)}` : `Глава ${ch + 1}: ${BG.chapters[ch] || ''}`,
      label_en: end ? `Ending: ${name(EN, end)}` : `Chapter ${ch + 1}: ${EN.chapters[ch] || ''}`,
      percent: done ? 100 : Math.round((ch / last) * 100)
    })
  }
  sendStatus()
  watch(() => [game.node, game.started], sendStatus)

  // финалите – и откритите преди връзката с хъба
  watch(
    () => (game.endings || []).join(','),
    (now, before) => {
      ;(game.endings || []).forEach((id) => endingOnce(gbh, id))
      // нов финал в тази игра → книгата е завършена; резултатът е според финала (падането не е завършване)
      if (before !== undefined && now !== before) {
        const score = SCORE[game.current?.ending]
        if (score) safe(() => gbh.complete(score))
      }
    },
    { immediate: true }
  )
}
