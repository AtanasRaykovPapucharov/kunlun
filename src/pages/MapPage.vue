<template>
  <q-page class="page-wrap map-page">
    <div class="page-title">
      <h1>{{ t('map.title') }}</h1>
      <span class="brush">昆仑山</span>
    </div>
    <p class="ink-soft q-mt-none">{{ t('map.subtitle') }}</p>

    <div class="row q-col-gutter-lg">
      <div class="col-12 col-md-8">
        <div class="view-switch silk-card q-pa-xs row no-wrap">
          <button v-for="v in ['2d', '3d']" :key="v" class="vs-btn col" :class="{ active: view === v }" @click="view = v">
            <q-icon :name="v === '2d' ? 'map' : 'view_in_ar'" class="q-mr-xs" />{{ t(v === '2d' ? 'map.tab2d' : 'map.tab3d') }}
          </button>
        </div>
        <div class="q-mt-md">
          <TopoMap v-if="view === '2d'" :stations="stationList" :labels="labels" :visited="game.stations" :current="current" :selected="selected" :travelled-frac="travelledFrac" @select="select" />
          <div v-else class="three-box silk-card overflow-hidden">
            <MountainCanvas :key="locale" :stations="stationList" :labels="labels" :current="current" :focus="selected" @select="select" />
            <div class="hint3d chip-soft"><q-icon name="touch_app" />{{ touchUi ? t('map.hint3dTouch') : t('map.hint3d') }}</div>
          </div>
        </div>
        <div class="legend row q-gutter-sm q-mt-sm items-center">
          <span class="chip-soft"><i class="lg-line path" />{{ t('map.path') }}</span>
          <span class="chip-soft"><i class="lg-line river" />{{ t('map.river') }}</span>
          <span class="chip-soft"><i class="lg-dot lake" />{{ t('map.lake') }}</span>
          <span class="chip-soft"><i class="lg-ramp" />{{ t('map.contour') }}</span>
        </div>
      </div>

      <div class="col-12 col-md-4">
        <transition name="fade-up" mode="out-in">
          <div v-if="sel" :key="sel.id" class="silk-card silk-card--tint q-pa-lg sel-card" :style="{ '--tint': sel.color }">
            <div class="row items-center no-wrap">
              <span class="seal sel-seal" :style="{ background: sel.color, color: '#3a3346' }">{{ sel.glyph }}</span>
              <div class="q-ml-md">
                <div class="head sel-name">{{ labels[sel.id] }}</div>
                <div class="ink-soft">{{ t('map.altitude') }}: {{ sel.alt.toLocaleString() }} m</div>
              </div>
            </div>
            <p class="q-mt-md q-mb-sm">{{ t('stationDesc.' + sel.id) }}</p>
            <div class="row items-center q-gutter-sm">
              <span class="chip-soft" :class="statusOf(sel.id)">
                <q-icon :name="statusOf(sel.id) === 'current' ? 'my_location' : statusOf(sel.id) === 'visited' ? 'check_circle' : 'lock'" />
                {{ t('map.' + statusOf(sel.id)) }}
              </span>
              <q-btn v-if="sel.style && (game.learned.includes(sel.style) || settings.freeMode)" outline dense no-caps color="primary" class="pill-btn q-px-md" icon="sports_martial_arts" :label="t('map.goLesson') + ': ' + styleName(sel.style)" :to="'/dojo/' + sel.style" />
              <q-btn v-if="statusOf(sel.id) === 'current'" unelevated dense no-caps color="primary" class="pill-btn q-px-md" icon="auto_stories" :label="t('map.goStory')" to="/story" />
            </div>
          </div>
        </transition>

        <div class="timeline q-mt-md">
          <button v-for="s in [...stationList].reverse()" :key="s.id" class="tl-item" :class="[statusOf(s.id), { sel: selected === s.id }]" @click="select(s.id)">
            <span class="tl-dot" :style="{ background: statusOf(s.id) === 'locked' ? 'var(--line)' : s.color, color: statusOf(s.id) === 'locked' ? 'var(--ink-soft)' : '#3a3346' }"><span class="brush">{{ s.glyph }}</span></span>
            <span class="col text-left">
              <span class="tl-name">{{ labels[s.id] }}</span>
              <span class="tl-alt ink-soft">{{ s.alt.toLocaleString() }} m</span>
            </span>
            <q-icon v-if="statusOf(s.id) === 'current'" name="my_location" color="primary" />
            <q-icon v-else-if="statusOf(s.id) === 'visited'" name="check" color="positive" />
          </button>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import TopoMap from 'components/TopoMap.vue'
import MountainCanvas from 'components/MountainCanvas.vue'
import { stations } from 'src/data/map'
import { useGameStore } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { useContent } from 'src/composables/useContent'
const touchUi = typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches

const { t } = useI18n()
const game = useGameStore()
const settings = useSettingsStore()
const { styleName, locale } = useContent()

const stationList = stations()
const view = ref('2d')
const labels = computed(() => Object.fromEntries(stationList.map(s => [s.id, t('stations.' + s.id)])))
const current = computed(() => game.started ? game.stations[game.stations.length - 1] || null : null)
const selected = ref(current.value || 'emptySky')
const sel = computed(() => stationList.find(s => s.id === selected.value))
const travelledFrac = computed(() => stationList.find(s => s.id === current.value)?.frac || 0)

function statusOf (id) {
  if (id === current.value) return 'current'
  if (game.stations.includes(id)) return 'visited'
  return 'locked'
}
function select (id) { selected.value = id }
</script>

<style lang="scss" scoped>
.view-switch { border-radius: 999px; gap: 4px; }
.vs-btn {
  border: 0; background: transparent; color: var(--ink-soft); padding: 10px 12px; border-radius: 999px; font: 600 15px var(--body-font); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s;
  &.active { background: var(--seal); color: #fff8f0; }
}
.three-box { position: relative; height: min(72vh, 640px); min-height: 380px; }
.hint3d { position: absolute; left: 12px; bottom: 12px; max-width: calc(100% - 130px); font-size: 12px; pointer-events: none; background: var(--card); z-index: 4; }
.lg-line { display: inline-block; width: 22px; height: 4px; border-radius: 4px; &.path { background: repeating-linear-gradient(90deg, #e2574c 0 6px, transparent 6px 10px); } &.river { background: #79bfe0; height: 6px; } }
.lg-dot.lake { display: inline-block; width: 14px; height: 10px; border-radius: 50%; background: #9fd3ee; border: 1.5px solid #5aa5cf; }
.lg-ramp { display: inline-block; width: 40px; height: 10px; border-radius: 4px; background: linear-gradient(90deg, #a9dcc0, #e8e6a8, #f6cba4, #d5b6dd, #fff); border: 1px solid var(--line); }

.sel-seal { width: 54px; height: 54px; font-size: 32px; flex: none; }
.sel-name { font-size: 24px; }
.chip-soft.current { border-color: var(--seal); color: var(--seal); }
.chip-soft.visited { border-color: var(--jade); }

.timeline { display: flex; flex-direction: column; gap: 6px; position: relative; }
.tl-item {
  display: flex; align-items: center; gap: 12px; padding: 8px 12px; border-radius: 16px; border: 1px solid transparent; background: transparent;
  color: var(--ink); cursor: pointer; text-align: left; font-family: var(--body-font); transition: background 0.2s;
  &:hover, &.sel { background: var(--card); border-color: var(--line); }
  &.locked { opacity: 0.65; }
}
.tl-dot { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #3a3346; font-size: 20px; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.6); }
.tl-name { display: block; font-weight: 600; }
.tl-alt { display: block; font-size: 13px; }
</style>
