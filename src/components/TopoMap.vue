<template>
  <div class="topo-wrap">
    <svg :viewBox="`0 0 ${S} ${S}`" class="topo" role="img" :aria-label="t('map.title')">
      <defs>
        <filter id="halo" x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d" />
          <feFlood :flood-color="dark ? '#191a2c' : '#fffaf2'" flood-opacity="0.9" />
          <feComposite in2="d" operator="in" result="h" />
          <feMerge><feMergeNode in="h" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="frameClip"><rect x="0" y="0" :width="S" :height="S" rx="28" /></clipPath>
        <radialGradient id="pulse"><stop offset="0" stop-color="#e2574c" stop-opacity="0.5" /><stop offset="1" stop-color="#e2574c" stop-opacity="0" /></radialGradient>
      </defs>

      <g clip-path="url(#frameClip)">
        <!-- hypsometric tints -->
        <path v-for="(b, i) in bands" :key="'b' + i" :d="b.d" :fill="b.fill" stroke="none" />
        <!-- hillshade -->
        <image v-if="shade" :href="shade" x="0" y="0" :width="S" :height="S" preserveAspectRatio="none" :style="{ mixBlendMode: dark ? 'soft-light' : 'multiply', opacity: dark ? 0.75 : 0.55 }" />
        <!-- contour lines -->
        <path v-for="(b, i) in bands" :key="'c' + i" :d="b.d" fill="none" :stroke="dark ? '#e9e2ff' : '#6b5a52'" :stroke-opacity="b.index ? 0.42 : 0.18" :stroke-width="b.index ? 1.3 : 0.6" />
        <!-- river & lake -->
        <path :d="riverD" fill="none" :stroke="dark ? '#7fb8e0' : '#79bfe0'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <path :d="riverD" fill="none" :stroke="dark ? '#a9d6f2' : '#bfe3f4'" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 14" />
        <ellipse :cx="X(LAKE.x)" :cy="Y(LAKE.y)" :rx="LAKE.r / EXT.span * S" :ry="LAKE.r / EXT.span * S * 0.72" :fill="dark ? '#5d93c4' : '#9fd3ee'" :stroke="dark ? '#a9d6f2' : '#5aa5cf'" stroke-width="2" />
        <!-- pilgrim path -->
        <path :d="pathD" fill="none" :stroke="dark ? '#191a2c' : '#fffaf2'" stroke-width="7" stroke-linecap="round" stroke-opacity="0.8" />
        <path :d="pathD" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 7" />
        <path v-if="travelledD" :d="travelledD" fill="none" stroke="#e2574c" stroke-width="4.5" stroke-linecap="round" />
      </g>

      <!-- the town of Baishui: wall, gates, blocks, river through it -->
      <g :transform="`translate(${X(TOWN.x)}, ${Y(TOWN.y)})`" class="town">
        <rect :x="-townR" :y="-townR" :width="townR * 2" :height="townR * 2" :fill="dark ? 'rgba(60,55,90,0.5)' : 'rgba(250,240,228,0.55)'" :stroke="dark ? '#e9e2ff' : '#6b5a52'" stroke-width="3" rx="2" />
        <rect v-for="(b, k) in townBlocks" :key="k" :x="b[0] * townR - townR * 0.1" :y="b[1] * townR - townR * 0.08" :width="townR * 0.2" :height="townR * 0.16" :fill="k % 5 === 0 ? '#c9473f' : (dark ? '#8a83b0' : '#b8a99a')" rx="1" />
        <rect v-for="(g2, k) in [[0, -1], [0, 1], [-1, 0], [1, 0]]" :key="'g' + k" :x="g2[0] * townR - 5" :y="g2[1] * townR - 5" width="10" height="10" fill="#c9473f" />
      </g>

      <!-- summit -->
      <g :transform="`translate(${X(SUMMIT.x)}, ${Y(SUMMIT.y)})`">
        <path d="M-13 9 L0 -14 L13 9 Z" fill="#fffaf2" stroke="#3a3346" stroke-width="2" />
      </g>

      <!-- stations -->
      <g v-for="(s, i) in stations" :key="s.id" class="station" :class="statusOf(s.id)" :transform="`translate(${X(s.x)}, ${Y(s.y)})`" tabindex="0" role="button" @click="emit('select', s.id)" @keydown.enter="emit('select', s.id)">
        <circle v-if="s.id === current" r="34" fill="url(#pulse)" class="pulse" />
        <circle r="20" :fill="statusOf(s.id) === 'locked' ? (dark ? '#3b3d5c' : '#e7e1d8') : s.color" :stroke="selected === s.id ? '#e2574c' : (dark ? '#f1eadf' : '#3a3346')" :stroke-width="selected === s.id ? 4 : 2" />
        <text y="8" text-anchor="middle" class="glyph" :fill="statusOf(s.id) === 'locked' ? '#9a93a8' : '#3a3346'">{{ s.glyph }}</text>
        <g :transform="`translate(${side(i) * 28}, 0)`">
          <text :text-anchor="side(i) > 0 ? 'start' : 'end'" y="-2" class="st-label" filter="url(#halo)" :fill="dark ? '#f1eadf' : '#2f2b3a'">{{ labels[s.id] }}</text>
          <text :text-anchor="side(i) > 0 ? 'start' : 'end'" y="17" class="st-alt" filter="url(#halo)" :fill="dark ? '#b7b0c8' : '#6a6378'">{{ s.alt.toLocaleString() }} m</text>
        </g>
      </g>

      <!-- compass -->
      <g :transform="`translate(${S - 70}, 74)`" class="compass">
        <circle r="38" :fill="dark ? 'rgba(25,26,44,0.75)' : 'rgba(255,250,242,0.85)'" :stroke="dark ? '#f1eadf' : '#3a3346'" stroke-width="1.5" />
        <path d="M0 -30 L8 0 L0 -6 L-8 0 Z" fill="#e2574c" />
        <path d="M0 30 L8 0 L0 6 L-8 0 Z" :fill="dark ? '#f1eadf' : '#3a3346'" />
        <text y="-40" text-anchor="middle" class="compass-n" :fill="dark ? '#f1eadf' : '#3a3346'">{{ t('map.north') }}</text>
      </g>

      <!-- scale bar (10 km) -->
      <g :transform="`translate(40, ${S - 46})`">
        <rect x="-10" y="-26" :width="scale10 + 20" height="44" rx="10" :fill="dark ? 'rgba(25,26,44,0.75)' : 'rgba(255,250,242,0.85)'" />
        <rect x="0" y="0" :width="scale10 / 2" height="7" :fill="dark ? '#f1eadf' : '#3a3346'" />
        <rect :x="scale10 / 2" y="0" :width="scale10 / 2" height="7" fill="none" :stroke="dark ? '#f1eadf' : '#3a3346'" stroke-width="1.5" />
        <text x="0" y="-8" class="scale-t" :fill="dark ? '#f1eadf' : '#3a3346'">0</text>
        <text :x="scale10" y="-8" text-anchor="end" class="scale-t" :fill="dark ? '#f1eadf' : '#3a3346'">10 {{ t('map.km') }}</text>
      </g>

      <!-- cartouche -->
      <g :transform="`translate(${S - 64}, ${S - 250})`">
        <rect x="-26" y="0" width="52" height="210" rx="8" fill="#e2574c" />
        <rect x="-21" y="5" width="42" height="200" rx="5" fill="none" stroke="#fffaf2" stroke-width="1.5" />
        <text v-for="(ch, k) in '昆仑山图'" :key="k" x="0" :y="44 + k * 46" text-anchor="middle" class="cartouche">{{ ch }}</text>
      </g>

      <rect x="1.5" y="1.5" :width="S - 3" :height="S - 3" rx="28" fill="none" :stroke="dark ? '#f1eadf' : '#3a3346'" stroke-opacity="0.5" stroke-width="3" />
      <rect x="12" y="12" :width="S - 24" :height="S - 24" rx="20" fill="none" stroke="#e2574c" stroke-opacity="0.55" stroke-width="1.5" />
    </svg>
  </div>
</template>

<script setup>
import { computed, onMounted, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { contours } from 'd3-contour'
import { heightGridExt, pilgrimPath, RIVER, LAKE, SUMMIT, TOWN, EXT, MAP_KM, MIN_ALT, MAX_ALT } from 'src/three/terrain'
import { useSettingsStore } from 'stores/settings'

const props = defineProps({
  stations: { type: Array, required: true },
  labels: { type: Object, required: true },
  visited: { type: Array, default: () => [] },
  current: { type: String, default: null },
  selected: { type: String, default: null },
  travelledFrac: { type: Number, default: 0 }
})
const emit = defineEmits(['select'])
const { t } = useI18n()
const settings = useSettingsStore()
const dark = computed(() => settings.dark)

const S = 1000
const N = 190
const scale10 = (S / (MAP_KM * EXT.span)) * 10
// map units → SVG pixels over the full map (town included)
const X = (x) => ((x - EXT.x0) / EXT.span) * S
const Y = (y) => ((y - EXT.y0) / EXT.span) * S

// cached grid
let GRID = null
const grid = () => (GRID ||= heightGridExt(N))

const LIGHT = ['#a9dcc0', '#bde4b4', '#d4e8ad', '#e8e6a8', '#f4dba6', '#f6cba4', '#f0b9a8', '#e6b2be', '#d5b6dd', '#dccdf0', '#ece6f8', '#f8f6fd', '#ffffff']
const DARK = ['#2e5755', '#3a6158', '#4a6a58', '#5c6d58', '#6f6c5c', '#7a6461', '#7b5b67', '#735a7a', '#6b6290', '#7d78aa', '#9c99c6', '#c4c2e2', '#e6e6f6']
function tint (alt) {
  const ramp = dark.value ? DARK : LIGHT
  const k = Math.max(0, Math.min(1, (alt - MIN_ALT) / (MAX_ALT - MIN_ALT)))
  return ramp[Math.min(ramp.length - 1, Math.floor(k * ramp.length))]
}

const geoms = shallowRef([])
const shade = shallowRef(null)

function ringsToPath (coords) {
  const k = S / N
  let d = ''
  for (const poly of coords) {
    for (const ring of poly) {
      d += 'M' + ring.map(([x, y]) => `${(x * k).toFixed(1)},${(y * k).toFixed(1)}`).join('L') + 'Z'
    }
  }
  return d
}

onMounted(() => {
  const g = grid()
  const thresholds = []
  for (let a = 500; a < MAX_ALT; a += 250) thresholds.push(a)
  const cs = contours().size([N + 1, N + 1]).thresholds(thresholds)(Array.from(g))
  geoms.value = cs.map(c => ({ value: c.value, d: ringsToPath(c.coordinates), index: c.value % 1000 === 0 }))
  // hillshade
  const M = N + 1
  const cv = document.createElement('canvas'); cv.width = M; cv.height = M
  const ctx = cv.getContext('2d')
  const img = ctx.createImageData(M, M)
  const cell = (MAP_KM * EXT.span * 1000) / N
  const lx = -0.6; const ly = -0.6; const lz = 0.55
  const ln = Math.hypot(lx, ly, lz)
  for (let j = 0; j < M; j++) {
    for (let i = 0; i < M; i++) {
      const h = (ii, jj) => g[Math.min(M - 1, Math.max(0, jj)) * M + Math.min(M - 1, Math.max(0, ii))]
      const dx = (h(i + 1, j) - h(i - 1, j)) / (2 * cell) * 2.2
      const dy = (h(i, j + 1) - h(i, j - 1)) / (2 * cell) * 2.2
      const nx = -dx; const ny = -dy; const nz = 1
      const nn = Math.hypot(nx, ny, nz)
      const sh = Math.max(0, (nx * lx + ny * ly + nz * lz) / (nn * ln))
      const v = Math.round(110 + sh * 145)
      const o = (j * M + i) * 4
      img.data[o] = v; img.data[o + 1] = v - 4; img.data[o + 2] = v + 6; img.data[o + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  shade.value = cv.toDataURL()
})

const bands = computed(() => geoms.value.map(b => ({ ...b, fill: tint(b.value + 125) })))

const line = (pts) => 'M' + pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('L')
const riverD = computed(() => {
  // smooth river with quadratic segments
  const p = RIVER.map(([x, y]) => [X(x), Y(y)])
  let d = `M${p[0][0]},${p[0][1]}`
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2; const my = (p[i][1] + p[i + 1][1]) / 2
    d += ` Q${p[i][0]},${p[i][1]} ${mx},${my}`
  }
  d += ` L${p[p.length - 1][0]},${p[p.length - 1][1]}`
  return d
})
const pathPts = pilgrimPath().map(q => [q.x, q.y])
const pathD = line(pathPts)
const travelledD = computed(() => {
  const n = Math.round(props.travelledFrac * (pathPts.length - 1))
  return n > 1 ? line(pathPts.slice(0, n + 1)) : ''
})

function statusOf (id) {
  if (id === props.current) return 'current'
  if (props.visited.includes(id)) return 'visited'
  return 'locked'
}
// alternate label sides; the crowded upper stations go left/right
const side = (i) => [1, 1, 1, 1, -1, 1, -1, 1, -1, 1][i] ?? 1
// town plan: city wall, gate towers and blocks of houses
const townR = computed(() => (TOWN.r * 0.92 / EXT.span) * S)
const townBlocks = (() => {
  const out = []
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    if (i === 0 || j === 0) continue
    out.push([i * 0.27, j * 0.27])
  }
  return out
})()
</script>

<style scoped>
.topo-wrap { width: 100%; }
.topo { width: 100%; height: auto; display: block; border-radius: 24px; box-shadow: var(--shadow); background: var(--paper-2); }
.station { cursor: pointer; outline: none; }
.station:focus-visible circle:nth-of-type(1) { stroke: #e2574c; stroke-width: 4; }
.station.locked { opacity: 0.8; }
.glyph { font-family: var(--brush-font); font-size: 24px; pointer-events: none; }
.st-label { font-family: var(--head-font); font-size: 23px; font-weight: 700; }
.st-alt { font-family: var(--body-font); font-size: 15px; }
.peak-label { font-family: var(--body-font); font-size: 17px; font-weight: 600; }
.compass-n { font-family: var(--head-font); font-size: 20px; font-weight: 700; }
.scale-t { font-family: var(--body-font); font-size: 15px; }
.cartouche { font-family: var(--brush-font); font-size: 36px; fill: #fffaf2; }
.pulse { animation: pulse 2s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
@keyframes pulse { 0%, 100% { transform: scale(0.8); opacity: 1; } 50% { transform: scale(1.25); opacity: 0.5; } }
</style>
