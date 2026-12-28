<template>
  <div ref="wrap" class="mountain-canvas">
    <canvas ref="canvas" />
    <div v-if="failed" class="absolute-full flex flex-center ink-soft">WebGL</div>
    <transition name="fade-load">
      <div v-if="!ready && !failed" class="absolute-full flex flex-center" style="pointer-events:none"><InkLoader glyph="山" /></div>
    </transition>
    <ViewLock :scene="ready ? scene : null" :target="wrap" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { MountainScene } from 'src/three/mountain'
import { useThreeCanvas } from 'src/composables/useThreeCanvas'
import { useSettingsStore } from 'stores/settings'
import InkLoader from 'components/InkLoader.vue'
import ViewLock from 'components/ViewLock.vue'

const props = defineProps({
  stations: { type: Array, required: true },
  labels: { type: Object, required: true },
  current: { type: String, default: null },
  focus: { type: String, default: null }
})
const emit = defineEmits(['select'])

const canvas = ref(null)
const wrap = ref(null)
const settings = useSettingsStore()

const { scene, failed, ready } = useThreeCanvas(canvas, wrap, (el) => new MountainScene(el, {
  stations: props.stations, labels: props.labels, current: props.current, dark: settings.dark,
  onSelect: (id) => emit('select', id)
}))

watch(() => settings.dark, (d) => scene.value?.setDark(d))
watch(() => props.focus, (id) => id && scene.value?.focus(id))
</script>

<style scoped>
.mountain-canvas { position: relative; width: 100%; height: 100%; touch-action: pan-y; border-radius: inherit; }
.fade-load-leave-active { transition: opacity 0.6s ease; }
.fade-load-leave-to { opacity: 0; }
.mountain-canvas canvas { display: block; width: 100%; height: 100%; }
</style>
