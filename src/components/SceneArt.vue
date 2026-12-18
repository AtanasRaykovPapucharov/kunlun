<template>
  <div class="scene-art" :style="{ height }">
    <svg viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient :id="uid + 'sky'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="cfg.sky[0]" />
          <stop offset="1" :stop-color="cfg.sky[1]" />
        </linearGradient>
        <linearGradient :id="uid + 'mist'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity="0" />
          <stop offset="1" stop-color="#fff" stop-opacity="0.55" />
        </linearGradient>
        <radialGradient :id="uid + 'sun'">
          <stop offset="0" :stop-color="cfg.sun" stop-opacity="1" />
          <stop offset="0.6" :stop-color="cfg.sun" stop-opacity="0.85" />
          <stop offset="1" :stop-color="cfg.sun" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="260" :fill="`url(#${uid}sky)`" />
      <circle :cx="sunX" cy="78" r="70" :fill="`url(#${uid}sun)`" />
      <circle :cx="sunX" cy="78" r="34" :fill="cfg.sun" />
      <text x="770" y="205" text-anchor="end" class="big-glyph" :fill="cfg.hills[0]" fill-opacity="0.16">{{ cfg.glyph }}</text>

      <!-- motif: clouds / moon / snow are drawn behind the hills -->
      <g v-if="cfg.motif === 'clouds'" class="drift">
        <path v-for="c in cloudsPts" :key="c.x" :d="cloud(c.x, c.y, c.s)" fill="#fff" fill-opacity="0.75" stroke="#fff" stroke-width="2" />
      </g>
      <g v-if="cfg.motif === 'moon'">
        <circle v-for="(s, i) in stars" :key="i" :cx="s[0]" :cy="s[1]" :r="s[2]" fill="#fff" fill-opacity="0.8" class="twinkle" :style="{ animationDelay: i * 0.3 + 's' }" />
      </g>

      <path v-for="(d, i) in hills" :key="i" :d="d" :fill="cfg.hills[i]" :fill-opacity="0.92" />
      <rect y="150" width="800" height="110" :fill="`url(#${uid}mist)`" />

      <g v-if="cfg.motif === 'lanterns'">
        <path d="M0 18 Q200 60 400 26 T800 30" fill="none" stroke="#3a3346" stroke-opacity="0.45" stroke-width="1.5" />
        <g v-for="(l, i) in lanterns" :key="i" :transform="`translate(${l[0]}, ${l[1]})`" class="sway" :style="{ animationDelay: i * 0.4 + 's' }">
          <line x1="0" y1="-8" x2="0" y2="0" stroke="#3a3346" stroke-opacity="0.5" />
          <ellipse cx="0" cy="14" rx="12" ry="15" :fill="i % 2 ? '#f08a7e' : '#f6b26b'" />
          <rect x="-6" y="-2" width="12" height="4" fill="#3a3346" fill-opacity="0.6" />
          <rect x="-6" y="27" width="12" height="4" fill="#3a3346" fill-opacity="0.6" />
          <line x1="0" y1="31" x2="0" y2="42" stroke="#e2574c" stroke-width="2" />
        </g>
      </g>
      <g v-if="cfg.motif === 'boat'">
        <path d="M0 214 Q200 204 400 214 T800 212 V260 H0Z" fill="#9fd0ef" fill-opacity="0.7" />
        <g transform="translate(300, 200)" class="bob">
          <path d="M-60 8 Q0 24 60 8 L50 0 L-50 0 Z" fill="#5b4a6e" />
          <path d="M-8 0 L-6 -38 L18 0 Z" fill="#f8eedb" />
          <circle cx="30" cy="-10" r="7" fill="#3a3346" />
          <path d="M18 -12 L42 -12 L30 -24 Z" fill="#c9a26b" />
        </g>
      </g>
      <g v-if="cfg.motif === 'pines'">
        <g v-for="(p, i) in pines" :key="i" :transform="`translate(${p[0]}, ${p[1]}) scale(${p[2]})`">
          <rect x="-2" y="0" width="4" height="22" fill="#4b3b3b" />
          <path d="M0 -40 L18 -8 L-18 -8 Z M0 -28 L22 4 L-22 4 Z" :fill="cfg.hills[0]" />
        </g>
      </g>
      <g v-if="cfg.motif === 'flags'">
        <path d="M60 60 Q400 130 760 70" fill="none" stroke="#3a3346" stroke-opacity="0.4" />
        <rect v-for="(f, i) in flags" :key="i" :x="f[0]" :y="f[1]" width="16" height="20" :fill="['#9fd0ef', '#fff', '#f08a7e', '#7cc6b5', '#f6dd9a'][i % 5]" class="sway" :style="{ animationDelay: i * 0.15 + 's' }" />
      </g>
      <g v-if="cfg.motif === 'pagoda'" transform="translate(600, 112)">
        <rect x="-26" y="60" width="52" height="40" :fill="cfg.hills[0]" />
        <path d="M-46 64 Q0 44 46 64 L30 52 L-30 52 Z" fill="#3a3346" fill-opacity="0.75" />
        <rect x="-20" y="22" width="40" height="30" :fill="cfg.hills[0]" />
        <path d="M-38 26 Q0 8 38 26 L24 14 L-24 14 Z" fill="#3a3346" fill-opacity="0.75" />
        <rect x="-14" y="-8" width="28" height="22" :fill="cfg.hills[0]" />
        <path d="M-30 -4 Q0 -20 30 -4 L18 -14 L-18 -14 Z" fill="#3a3346" fill-opacity="0.75" />
        <line x1="0" y1="-14" x2="0" y2="-34" stroke="#3a3346" stroke-width="3" />
      </g>
      <g v-if="cfg.motif === 'crane'" class="glide">
        <path d="M0 0 Q-30 -26 -70 -18 Q-40 -10 -18 4 Q-50 10 -80 30 Q-30 22 0 8 L40 4 L52 -2 L40 0 Z" fill="#fff" stroke="#3a3346" stroke-width="1.5" />
        <circle cx="46" cy="-1" r="3" fill="#e2574c" />
      </g>
      <g v-if="cfg.motif === 'snow'">
        <circle v-for="(s, i) in snow" :key="i" :cx="s[0]" :cy="s[1]" :r="s[2]" fill="#fff" class="fall" :style="{ animationDelay: (i % 9) * 0.6 + 's', animationDuration: 5 + (i % 5) + 's' }" />
      </g>
      <path d="M0 250 Q400 236 800 250 V260 H0Z" :fill="cfg.hills[2]" fill-opacity="0.5" />
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { SCENES } from 'src/data/story/structure'

const props = defineProps({
  scene: { type: String, default: 'river' },
  height: { type: String, default: '200px' }
})

const uid = 's' + Math.random().toString(36).slice(2, 8)
const cfg = computed(() => SCENES[props.scene] || SCENES.river)

// deterministic pseudo-random per scene
function rng (seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
const seed = computed(() => [...props.scene].reduce((a, c) => a + c.charCodeAt(0) * 31, 7))
const sunX = computed(() => 140 + (seed.value % 5) * 110)

const hills = computed(() => {
  const r = rng(seed.value)
  const layers = []
  const bases = [120, 160, 200]
  for (let L = 0; L < 3; L++) {
    let d = `M0 260 L0 ${bases[L]}`
    const peaks = 4 + L * 2
    for (let i = 1; i <= peaks; i++) {
      const x = (i / peaks) * 800
      const px = x - 800 / peaks / 2 + (r() - 0.5) * 40
      const py = bases[L] - 30 - r() * (90 - L * 22)
      d += ` Q${px.toFixed(0)} ${py.toFixed(0)} ${x.toFixed(0)} ${(bases[L] + (r() - 0.5) * 20).toFixed(0)}`
    }
    d += ' L800 260 Z'
    layers.push(d)
  }
  return layers
})

const cloud = (x, y, s) => `M${x} ${y} q${8 * s} ${-14 * s} ${20 * s} ${-4 * s} q${10 * s} ${-12 * s} ${22 * s} 0 q${14 * s} ${-2 * s} ${10 * s} ${10 * s} z`
const cloudsPts = [{ x: 80, y: 70, s: 3 }, { x: 420, y: 46, s: 2.4 }, { x: 640, y: 90, s: 2 }]
const stars = Array.from({ length: 26 }, (_, i) => [(i * 137) % 800, 10 + ((i * 53) % 110), 0.8 + (i % 3) * 0.6])
const lanterns = [[90, 34], [210, 50], [330, 40], [470, 30], [590, 28], [720, 34]]
const pines = [[60, 210, 1.2], [110, 220, 0.9], [690, 205, 1.3], [740, 222, 1], [170, 228, 0.7]]
const flags = Array.from({ length: 16 }, (_, i) => { const x = 80 + i * 44; const tt = (x - 60) / 700; return [x, 60 + tt * (1 - tt) * 4 * 30 + (tt * 10)] })
const snow = Array.from({ length: 40 }, (_, i) => [(i * 97) % 800, (i * 41) % 200, 1 + (i % 3)])
</script>

<style scoped>
.scene-art { width: 100%; overflow: hidden; border-radius: var(--radius) var(--radius) 0 0; }
.scene-art svg { width: 100%; height: 100%; display: block; }
.big-glyph { font-family: var(--brush-font); font-size: 220px; }
.sway { animation: sway 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
@keyframes sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
.bob { animation: bob 3s ease-in-out infinite; }
@keyframes bob { 0%, 100% { transform: translate(300px, 200px); } 50% { transform: translate(300px, 204px) rotate(1deg); } }
.drift { animation: drift 18s ease-in-out infinite alternate; }
@keyframes drift { from { transform: translateX(-20px); } to { transform: translateX(30px); } }
.glide { animation: glide 14s ease-in-out infinite alternate; }
@keyframes glide { from { transform: translate(180px, 90px) scale(0.9); } to { transform: translate(520px, 60px) scale(1); } }
.twinkle { animation: twinkle 2.4s ease-in-out infinite; }
@keyframes twinkle { 50% { opacity: 0.2; } }
.fall { animation: fall 6s linear infinite; }
@keyframes fall { from { transform: translateY(-40px); } to { transform: translateY(240px); } }
</style>
