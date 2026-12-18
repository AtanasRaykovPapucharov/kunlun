<template>
  <div class="scene-art" :class="{ dim: $q.dark.isActive }" :style="{ minHeight: height }">
    <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <!-- aged silk: fine weave, slow stains and a darkened border -->
        <filter :id="uid + 'weave'" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.2  0 0 0 0.16 0" />
        </filter>
        <filter :id="uid + 'stain'" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" :seed="seed % 40" />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.42  0 0 0 0 0.22  0 0 0 0.35 -0.08" />
        </filter>
        <filter :id="uid + 'ink'" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" :seed="seed % 50" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter :id="uid + 'fine'" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="1" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter :id="uid + 'mist'" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="10" /></filter>
        <filter :id="uid + 'soft'"><feGaussianBlur stdDeviation="1.4" /></filter>

        <linearGradient :id="uid + 'silk'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="silk[0]" /><stop offset="1" :stop-color="silk[1]" />
        </linearGradient>
        <linearGradient :id="uid + 'silkc'"><stop offset="0" :stop-color="silk[1]" /></linearGradient>
        <radialGradient :id="uid + 'vig'" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stop-color="#8a6a3a" stop-opacity="0" /><stop offset="1" stop-color="#6b4f28" stop-opacity="0.35" />
        </radialGradient>
        <!-- blue-green mineral pigments over an ochre ground -->
        <linearGradient :id="uid + 'gm'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="pal.top" /><stop offset="0.35" :stop-color="pal.mid" />
          <stop offset="0.75" :stop-color="pal.low" stop-opacity="0.9" /><stop offset="1" :stop-color="silk[1]" stop-opacity="0" />
        </linearGradient>
        <linearGradient :id="uid + 'gf'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6d8ea6" stop-opacity="0.7" /><stop offset="0.6" stop-color="#8fa79a" stop-opacity="0.5" />
          <stop offset="1" :stop-color="silk[1]" stop-opacity="0" />
        </linearGradient>
        <linearGradient :id="uid + 'gs'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbf8f0" /><stop offset="0.4" stop-color="#e9e6de" />
          <stop offset="0.75" stop-color="#9fb0b8" stop-opacity="0.8" /><stop offset="1" :stop-color="silk[1]" stop-opacity="0" />
        </linearGradient>
        <linearGradient :id="uid + 'gb'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="pal.bank" /><stop offset="0.5" stop-color="#d4b77e" /><stop offset="1" stop-color="#c9a466" />
        </linearGradient>
        <linearGradient :id="uid + 'gsb'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f7f4ec" /><stop offset="1" stop-color="#d9d6cc" />
        </linearGradient>
        <linearGradient :id="uid + 'grock'" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3a342a" /><stop offset="0.45" stop-color="#8a7350" /><stop offset="1" stop-color="#c7a56c" /></linearGradient>
        <radialGradient :id="uid + 'glow'"><stop offset="0" stop-color="#ffb066" stop-opacity="0.7" /><stop offset="1" stop-color="#ffb066" stop-opacity="0" /></radialGradient>
        <radialGradient :id="uid + 'peach'" cx="0.35" cy="0.3"><stop offset="0" stop-color="#fde3cf" /><stop offset="0.6" stop-color="#f0a284" /><stop offset="1" stop-color="#d65f50" /></radialGradient>
        <radialGradient :id="uid + 'moon'"><stop offset="0.5" stop-color="#fbf6e4" /><stop offset="0.62" stop-color="#fbf6e4" stop-opacity="0.35" /><stop offset="1" stop-color="#fbf6e4" stop-opacity="0" /></radialGradient>
      </defs>

      <!-- silk -->
      <rect width="800" height="320" :fill="`url(#${uid}silk)`" />
      <rect width="800" height="320" :filter="`url(#${uid}stain)`" />

      <!-- the low sun of the court painters -->
      <circle v-if="!night" :cx="sunX" cy="70" r="16" fill="#c8402e" fill-opacity="0.55" />

      <g v-html="art.base" />

      <!-- night: an indigo wash over the whole silk, then the lights -->
      <rect v-if="night" width="800" height="320" fill="#1d2a55" fill-opacity="0.36" style="mix-blend-mode: multiply" />
      <g v-if="night">
        <circle :cx="sunX" cy="64" r="40" :fill="`url(#${uid}moon)`" />
      </g>
      <g v-html="art.lights" />

      <rect width="800" height="320" :filter="`url(#${uid}weave)`" />
      <rect width="800" height="320" :fill="`url(#${uid}vig)`" />

      <!-- inscription: four-character poem, signature and seals -->
      <g :transform="`translate(${inscriptionX}, 0)`">
        <text v-for="(ch, i) in poem" :key="i" x="0" :y="44 + i * 30" text-anchor="middle" class="poem" :fill="night ? '#efe6d2' : '#2a2620'" fill-opacity="0.88">{{ ch }}</text>
        <text v-for="(ch, i) in sign" :key="'s' + i" :x="inscriptionX > 400 ? -26 : 26" :y="40 + i * 13" text-anchor="middle" class="sign" :fill="night ? '#efe6d2' : '#2a2620'" fill-opacity="0.7">{{ ch }}</text>
        <rect x="-11" :y="44 + poem.length * 30 - 14" width="22" height="22" rx="2" fill="#b8322a" fill-opacity="0.9" />
        <text x="0" :y="44 + poem.length * 30 + 3" text-anchor="middle" class="seal-t">{{ cfg.glyph }}</text>
      </g>
      <!-- collector's seals in the far corner -->
      <g :transform="`translate(${inscriptionX > 400 ? 46 : 742}, 22)`" opacity="0.75">
        <rect x="-8" y="0" width="16" height="16" fill="none" stroke="#b8322a" stroke-width="1.6" />
        <text x="0" y="12.5" text-anchor="middle" class="seal-s">珍</text>
        <rect x="-7" y="22" width="14" height="14" rx="7" fill="#b8322a" fill-opacity="0.85" />
        <text x="0" y="33" text-anchor="middle" class="seal-s" fill="#fff4ea">玩</text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { SCENES } from 'src/data/story/structure'
import { paint } from 'src/art/shanshui'

const props = defineProps({
  scene: { type: String, default: 'river' },
  height: { type: String, default: '240px' }
})
const $q = useQuasar()

const uid = 's' + Math.random().toString(36).slice(2, 8)
const SNOW = ['bagua', 'duel', 'endFall', 'drunken']
const AUTUMN = ['tigerGate', 'returnRiver', 'pavilion', 'endJustice', 'pilgrims']

const cfg = computed(() => SCENES[props.scene] || SCENES.river)
const seed = computed(() => [...props.scene].reduce((a, c) => a + c.charCodeAt(0) * 31, 7))
const night = computed(() => {
  const n = parseInt(cfg.value.sky[0].slice(1), 16)
  return ((n >> 16) + ((n >> 8) & 255) + (n & 255)) / 3 < 90
})
const poem = computed(() => [...(cfg.value.poem || '')])
const sign = [...'昆仑山人']
const sunX = computed(() => 150 + (seed.value % 5) * 80)
const inscriptionX = computed(() => (['plum', 'peach'].includes(cfg.value.motif) || sunX.value > 400 ? 100 : 700))

const silk = ['#efe3c4', '#e3d1a4']
// scene tint nudges the mineral greens: warmer for temples, cooler for lakes and snow
const pal = computed(() => {
  const m = cfg.value.motif
  if (m === 'pagoda' || AUTUMN.includes(props.scene)) return { top: '#5c8166', mid: '#9aa56a', low: '#d2a868', bank: '#b9a86e' }
  if (m === 'crane' || m === 'clouds') return { top: '#4f7f86', mid: '#79a294', low: '#c9b98a', bank: '#a9b083' }
  return { top: '#4f7f62', mid: '#86a868', low: '#d0b277', bank: '#a8ad72' }
})

const art = computed(() => paint(props.scene, { ...cfg.value, night: night.value, snow: SNOW.includes(props.scene), autumn: AUTUMN.includes(props.scene) }, uid))
</script>

<style scoped>
.scene-art { width: 100%; aspect-ratio: 5 / 2; max-height: 360px; overflow: hidden; border-radius: var(--radius) var(--radius) 0 0; background: #e3d1a4; }
.scene-art svg { width: 100%; height: 100%; display: block; }
.scene-art.dim svg { filter: brightness(0.82) saturate(0.92); }
.poem { font-family: var(--brush-font); font-size: 27px; }
.sign { font-family: var(--brush-font); font-size: 11px; }
.seal-t { font-family: var(--brush-font); font-size: 15px; fill: #fff4ea; }
.seal-s { font-family: var(--brush-font); font-size: 11px; fill: #b8322a; }
:deep(.sway) { animation: sway 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
@keyframes sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
:deep(.bob) { animation: bob 3s ease-in-out infinite; }
@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
:deep(.drift) { animation: drift 18s ease-in-out infinite alternate; }
@keyframes drift { from { transform: translateX(-14px); } to { transform: translateX(22px); } }
:deep(.fall) { animation: fall 7s linear infinite; }
@keyframes fall { from { transform: translateY(-30px); } to { transform: translateY(330px); } }
@media (prefers-reduced-motion: reduce) { :deep(.sway), :deep(.bob), :deep(.drift), :deep(.fall) { animation: none; } }
</style>
