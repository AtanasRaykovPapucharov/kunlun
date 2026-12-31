<template>
  <q-page class="page-wrap story-page">
    <!-- not started -->
    <div v-if="!game.started" class="silk-card overflow-hidden intro">
      <SceneArt scene="town" height="250px" />
      <div class="q-pa-lg text-center">
        <h2 class="intro-title">{{ t('app.title') }}</h2>
        <p class="ink-soft q-mt-sm">{{ t('story.noGame') }}</p>
        <q-btn unelevated color="primary" size="lg" class="pill-btn q-mt-md" icon-right="arrow_forward" :label="t('home.begin')" @click="game.newGame()" />
      </div>
    </div>

    <template v-else>
      <!-- chapter header & stats -->
      <div class="story-top row items-center q-col-gutter-md">
        <div class="col-12 col-md row items-center no-wrap">
          <span class="seal chap-seal">{{ chapterGlyph }}</span>
          <div class="q-ml-md">
            <div class="ink-soft chap-kicker">{{ chapterLabel }}</div>
            <div class="head chap-title">{{ story.chapters[game.chapter] }}</div>
          </div>
        </div>
        <div class="col-12 col-md-auto row items-center q-gutter-sm stats">
          <div class="stat chip-soft" :title="t('stats.chiLong')">
            <q-icon name="local_fire_department" color="primary" />
            <span class="chi-dots">
              <i v-for="i in game.maxChi" :key="i" :class="{ on: i <= game.chi, low: game.chi <= 3 && i <= game.chi }" />
            </span>
          </div>
          <div class="stat chip-soft"><q-icon name="spa" color="secondary" />{{ t('stats.wisdom') }} {{ game.wisdom }}</div>
          <q-btn round flat dense icon="text_fields" :aria-label="t('story.textSize')">
            <q-menu>
              <div class="q-pa-md" style="width: 220px">
                <div class="text-caption ink-soft">{{ t('story.textSize') }}</div>
                <q-slider :model-value="settings.textSize" :min="0.85" :max="1.35" :step="0.05" color="primary" @update:model-value="settings.setTextSize" />
              </div>
            </q-menu>
          </q-btn>
        </div>
      </div>

      <!-- chapter path -->
      <div class="chapter-track q-mt-md">
        <div v-for="c in CHAPTERS" :key="c.id" class="track-step" :class="{ done: c.id < game.chapter, now: c.id === game.chapter }">
          <span class="brush">{{ c.glyph }}</span>
        </div>
      </div>

      <transition name="fade-up" mode="out-in">
        <article :key="game.node + locale" class="silk-card story-card overflow-hidden q-mt-md">
          <SceneArt :scene="node.scene" :height="$q.screen.lt.sm ? '180px' : '250px'" />
          <div class="story-body">
            <div v-if="node.ending" class="ending-badge" :class="endingTone">
              <span class="brush">{{ endingGlyph }}</span>
              <span>{{ t('story.ending') }} · {{ t('tone.' + endingTone) }}</span>
            </div>
            <div class="title-row">
              <h2 class="node-title">{{ text.title }}</h2>
              <q-btn v-if="tts.available.value" round flat dense size="md" class="read-btn" :color="tts.reading.value ? 'primary' : 'grey-7'"
                :icon="tts.reading.value ? 'stop_circle' : 'volume_up'" :aria-label="tts.reading.value ? t('story.stopReading') : t('story.readAloud')"
                @click="tts.reading.value ? tts.stop() : tts.read(text.text)">
                <q-tooltip>{{ tts.reading.value ? t('story.stopReading') : t('story.readAloud') }}</q-tooltip>
              </q-btn>
            </div>
            <div class="cloud-divider small" />
            <div class="story-text">
              <p v-for="(p, i) in text.text" :key="i" :class="{ reading: tts.current.value === i }">{{ p }}</p>
            </div>

            <!-- Lexicon of the East: the culture behind this scene -->
            <div v-if="sceneLore.length" class="lore-strip q-mt-md">
              <span class="lore-label"><span class="brush">文</span> {{ loreText.scene }}</span>
              <button v-for="e in sceneLore" :key="e.id" type="button" class="lore-chip" @click="loreOpen = e.id">
                <span :class="e.plain ? 'kai' : 'brush'">{{ e.hanzi }}</span>{{ loreText.entries[e.id].name }}
              </button>
            </div>

            <!-- choices -->
            <div v-if="node.choices.length" class="choices q-mt-lg">
              <div class="head choose-label">{{ t('story.choose') }}</div>
              <div v-for="(c, i) in node.choices" :key="i" class="q-mt-sm">
                <q-btn no-caps unelevated class="choice-btn" :class="{ locked: !reqs[i].ok }" :disable="!reqs[i].ok" @click="choose(i)">
                  <span class="choice-num">{{ '一二三四五'[i] }}</span>
                  <span class="col">{{ text.choices[i] }}
                    <span v-if="!reqs[i].ok" class="req-line">
                      <q-icon name="lock" size="14px" /> {{ reqText(reqs[i].missing) }}
                    </span>
                    <span v-else-if="c.req" class="req-line ok">
                      <q-icon name="lock_open" size="14px" /> {{ reqText(reqOk(c.req)) }}
                    </span>
                  </span>
                  <kbd v-if="reqs[i].ok" class="key-hint">{{ i + 1 }}</kbd>
                  <q-icon name="chevron_right" class="q-ml-sm" />
                </q-btn>
              </div>
            </div>

            <!-- ending actions -->
            <div v-else class="ending-actions q-mt-lg">
              <div v-if="endingInfo" class="ending-epigraph silk-card q-pa-md q-mb-md">
                <div class="brush ep-glyph">{{ endingGlyph }}</div>
                <div class="head ep-name">{{ endingInfo.name }}</div>
                <div class="ink-soft q-mt-xs">{{ endingInfo.epigraph }}</div>
              </div>
              <div class="row q-gutter-sm">
                <q-btn v-if="game.isEnding && game.hasCheckpoint && node.ending === 'fall'" unelevated color="primary" class="pill-btn" icon="restart_alt" :label="t('story.checkpoint')" @click="game.restoreCheckpoint()" />
                <q-btn unelevated :color="node.ending === 'fall' ? 'grey-7' : 'primary'" class="pill-btn" icon="replay" :label="t('story.restart')" @click="game.newGame()" />
                <q-btn outline color="primary" class="pill-btn" icon="insights" :label="t('story.toProgress')" to="/progress" />
              </div>
            </div>
          </div>
        </article>
      </transition>

      <div class="row justify-between items-center q-mt-md ink-soft text-caption">
        <span>{{ t('story.history') }}: {{ game.steps }}</span>
        <q-btn v-if="game.hasCheckpoint && !node.ending" flat dense no-caps size="sm" icon="restart_alt" :label="t('story.checkpoint')" @click="game.restoreCheckpoint()" />
      </div>
    </template>
    <LoreDialog :id="loreOpen" @close="loreOpen = ''" />
  </q-page>
</template>

<script setup>
import { computed, watch, ref, onMounted, onBeforeUnmount } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import SceneArt from 'components/SceneArt.vue'
import LoreDialog from 'components/LoreDialog.vue'
import { useReadAloud } from 'src/composables/useReadAloud'
import { LORE, LORE_BY_NODE, LORE_TEXT } from 'src/data/lore'
import { useGameStore } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { useContent } from 'src/composables/useContent'
import { CHAPTERS, ENDINGS } from 'src/data/story/structure'

const $q = useQuasar()
const { t } = useI18n()
const game = useGameStore()
const settings = useSettingsStore()
const { story, styleName, scrollName, locale } = useContent()

const node = computed(() => game.current)
const text = computed(() => story.value.nodes[game.node] || { title: '', text: [], choices: [] })
const reqs = computed(() => node.value.choices.map(c => game.reqState(c)))
const loreOpen = ref('')
const loreText = computed(() => LORE_TEXT[locale.value] || LORE_TEXT.en)
const sceneLore = computed(() => (LORE_BY_NODE[game.node] || []).map(id => LORE.find(e => e.id === id)))
const tts = useReadAloud(locale)
watch(() => [game.node, locale.value], () => tts.stop())

// keyboard: 1–5 picks a choice (ignored while typing or with a dialog open)
function onKey (e) {
  if (e.altKey || e.ctrlKey || e.metaKey || loreOpen.value) return
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) || e.target?.isContentEditable) return
  const n = Number(e.key)
  if (n >= 1 && n <= node.value.choices.length && reqs.value[n - 1]?.ok) { e.preventDefault(); choose(n - 1) }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
const chapterGlyph = computed(() => CHAPTERS[game.chapter]?.glyph)
const chapterLabel = computed(() => game.chapter === 0 ? t('story.prologue') : (locale.value === 'zh' ? `第${'一二三四五六七八'[game.chapter - 1]}章` : `${t('story.chapter')} ${game.chapter}`))
const endingTone = computed(() => ENDINGS.find(e => e.id === node.value.ending)?.tone)
const endingGlyph = computed(() => ENDINGS.find(e => e.id === node.value.ending)?.glyph)
const endingInfo = computed(() => node.value.ending ? story.value.endings[node.value.ending] : null)

function reqText (missing) {
  return t('story.requires') + ': ' + missing.map(m => {
    if (m.type === 'style') return styleName(m.id)
    if (m.type === 'flag') return story.value.flags?.[m.id] || t('story.requiresFlag')
    if (m.type === 'wisdom') return `${t('stats.wisdom')} ${m.id}`
    if (m.type === 'chi') return `${t('stats.chi')} ${m.id}`
    return ''
  }).join(', ')
}
const reqOk = (r) => [
  ...(r.styles || []).map(id => ({ type: 'style', id })),
  ...(r.flag ? [{ type: 'flag', id: r.flag }] : [])
]

function choose (i) {
  game.choose(i)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// toast every effect of the last move
watch(() => game.lastEffects, (fx) => {
  for (const e of fx || []) {
    let msg = ''; let icon = 'auto_awesome'; let color = 'primary'
    if (e.type === 'chi') { msg = t(e.value > 0 ? 'fx.chiUp' : 'fx.chiDown', { n: e.value }); icon = 'local_fire_department'; color = e.value > 0 ? 'positive' : 'negative' }
    if (e.type === 'wisdom') { msg = t(e.value > 0 ? 'fx.wisdomUp' : 'fx.wisdomDown', { n: e.value }); icon = 'spa'; color = 'secondary' }
    if (e.type === 'learn') { msg = t('fx.learn', { name: styleName(e.value) }); icon = 'sports_martial_arts'; color = 'accent' }
    if (e.type === 'scroll') { msg = t('fx.scroll', { name: scrollName(e.value) }); icon = 'history_edu'; color = 'warning' }
    if (e.type === 'station') { msg = t('fx.station', { name: t('stations.' + e.value) }); icon = 'place'; color = 'info' }
    if (msg) $q.notify({ message: msg, icon, color, textColor: 'white', position: $q.screen.lt.md ? 'top' : 'bottom-right', timeout: 2600, classes: 'fx-toast' })
  }
})
</script>

<style lang="scss" scoped>
.story-page { max-width: 860px; }
.intro-title { font-size: 40px; }
.chap-seal { width: 56px; height: 56px; font-size: 34px; flex: none; transform: rotate(-3deg); }
.chap-kicker { font-size: 14px; text-transform: uppercase; letter-spacing: 0.12em; }
.chap-title { font-size: clamp(22px, 3.4vw, 30px); }
.chi-dots { display: inline-flex; gap: 3px; i { width: 9px; height: 9px; border-radius: 50%; background: var(--line); display: inline-block; } i.on { background: var(--seal); } i.low { animation: blink 1.2s infinite; } }
@keyframes blink { 50% { opacity: 0.35; } }

.chapter-track { display: grid; grid-template-columns: repeat(9, 1fr); gap: 5px; }
.track-step {
  height: 34px; border-radius: 10px; display: grid; place-items: center; background: var(--paper-2); border: 1px solid var(--line);
  color: var(--ink-soft); font-size: 18px; transition: all 0.3s;
  &.done { background: color-mix(in srgb, var(--jade) 45%, transparent); color: var(--ink); }
  &.now { background: var(--seal); color: #fff8f0; border-color: var(--seal); transform: translateY(-2px); box-shadow: 0 6px 14px -8px var(--seal); }
}

.story-body { padding: 22px 22px 26px; }
@media (min-width: 600px) { .story-body { padding: 30px 44px 36px; } }
.node-title { font-size: clamp(28px, 4.4vw, 40px); }
.title-row { display: flex; align-items: flex-start; gap: 8px; justify-content: space-between; }
.read-btn { margin-top: 6px; flex: none; }
.story-text p { transition: background-color 0.3s, box-shadow 0.3s; border-radius: 6px; }
.story-text p.reading { background: color-mix(in srgb, var(--seal) 9%, transparent); box-shadow: -10px 0 0 color-mix(in srgb, var(--seal) 9%, transparent), 10px 0 0 color-mix(in srgb, var(--seal) 9%, transparent); }
.lore-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 12px; border-top: 1px dashed var(--line); }
.lore-label { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-soft); margin-right: 2px; .brush { color: var(--seal); font-size: 16px; text-transform: none; } }
.lore-chip {
  display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px 5px 8px; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--line); background: color-mix(in srgb, var(--card) 85%, transparent); color: var(--ink); font: inherit; font-size: 13.5px;
  transition: border-color 0.2s, transform 0.12s;
  .brush, .kai { color: var(--seal); font-size: 17px; line-height: 1; }
  &:hover { border-color: var(--seal); }
  &:active { transform: scale(0.97); }
}
.key-hint {
  font: 600 11px/1 var(--body-font); min-width: 20px; padding: 4px 6px; border-radius: 6px; margin-left: 8px; text-align: center;
  border: 1px solid var(--line); border-bottom-width: 2px; color: var(--ink-soft); background: color-mix(in srgb, var(--card) 70%, transparent);
}
@media (hover: none) { .key-hint { display: none; } }
.cloud-divider.small { margin: 8px 0 18px; background-position: left center; }
.choose-label { font-size: 22px; }
.choice-num { font-family: var(--brush-font); color: var(--seal); font-size: 22px; margin-right: 12px; flex: none; }
.req-line { display: block; font-size: 13px; color: var(--ink-soft); margin-top: 3px; &.ok { color: var(--jade); } }

.ending-badge {
  display: inline-flex; align-items: center; gap: 8px; padding: 4px 14px 4px 6px; border-radius: 999px; margin-bottom: 10px; font-weight: 600; font-size: 14px;
  .brush { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: #fff8f0; color: var(--seal); font-size: 18px; }
  background: var(--seal); color: #fff8f0;
  &.best { background: #e8a33d; } &.good { background: #5fae8e; } &.bittersweet { background: #9a86d6; } &.dark { background: #6b3a4c; } &.fail { background: #8a9ab0; }
}
.ending-epigraph { text-align: center; }
.ep-glyph { font-size: 48px; color: var(--seal); line-height: 1; }
.ep-name { font-size: 26px; margin-top: 4px; }
</style>
