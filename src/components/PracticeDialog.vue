<template>
  <q-dialog :model-value="modelValue" :maximized="$q.screen.lt.sm" transition-show="jump-up" transition-hide="jump-down" @update:model-value="close">
    <q-card class="practice-card">
      <div class="practice-head row items-center no-wrap" :style="{ background: color }">
        <span class="brush ph-glyph">{{ hanzi }}</span>
        <div class="col q-ml-md">
          <div class="text-caption">{{ styleLabel }}</div>
          <div class="head ph-title">{{ techName }}</div>
        </div>
        <q-btn flat round icon="close" :aria-label="t('common.close')" @click="close(false)" />
      </div>

      <q-card-section class="text-center q-pt-lg">
        <template v-if="tech.type === 'hold'">
          <q-circular-progress :value="Math.min(100, (elapsed / tech.target) * 100)" size="210px" :thickness="0.1" color="primary" track-color="grey-3" class="ring">
            <div class="column items-center">
              <div class="big-num">{{ fmt(elapsed) }}</div>
              <div class="ink-soft">{{ t('dojo.target') }} {{ fmt(tech.target) }}</div>
            </div>
          </q-circular-progress>
          <div class="row justify-center q-gutter-sm q-mt-lg">
            <q-btn unelevated color="primary" class="pill-btn q-px-lg" size="lg" :icon="running ? 'pause' : 'play_arrow'" :label="running ? t('dojo.pause') : t('dojo.start')" @click="toggle" />
            <q-btn flat class="pill-btn" icon="restart_alt" :label="t('dojo.reset')" @click="reset" />
          </div>
        </template>
        <template v-else>
          <button class="tap-btn" :style="{ '--c': color }" @click="tap">
            <span class="big-num">{{ count }}</span>
            <span class="ink-soft">/ {{ tech.target }} {{ t('dojo.reps') }}</span>
          </button>
          <div class="ink-soft q-mt-md">{{ t('dojo.tap') }}</div>
          <q-btn flat class="pill-btn q-mt-sm" icon="restart_alt" :label="t('dojo.reset')" @click="reset" />
        </template>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <div class="row justify-around ink-soft text-center stats">
          <div><div class="head">{{ rec.count }}</div><div class="text-caption">{{ t('dojo.sessions') }}</div></div>
          <div><div class="head">{{ tech.type === 'hold' ? fmt(rec.best) : rec.best }}</div><div class="text-caption">{{ t('dojo.best') }}</div></div>
        </div>
      </q-card-section>

      <q-card-actions class="q-pa-md">
        <q-btn unelevated color="secondary" text-color="dark" class="pill-btn full-width" size="lg" icon="history_edu" :label="t('dojo.finish')" @click="finish" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useTrainingStore } from 'stores/training'

const props = defineProps({
  modelValue: Boolean,
  styleId: { type: String, required: true },
  styleLabel: String,
  hanzi: String,
  color: String,
  tech: { type: Object, required: true },
  techName: String
})
const emit = defineEmits(['update:modelValue'])
const $q = useQuasar()
const { t } = useI18n()
const training = useTrainingStore()

const elapsed = ref(0)
const count = ref(0)
const running = ref(false)
let timer = null
let last = 0

const rec = computed(() => training.techRecord(props.styleId, props.tech.id))
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function toggle () {
  running.value = !running.value
  if (running.value) {
    last = performance.now()
    timer = setInterval(() => {
      const now = performance.now()
      elapsed.value += (now - last) / 1000
      last = now
      if (Math.floor(elapsed.value) === props.tech.target && navigator.vibrate) navigator.vibrate(200)
    }, 200)
  } else clearInterval(timer)
}
function tap () { count.value++; if (navigator.vibrate) navigator.vibrate(15) }
function reset () { clearInterval(timer); running.value = false; elapsed.value = 0; count.value = 0 }
function close (v) { reset(); emit('update:modelValue', !!v) }
function finish () {
  const value = props.tech.type === 'hold' ? Math.floor(elapsed.value) : count.value
  if (value < (props.tech.type === 'hold' ? 5 : 1)) {
    $q.notify({ message: t('dojo.tooShort'), color: 'warning', textColor: 'dark', icon: 'hourglass_empty' })
    return
  }
  training.record(props.styleId, props.tech.id, value, props.tech.type === 'hold' ? 's' : 'r')
  $q.notify({ message: t('dojo.recorded'), color: 'positive', icon: 'emoji_events' })
  close(false)
}
watch(() => props.modelValue, (v) => { if (!v) reset() })
onBeforeUnmount(() => clearInterval(timer))
</script>

<style lang="scss" scoped>
.practice-card { width: 440px; max-width: 100vw; border-radius: 26px; background: var(--paper); color: var(--ink); }
.practice-head { padding: 16px 18px; color: #3a3346; }
.ph-glyph { font-size: 42px; width: 58px; height: 58px; display: grid; place-items: center; background: rgba(255, 255, 255, 0.55); border-radius: 16px; }
.ph-title { font-size: 24px; }
.big-num { font-family: var(--head-font); font-size: 56px; font-weight: 700; line-height: 1; }
.tap-btn {
  width: 210px; height: 210px; border-radius: 50%; border: 0; cursor: pointer; display: inline-flex; flex-direction: column; align-items: center; justify-content: center;
  background: radial-gradient(circle at 35% 30%, #fff, var(--c)); color: #3a3346; box-shadow: 0 16px 30px -14px var(--c), inset 0 0 0 6px rgba(255, 255, 255, 0.6);
  transition: transform 0.08s; user-select: none; -webkit-tap-highlight-color: transparent;
  &:active { transform: scale(0.95); }
}
.stats .head { font-size: 26px; color: var(--ink); }
</style>
