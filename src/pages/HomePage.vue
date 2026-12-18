<template>
  <q-page class="home">
    <section class="hero-section page-wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="kicker row items-center no-wrap">
            <span class="seal kicker-seal">武</span>
            <span class="q-ml-sm">{{ t('app.subtitle') }}</span>
          </div>
          <h1 class="hero-title">{{ t('app.title') }}</h1>
          <div class="brush hero-hanzi">{{ t('app.hanzi') }}</div>
          <p class="hero-tag">{{ t('app.tagline') }}</p>

          <div class="row q-gutter-sm q-mt-md">
            <q-btn v-if="game.started" unelevated color="primary" size="lg" class="pill-btn" icon-right="arrow_forward" :label="t('home.continue')" to="/story" />
            <q-btn v-else unelevated color="primary" size="lg" class="pill-btn" icon-right="arrow_forward" :label="t('home.begin')" @click="begin" />
            <q-btn v-if="game.started" outline color="primary" size="lg" class="pill-btn" :label="t('home.newGame')" @click="begin" />
          </div>

          <div v-if="game.started" class="status silk-card q-mt-lg q-pa-md row items-center no-wrap">
            <span class="seal status-seal">{{ chapterGlyph }}</span>
            <div class="col q-ml-md">
              <div class="head status-title">{{ story.chapters[game.chapter] }}</div>
              <div class="row items-center q-gutter-x-md q-mt-xs ink-soft">
                <span><q-icon name="local_fire_department" color="primary" /> {{ t('stats.chi') }} {{ game.chi }}/{{ game.maxChi }}</span>
                <span><q-icon name="spa" color="secondary" /> {{ t('stats.wisdom') }} {{ game.wisdom }}</span>
                <span><q-icon name="sports_martial_arts" color="accent" /> {{ game.learned.length }}/8</span>
              </div>
              <q-linear-progress :value="game.progress / 100" color="primary" track-color="grey-3" size="6px" class="q-mt-sm" />
            </div>
          </div>
        </div>

        <div class="hero-stage">
          <div class="stage-sun" />
          <div class="stage-ring brush">昆 仑 · 武 道 · 心 法</div>
          <HeroCanvas ref="hero" anim="salute" height="100%" />
          <div class="stage-caption">
            <div class="head">{{ t('home.hero') }}</div>
            <div class="ink-soft text-caption"><q-icon name="360" /> {{ t('home.drag') }}</div>
          </div>
        </div>
      </div>

      <div class="moves silk-card q-pa-sm q-mt-md">
        <div class="form-row">
          <span class="moves-label head q-px-sm">{{ t('home.moves') }}</span>
          <!-- the form: plays every ticked move in order, then closes with the salute -->
          <button class="form-btn" :class="{ running: formRunning }" :disabled="!formList.length && !formRunning" @click="toggleForm">
            <span class="form-icon"><q-icon :name="formRunning ? 'stop' : 'play_arrow'" size="20px" /></span>
            <span class="column items-start">
              <span class="form-title"><span class="brush">套</span> {{ t('moves.kata') }} · {{ formRunning ? t('home.formStop') : t('home.formRun') }}</span>
              <span class="form-sub">
                <template v-if="formRunning">{{ formStep + 1 }} / {{ formList.length + 1 }} · {{ t('moves.' + current) }}</template>
                <template v-else-if="formList.length">{{ t('home.formInfo', { n: formList.length }) }}</template>
                <template v-else>{{ t('home.formEmpty') }}</template>
              </span>
            </span>
            <span v-if="formRunning" class="form-progress" :style="{ width: ((formStep + 1) / (formList.length + 1)) * 100 + '%' }" />
          </button>
          <button class="move-chip pinned" :class="{ active: current === 'salute' }" @click="playOne('salute')">
            <span class="brush move-glyph">礼</span>{{ t('moves.salute') }}
          </button>
          <span class="form-hint ink-soft gt-xs">{{ t('home.formHint') }}</span>
        </div>

        <transition-group tag="div" name="chip" class="moves-row q-mt-sm">
          <div
            v-for="(m, i) in settings.formMoves" :key="m.key" :data-move-idx="i"
            class="move-chip sortable" :class="{ active: current === m.key, off: !m.on, dragging: dragIdx === i }"
          >
            <span
              class="drag-handle" role="button" tabindex="0" :aria-label="t('moves.' + m.key)"
              @pointerdown="startDrag($event, i)" @keydown.left.prevent="settings.moveForm(i, i - 1)" @keydown.right.prevent="settings.moveForm(i, i + 1)"
            ><q-icon name="drag_indicator" size="18px" /></span>
            <button class="chip-play" @click="playOne(m.key)">
              <span class="brush move-glyph">{{ GLYPHS[m.key] }}</span><span class="chip-label">{{ t('moves.' + m.key) }}</span>
            </button>
            <button class="tick" :class="{ on: m.on }" :aria-pressed="m.on" :title="t('home.include')" @click="settings.toggleFormMove(m.key)">
              <q-icon :name="m.on ? 'check' : ''" size="14px" />
            </button>
          </div>
        </transition-group>
        <div class="form-hint ink-soft xs q-mt-xs q-px-sm">{{ t('home.formHint') }}</div>
      </div>
    </section>

    <section class="page-wrap features">
      <div class="cloud-divider" />
      <div class="grid-auto">
        <router-link v-for="f in features" :key="f.key" :to="f.to" class="feature silk-card silk-card--tint q-pa-lg" :style="{ '--tint': f.color }">
          <span class="seal feature-seal" :style="{ background: f.color }">{{ f.glyph }}</span>
          <h3 class="q-mt-md">{{ t('home.' + f.key) }}</h3>
          <p class="ink-soft q-mt-sm q-mb-none">{{ t('home.' + f.key + 'd') }}</p>
        </router-link>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import HeroCanvas from 'components/HeroCanvas.vue'
import { useGameStore } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { useContent } from 'src/composables/useContent'
import { CHAPTERS } from 'src/data/story/structure'

const { t } = useI18n()
const game = useGameStore()
const router = useRouter()
const { story } = useContent()

const hero = ref(null)
const settings = useSettingsStore()
const current = ref('salute')
const GLYPHS = {
  punch: '拳', kick: '腿', sideKick: '踹', elbow: '肘', doublePalm: '掌', horse: '马', dropStance: '仆',
  crane: '鹤', taiji: '太', tiger: '虎', mantis: '螂', snake: '蛇', drunken: '醉', bagua: '卦'
}

function playOne (name) {
  formRunning.value = false
  current.value = name
  hero.value?.play(name)
}

// ---- the form
const formRunning = ref(false)
const formStep = ref(0)
const formList = computed(() => settings.formMoves.filter(m => m.on).map(m => m.key))
function toggleForm () {
  if (formRunning.value) {
    hero.value?.stopSequence(); formRunning.value = false; playOne('idle'); current.value = ''
    return
  }
  formRunning.value = true
  hero.value?.playSequence([...formList.value, 'salute'], (name, i) => { current.value = name; formStep.value = i }, () => {
    formRunning.value = false; current.value = ''
  })
}

// ---- drag to reorder (mouse, pen and touch via pointer events)
const dragIdx = ref(-1)
function startDrag (e, i) {
  e.preventDefault()
  dragIdx.value = i
  const move = (ev) => {
    const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-move-idx]')
    if (!el) return
    const to = Number(el.dataset.moveIdx)
    if (to !== dragIdx.value) { settings.moveForm(dragIdx.value, to); dragIdx.value = to }
  }
  const up = () => {
    dragIdx.value = -1
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
    window.removeEventListener('pointercancel', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
  window.addEventListener('pointercancel', up)
}

const features = [
  { key: 'feat1', to: '/story', glyph: '书', color: '#f2a594' },
  { key: 'feat2', to: '/dojo', glyph: '拳', color: '#8fcdbd' },
  { key: 'feat3', to: '/map', glyph: '山', color: '#b6a6ea' }
]
const chapterGlyph = computed(() => CHAPTERS[game.chapter]?.glyph || '灯')

function begin () {
  game.newGame()
  router.push('/story')
}
</script>

<style lang="scss" scoped>
.hero-grid { display: grid; gap: 20px; grid-template-columns: 1fr; align-items: center; }
@media (min-width: 1024px) { .hero-grid { grid-template-columns: 1.05fr 1fr; gap: 36px; } }
.kicker { font-weight: 600; color: var(--ink-soft); }
.kicker-seal { width: 30px; height: 30px; font-size: 19px; }
.hero-title { font-size: clamp(42px, 7vw, 76px); margin-top: 14px; }
.hero-hanzi { font-size: clamp(30px, 4.5vw, 46px); color: var(--seal); margin-top: 4px; }
.hero-tag { font-size: 18px; line-height: 1.6; max-width: 520px; color: var(--ink-soft); margin-top: 14px; }
.status-seal { width: 52px; height: 52px; font-size: 30px; flex: none; }
.status-title { font-size: 22px; }

.hero-stage {
  position: relative; height: min(68vh, 600px); min-height: 420px; border-radius: 32px; overflow: hidden;
  background:
    radial-gradient(70% 55% at 50% 35%, rgba(255, 255, 255, 0.85), transparent 70%),
    linear-gradient(180deg, #fde3d8 0%, #f6e7f4 45%, #dff1ea 100%);
  box-shadow: var(--shadow);
  border: 1px solid var(--line);
}
.stage-sun { position: absolute; width: 46%; aspect-ratio: 1; border-radius: 50%; left: 27%; top: 8%; background: radial-gradient(circle, rgba(255, 168, 150, 0.55), rgba(255, 168, 150, 0) 70%); }
.stage-ring { position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; font-size: 18px; color: var(--seal); opacity: 0.5; letter-spacing: 0.2em; pointer-events: none; }
.stage-caption {
  position: absolute; left: 12px; top: 12px; right: 12px; pointer-events: none; z-index: 1;
  padding: 8px 12px; border-radius: 14px; background: color-mix(in srgb, var(--paper) 70%, transparent);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); width: fit-content; max-width: calc(100% - 24px);
  .head { font-size: 17px; line-height: 1.2; }
}
@media (max-width: 599px) { .stage-caption { .head { font-size: 15px; } } }

.form-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.form-btn {
  position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 8px;
  border: 0; border-radius: 14px; padding: 5px 14px 5px 5px; cursor: pointer; color: #fff8f0; text-align: left;
  background: linear-gradient(135deg, #e2574c 0%, #f08a6e 55%, #f3b27a 100%);
  box-shadow: 0 8px 18px -10px rgba(226, 87, 76, 0.9), inset 0 0 0 2px rgba(255, 248, 240, 0.35);
  transition: transform 0.15s ease, box-shadow 0.2s ease;
  &:hover { transform: translateY(-1px); }
  &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
  &.running { background: linear-gradient(135deg, #3a3346 0%, #6b5a8e 100%); }
}
.form-icon { width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; background: rgba(255, 248, 240, 0.22); flex: none; }
.form-title { font: 700 13.5px var(--body-font); .brush { font-size: 16px; } }
.form-sub { font-size: 11px; opacity: 0.9; }
.form-progress { position: absolute; left: 0; bottom: 0; height: 3px; background: #fff8f0; transition: width 0.4s ease; }
.form-hint { font-size: 11.5px; margin-left: 4px; }

.moves-row { display: flex; flex-wrap: wrap; gap: 5px; padding: 2px; }
.moves-label { font-size: 16px; flex: none; }
.move-chip {
  flex: none; display: inline-flex; align-items: center; gap: 5px; border: 1.5px solid var(--line); background: var(--paper-2);
  color: var(--ink); border-radius: 999px; padding: 3px 11px 3px 4px; font: 600 12.5px var(--body-font); cursor: pointer;
  transition: border-color 0.2s, background 0.2s, opacity 0.2s, box-shadow 0.2s; min-height: 32px;
  &:hover { border-color: var(--seal); }
  &.active { background: var(--seal); border-color: var(--seal); color: #fff8f0; .move-glyph { background: #fff8f0; color: var(--seal); } }
}
.move-chip.sortable { padding: 1px 3px 1px 0; gap: 0; cursor: default; user-select: none; -webkit-user-select: none; }
.move-chip.sortable.off { opacity: 0.5; }
.move-chip.sortable.dragging { box-shadow: 0 12px 24px -10px rgba(60, 30, 50, 0.45); border-color: var(--seal); transform: scale(1.05); z-index: 2; }
.drag-handle { display: grid; place-items: center; width: 22px; height: 30px; color: var(--ink-soft); cursor: grab; touch-action: none; border-radius: 8px; &:active { cursor: grabbing; } &:focus-visible { outline: 2px solid var(--seal); } }
.chip-play { display: inline-flex; align-items: center; gap: 5px; border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; padding: 2px 5px 2px 0; min-height: 28px; }
.tick {
  width: 19px; height: 19px; border-radius: 6px; border: 1.5px solid var(--ink-soft); background: transparent; color: #fff8f0;
  display: grid; place-items: center; cursor: pointer; margin-right: 3px; padding: 0; flex: none;
  &.on { background: #5fae8e; border-color: #5fae8e; }
}
.move-chip.active .tick { border-color: #fff8f0; }
.chip-move { transition: transform 0.25s ease; }
.chip-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.move-glyph { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--seal); color: #fff8f0; font-size: 13px; flex: none; }

// phones: the form button spans the row, chips sit in a tidy two-column grid with comfy touch targets
@media (max-width: 599px) {
  .moves-label { width: 100%; font-size: 15px; padding: 0 4px; }
  .form-btn { flex: 1 1 auto; }
  .moves-row { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  .move-chip.sortable { width: 100%; min-height: 36px; }
  .chip-play { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; justify-content: flex-start; }
  .tick { width: 22px; height: 22px; }
}

.feature { text-decoration: none; color: var(--ink); display: block; transition: transform 0.2s; &:hover { transform: translateY(-4px); } h3 { font-size: 26px; } }
.feature-seal { width: 52px; height: 52px; font-size: 30px; }
</style>
