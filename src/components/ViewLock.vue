<template>
  <!-- Phones and tablets: the 3D view starts locked, so swiping scrolls the page.
       One tap on the button unlocks it for turning and zooming; it locks again by itself
       when it scrolls out of sight. On desktop the mouse wheel scrolls the page and
       Ctrl/⌘ + wheel zooms, like an embedded map. -->
  <div v-if="enabled" class="view-lock" :class="{ unlocked: !locked }">
    <transition name="vl-fade">
      <div v-if="hint" class="vl-hint">{{ hint }}</div>
    </transition>
    <button v-if="coarse" type="button" class="vl-btn" :aria-pressed="!locked" @click="toggle">
      <q-icon :name="locked ? 'pan_tool' : 'check'" size="16px" />
      <span>{{ locked ? t('view.rotate') : t('view.done') }}</span>
    </button>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  scene: { type: Object, default: null }, // the three.js scene wrapper (has setInteractive)
  target: { type: Object, default: null } // the element that holds the canvas
})
const { t } = useI18n()

const coarse = typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
const locked = ref(coarse)
const enabled = ref(false)
const hint = ref('')
let hintTimer = 0
let io = null
let touch = null

function showHint (text, ms = 1800) {
  hint.value = text
  clearTimeout(hintTimer)
  hintTimer = setTimeout(() => { hint.value = '' }, ms)
}

function apply () {
  props.scene?.setInteractive?.(!locked.value)
}

function toggle () {
  locked.value = !locked.value
  hint.value = ''
  navigator.vibrate?.(6)
}

// desktop: a plain wheel scrolls the page; Ctrl/⌘ + wheel (and trackpad pinch) zooms the scene
function onWheel (e) {
  if (e.ctrlKey || e.metaKey) return
  e.stopPropagation()
  showHint(isMac ? t('view.wheelHintMac') : t('view.wheelHint'), 1400)
}

// touch, locked: a sideways swipe means the reader wanted to turn the scene — say how
function onTouchStart (e) {
  if (!locked.value || e.touches.length !== 1) { touch = null; return }
  touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, done: false }
}
function onTouchMove (e) {
  if (!touch || touch.done) return
  const dx = e.touches[0].clientX - touch.x
  const dy = e.touches[0].clientY - touch.y
  if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    touch.done = true
    showHint(t('view.lockedHint'), 2200)
  }
}

function bind (el) {
  if (!el) return
  if (coarse) {
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })
    io = new IntersectionObserver(([en]) => { if (!en.isIntersecting && !locked.value) locked.value = true }, { threshold: 0 })
    io.observe(el)
  } else {
    el.addEventListener('wheel', onWheel, { capture: true, passive: true })
  }
}
function unbind (el) {
  if (!el) return
  el.removeEventListener('touchstart', onTouchStart)
  el.removeEventListener('touchmove', onTouchMove)
  el.removeEventListener('wheel', onWheel, { capture: true })
  io?.disconnect()
}

watch(() => props.scene, (s) => { enabled.value = !!s?.controls; apply() })
watch(locked, apply)
onMounted(() => bind(props.target))
watch(() => props.target, (el, old) => { unbind(old); bind(el) })
onBeforeUnmount(() => { unbind(props.target); clearTimeout(hintTimer) })
</script>

<style scoped lang="scss">
.view-lock { position: absolute; inset: 0; pointer-events: none; z-index: 3; border-radius: inherit; transition: box-shadow 0.25s; }
.view-lock.unlocked { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--seal) 70%, transparent); }
.vl-btn {
  pointer-events: auto; position: absolute; right: 10px; bottom: 10px;
  display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 13px 0 11px;
  border-radius: 999px; border: 1px solid var(--line); background: color-mix(in srgb, var(--card) 82%, transparent);
  color: var(--ink); font: 600 13px/1 var(--body-font); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  box-shadow: 0 6px 16px -8px rgba(60, 30, 50, 0.35); cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: background 0.2s, color 0.2s, transform 0.12s;
  &:active { transform: scale(0.96); }
}
.unlocked .vl-btn { background: var(--seal); color: #fff; border-color: transparent; }
.vl-hint {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); max-width: 80%;
  padding: 9px 14px; border-radius: 12px; text-align: center; font-size: 13px; line-height: 1.35;
  background: rgba(30, 26, 40, 0.72); color: #fff; backdrop-filter: blur(4px);
}
.vl-fade-enter-active, .vl-fade-leave-active { transition: opacity 0.25s; }
.vl-fade-enter-from, .vl-fade-leave-to { opacity: 0; }
</style>
