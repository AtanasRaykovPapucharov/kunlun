<template>
  <div ref="wrap" class="hero-canvas" :style="{ height }">
    <canvas ref="canvas" class="fit" />
    <div v-if="failed" class="absolute-full flex flex-center column text-center q-pa-lg">
      <span class="seal" style="width:72px;height:72px;font-size:44px">云</span>
      <div class="q-mt-md ink-soft">WebGL</div>
    </div>
    <transition name="fade-load">
      <div v-if="!ready && !failed" class="hero-loading absolute-full flex flex-center">
        <InkLoader />
      </div>
    </transition>
    <ViewLock :scene="ready ? scene : null" :target="wrap" />
    <slot />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { HeroScene } from 'src/three/hero'
import { useThreeCanvas } from 'src/composables/useThreeCanvas'
import { useSettingsStore } from 'stores/settings'
import InkLoader from 'components/InkLoader.vue'
import ViewLock from 'components/ViewLock.vue'

const props = defineProps({
  anim: { type: String, default: 'idle' },
  height: { type: String, default: '420px' },
  interactive: { type: Boolean, default: true },
  petals: { type: Boolean, default: true }
})

const canvas = ref(null)
const wrap = ref(null)
const settings = useSettingsStore()

const { scene, failed, ready } = useThreeCanvas(canvas, wrap, (el) => new HeroScene(el, {
  anim: props.anim, interactive: props.interactive, petals: props.petals, dark: settings.dark
}))

watch(() => props.anim, (a) => scene.value?.play(a))
watch(() => settings.dark, (d) => scene.value?.setDark(d))

defineExpose({
  play: (a) => { scene.value?.stopSequence(); scene.value?.play(a) },
  playSequence: (list, onStep, onDone) => scene.value?.playSequence(list, onStep, onDone),
  stopSequence: () => scene.value?.stopSequence()
})
</script>

<style scoped>
.hero-canvas { position: relative; width: 100%; touch-action: pan-y; border-radius: inherit; }
.hero-canvas canvas { display: block; width: 100%; height: 100%; cursor: grab; }
.hero-canvas canvas:active { cursor: grabbing; }
.hero-loading { pointer-events: none; }
.fade-load-leave-active { transition: opacity 0.6s ease; }
.fade-load-leave-to { opacity: 0; }
</style>
