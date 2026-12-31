<template>
  <q-page class="page-wrap">
    <div class="page-title">
      <h1>{{ t('progress.title') }}</h1>
      <span class="brush">修行</span>
    </div>

    <!-- journey -->
    <section class="silk-card q-pa-lg q-mt-md">
      <div class="row items-center q-col-gutter-lg">
        <div class="col-12 col-md-4 row items-center no-wrap">
          <q-circular-progress :value="game.started ? game.progress : 0" size="110px" :thickness="0.12" color="primary" track-color="grey-3" show-value>
            <div class="column items-center">
              <span class="brush ring-glyph">{{ CHAPTERS[game.chapter]?.glyph }}</span>
              <span class="text-caption">{{ game.started ? game.progress : 0 }}%</span>
            </div>
          </q-circular-progress>
          <div class="q-ml-md">
            <div class="ink-soft">{{ t('progress.journey') }}</div>
            <div class="head big">{{ t('progress.chapter', { n: game.chapter + 1, total: CHAPTERS.length }) }}</div>
            <div class="ink-soft">{{ story.chapters[game.chapter] }}</div>
          </div>
        </div>
        <div class="col-12 col-md-8">
          <div class="kpis">
            <div class="kpi"><q-icon name="local_fire_department" color="primary" /><div class="head">{{ game.chi }}/{{ game.maxChi }}</div><div class="ink-soft">{{ t('stats.chi') }}</div></div>
            <div class="kpi"><q-icon name="spa" color="secondary" /><div class="head">{{ game.wisdom }}</div><div class="ink-soft">{{ t('stats.wisdom') }}</div></div>
            <div class="kpi"><q-icon name="route" color="info" /><div class="head">{{ game.steps }}</div><div class="ink-soft">{{ t('progress.steps') }}</div></div>
            <div class="kpi"><q-icon name="replay" color="accent" /><div class="head">{{ game.runs }}</div><div class="ink-soft">{{ t('progress.runs') }}</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- styles & training -->
    <section class="q-mt-lg">
      <h2 class="sec">{{ t('progress.styles') }} · {{ game.learned.length }}/{{ LESSONS.length }}</h2>
      <div class="styles-grid q-mt-sm">
        <router-link v-for="l in LESSONS" :key="l.id" :to="'/dojo/' + l.id" class="style-tile silk-card" :class="{ off: !game.learned.includes(l.id) }">
          <span class="seal st-seal" :style="{ background: game.learned.includes(l.id) ? l.color : 'var(--line)', color: '#3a3346' }">{{ l.hanzi[0] }}</span>
          <div class="st-name">{{ lessons[l.id].name }}</div>
          <q-linear-progress :value="training.styleMastery(l.id) / 100" color="primary" track-color="grey-3" size="6px" class="q-mt-xs" />
          <div class="text-caption ink-soft">{{ t('dojo.mastery') }} {{ training.styleMastery(l.id) }}%</div>
        </router-link>
      </div>
    </section>

    <section class="q-mt-lg row q-col-gutter-lg">
      <div class="col-12 col-md-5">
        <div class="silk-card q-pa-lg full-height">
          <h2 class="sec">{{ t('progress.training') }}</h2>
          <div class="kpis q-mt-md">
            <div class="kpi"><q-icon name="fitness_center" color="primary" /><div class="head">{{ training.totalSessions }}</div><div class="ink-soft">{{ t('progress.sessions') }}</div></div>
            <div class="kpi"><q-icon name="timer" color="secondary" /><div class="head">{{ Math.round(training.totalSeconds / 60) }}</div><div class="ink-soft">{{ t('progress.minutes') }}</div></div>
            <div class="kpi"><q-icon name="whatshot" color="warning" /><div class="head">{{ training.streak }}</div><div class="ink-soft">{{ t('progress.streak') }}</div></div>
            <div class="kpi"><q-icon name="emoji_events" color="accent" /><div class="head">{{ training.overallMastery }}%</div><div class="ink-soft">{{ t('progress.overall') }}</div></div>
          </div>
          <div class="week q-mt-md">
            <div v-for="d in week" :key="d.iso" class="day" :class="{ on: d.on }"><span>{{ d.label }}</span></div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-7">
        <div class="silk-card q-pa-lg full-height">
          <h2 class="sec">{{ t('progress.log') }}</h2>
          <div v-if="!training.log.length" class="ink-soft q-mt-md">{{ t('progress.noLog') }}</div>
          <q-list v-else separator class="q-mt-sm log">
            <q-item v-for="(e, i) in training.log.slice(0, 8)" :key="i" dense>
              <q-item-section avatar><span class="seal log-seal" :style="{ background: lessonColor(e.style), color: '#3a3346' }">{{ lessonHanzi(e.style) }}</span></q-item-section>
              <q-item-section>
                <q-item-label>{{ lessons[e.style]?.techniques[e.tech]?.name }}</q-item-label>
                <q-item-label caption>{{ new Date(e.date).toLocaleString(locale) }}</q-item-label>
              </q-item-section>
              <q-item-section side class="head">{{ e.value }} {{ e.unit === 's' ? t('dojo.seconds') : t('dojo.reps') }}</q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>
    </section>

    <!-- scrolls -->
    <section class="q-mt-lg">
      <h2 class="sec">{{ t('progress.scrolls') }} · {{ game.scrolls.length }}/{{ SCROLLS.length }}</h2>
      <div class="grid-auto q-mt-sm">
        <div v-for="id in SCROLLS" :key="id" class="scroll-card silk-card" :class="{ off: !game.scrolls.includes(id) }">
          <template v-if="game.scrolls.includes(id)">
            <div class="scroll-rod" />
            <div class="q-pa-lg">
              <div class="head s-name">{{ story.scrolls[id].name }}</div>
              <p class="s-quote">{{ story.scrolls[id].quote }}</p>
              <div class="ink-soft text-right text-caption">— {{ story.scrolls[id].source }}</div>
              <div class="s-lesson q-mt-sm"><q-icon name="spa" color="secondary" /> {{ story.scrolls[id].lesson }}</div>
            </div>
            <div class="scroll-rod" />
          </template>
          <div v-else class="q-pa-lg text-center locked-scroll">
            <q-icon name="history_edu" size="38px" />
            <div class="q-mt-sm">{{ t('progress.scrollLocked') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- endings -->
    <section class="q-mt-lg">
      <h2 class="sec">{{ t('progress.endings') }} · {{ game.endings.length }}/{{ ENDINGS.length }}</h2>
      <div class="endings q-mt-sm">
        <div v-for="e in ENDINGS" :key="e.id" class="ending silk-card" :class="[e.tone, { off: !game.endings.includes(e.id) }]">
          <span class="brush e-glyph">{{ game.endings.includes(e.id) ? e.glyph : '？' }}</span>
          <div class="head e-name">{{ game.endings.includes(e.id) ? story.endings[e.id].name : t('progress.endingLocked') }}</div>
          <div class="text-caption ink-soft">{{ t('tone.' + e.tone) }}</div>
        </div>
      </div>
    </section>

    <!-- Lexicon of the East -->
    <section class="q-mt-lg">
      <h2 class="sec">{{ loreText.title }} · {{ loreFound }}/{{ LORE.length }}</h2>
      <div class="text-caption ink-soft">{{ loreText.hint }}</div>
      <div class="lore-grid q-mt-sm">
        <button v-for="e in LORE" :key="e.id" type="button" class="lore-tile silk-card" :class="{ off: !hasLore(e.id) }" :disabled="!hasLore(e.id)" @click="loreOpen = e.id">
          <span class="lt-hanzi" :class="e.plain ? 'kai' : 'brush'">{{ e.hanzi }}</span>
          <span class="lt-name">{{ hasLore(e.id) ? loreText.entries[e.id].name : loreText.locked }}</span>
        </button>
      </div>
    </section>
    <LoreDialog :id="loreOpen" @close="loreOpen = ''" />

    <section class="q-mt-xl row q-gutter-sm">
      <q-btn outline color="negative" class="pill-btn" icon="delete_sweep" :label="t('progress.resetStory')" @click="confirm(() => game.wipe())" />
      <q-btn outline color="negative" class="pill-btn" icon="delete_outline" :label="t('progress.resetTraining')" @click="confirm(() => training.wipe())" />
    </section>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { CHAPTERS, ENDINGS, SCROLLS } from 'src/data/story/structure'
import { LESSONS, lessonById } from 'src/data/lessons/structure'
import { useGameStore } from 'stores/game'
import { useTrainingStore } from 'stores/training'
import { useContent } from 'src/composables/useContent'
import LoreDialog from 'components/LoreDialog.vue'
import { LORE, LORE_TEXT } from 'src/data/lore'

const $q = useQuasar()
const { t } = useI18n()
const game = useGameStore()
const loreOpen = ref('')
const loreText = computed(() => LORE_TEXT[locale.value] || LORE_TEXT.en)
const hasLore = (id) => (game.lore || []).includes(id)
const loreFound = computed(() => LORE.filter(e => hasLore(e.id)).length)
const training = useTrainingStore()
const { story, lessons, locale } = useContent()

const lessonColor = (id) => lessonById(id)?.color || '#ddd'
const lessonHanzi = (id) => lessonById(id)?.hanzi[0] || '?'

const week = computed(() => {
  const days = []
  const set = new Set(training.days)
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    days.push({ iso, on: set.has(iso), label: d.toLocaleDateString(locale.value, { weekday: 'narrow' }) })
  }
  return days
})

function confirm (fn) {
  $q.dialog({ title: t('progress.confirm'), cancel: { label: t('progress.cancel'), flat: true }, ok: { label: t('progress.ok'), color: 'negative', unelevated: true }, persistent: true }).onOk(fn)
}
</script>

<style lang="scss" scoped>
.sec { font-size: 28px; }
.big { font-size: 26px; }
.ring-glyph { font-size: 34px; color: var(--seal); line-height: 1; }
.kpis { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (min-width: 600px) { .kpis { grid-template-columns: repeat(4, 1fr); } }
.col-md-5 .kpis { grid-template-columns: repeat(2, 1fr); }
.kpi { background: var(--paper-2); border: 1px solid var(--line); border-radius: 18px; padding: 12px 14px; .head { font-size: 28px; } }
.styles-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.style-tile { padding: 14px; color: var(--ink); text-decoration: none; text-align: center; transition: transform 0.2s; &:hover { transform: translateY(-3px); } &.off { opacity: 0.6; } }
.st-seal { width: 48px; height: 48px; font-size: 28px; margin-bottom: 8px; }
.st-name { font-weight: 600; font-size: 15px; }
.week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.day { aspect-ratio: 1; border-radius: 12px; background: var(--paper-2); border: 1px solid var(--line); display: grid; place-items: center; font-size: 12px; color: var(--ink-soft); &.on { background: var(--seal); color: #fff8f0; border-color: var(--seal); } }
.log-seal { width: 34px; height: 34px; font-size: 20px; }
.scroll-card { overflow: hidden; position: relative; &.off { opacity: 0.6; } }
.scroll-rod { height: 12px; background: linear-gradient(180deg, #b77a5a, #8c5a43); border-radius: 6px; margin: 0 -2px; }
.s-name { font-size: 22px; color: var(--seal); }
.s-quote { font-family: var(--head-font); font-style: italic; font-size: 19px; line-height: 1.45; margin: 10px 0 6px; }
html:lang(zh) .s-quote { font-style: normal; }
.s-lesson { font-size: 14px; color: var(--ink-soft); }
.locked-scroll { color: var(--ink-soft); }
.lore-grid { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.lore-tile {
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 10px; cursor: pointer; text-align: center;
  font: inherit; color: var(--ink); border: 1px solid var(--line); transition: transform 0.15s, border-color 0.2s;
  &:hover:not(.off) { transform: translateY(-2px); border-color: var(--seal); }
  &.off { opacity: 0.45; cursor: default; .lt-hanzi { color: var(--ink-soft); } }
}
.lt-hanzi { font-size: 28px; color: var(--seal); line-height: 1.1; }
.lt-name { font-size: 13px; line-height: 1.3; }
.endings { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); }
.ending { padding: 16px; text-align: center; &.off { opacity: 0.55; } }
.e-glyph { font-size: 44px; line-height: 1.1; display: block; color: var(--seal); }
.ending.best .e-glyph { color: #e8a33d; } .ending.good .e-glyph { color: #5fae8e; } .ending.bittersweet .e-glyph { color: #9a86d6; } .ending.dark .e-glyph { color: #9b4a62; } .ending.fail .e-glyph { color: #8a9ab0; }
.e-name { font-size: 19px; }
</style>
