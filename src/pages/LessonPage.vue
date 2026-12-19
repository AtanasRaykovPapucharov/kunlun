<template>
  <q-page class="page-wrap lesson-page">
    <q-btn flat no-caps dense icon="arrow_back" :label="t('dojo.back')" to="/dojo" class="q-mb-sm" />
    <div v-if="lesson" class="row q-col-gutter-lg">
      <div class="col-12 col-md-5">
        <div class="stage silk-card overflow-hidden" :style="{ '--c': lesson.color }">
          <div class="stage-glyph brush">{{ lesson.hanzi }}</div>
          <HeroCanvas :anim="anim" height="100%" :petals="false" />
          <div class="stage-chip chip-soft"><q-icon name="play_circle" color="primary" />{{ currentAnimLabel }}</div>
        </div>
        <div class="row q-gutter-xs q-mt-sm">
          <q-btn v-for="tq in lesson.techniques" :key="tq.id" dense no-caps unelevated size="sm" class="pill-btn q-px-sm" :color="anim === tq.anim ? 'primary' : undefined" :class="anim === tq.anim ? '' : 'bg-card'" :label="txt.techniques[tq.id].name" @click="anim = tq.anim" />
        </div>
      </div>

      <div class="col-12 col-md-7">
        <div class="row items-center no-wrap">
          <div class="hanzi-box" :style="{ background: lesson.color }"><span class="brush">{{ lesson.hanzi[0] }}</span></div>
          <div class="q-ml-md col">
            <div class="ink-soft">{{ lesson.pinyin }} · {{ lesson.hanzi }}</div>
            <h1 class="l-title">{{ txt.name }}</h1>
          </div>
          <q-circular-progress :value="training.styleMastery(lesson.id)" size="64px" :thickness="0.14" color="primary" track-color="grey-3" show-value>
            <span class="mv">{{ training.styleMastery(lesson.id) }}%</span>
          </q-circular-progress>
        </div>
        <p class="tagline q-mt-md">{{ txt.tagline }}</p>

        <div v-if="locked" class="silk-card q-pa-lg text-center locked-box">
          <q-icon name="lock" size="40px" color="primary" />
          <p class="q-mt-sm">{{ t('dojo.locked', { place: t('stations.' + lesson.station) }) }}</p>
          <q-toggle v-model="settings.freeMode" :label="t('dojo.freeMode')" color="primary" />
        </div>

        <template v-else>
          <div class="silk-card q-pa-lg">
            <h3 class="sec">{{ t('dojo.origin') }}</h3>
            <p class="q-mt-sm q-mb-none">{{ txt.origin }}</p>
            <h3 class="sec q-mt-lg">{{ t('dojo.principles') }}</h3>
            <ul class="principles">
              <li v-for="(p, i) in txt.principles" :key="i"><span class="brush pn">{{ '一二三四'[i] }}</span>{{ p }}</li>
            </ul>
          </div>

          <h3 class="sec q-mt-lg q-mb-sm">{{ t('dojo.techniques') }}</h3>
          <div v-for="(tq, i) in lesson.techniques" :key="tq.id" class="tech silk-card q-pa-md q-mb-md">
            <div class="row items-center no-wrap">
              <span class="tech-num" :style="{ background: lesson.color }">{{ i + 1 }}</span>
              <div class="col q-ml-md">
                <div class="head tech-name">{{ txt.techniques[tq.id].name }}</div>
                <div class="ink-soft text-caption">
                  {{ t('dojo.target') }}: {{ tq.type === 'hold' ? fmt(tq.target) : tq.target + ' ' + t('dojo.reps') }}
                  · {{ t('dojo.sessions') }}: {{ training.techRecord(lesson.id, tq.id).count }}/7
                </div>
              </div>
              <q-btn round flat icon="visibility" color="primary" :aria-label="t('dojo.watch')" @click="watchTech(tq)"><q-tooltip>{{ t('dojo.watch') }}</q-tooltip></q-btn>
            </div>
            <ol class="steps q-mt-sm">
              <li v-for="(s, k) in txt.techniques[tq.id].steps" :key="k">{{ s }}</li>
            </ol>
            <div class="tip"><q-icon name="lightbulb" color="warning" /> <b>{{ t('dojo.tip') }}:</b> {{ txt.techniques[tq.id].tip }}</div>
            <q-linear-progress :value="Math.min(1, training.techRecord(lesson.id, tq.id).count / 7)" color="secondary" track-color="grey-3" size="6px" class="q-mt-md" />
            <q-btn unelevated color="primary" class="pill-btn q-mt-md" icon="timer" :label="t('dojo.practice')" @click="openPractice(tq)" />
          </div>

          <div class="quote silk-card silk-card--tint q-pa-lg" :style="{ '--tint': lesson.color }">
            <div class="brush q-mark">“</div>
            <p class="q-text">{{ txt.quote }}</p>
            <div class="ink-soft text-right">— {{ txt.quoteSource }}</div>
          </div>
          <div class="safety q-mt-md row no-wrap items-start">
            <q-icon name="health_and_safety" size="22px" color="secondary" class="q-mr-sm" />
            <div><b>{{ t('dojo.safety') }}:</b> {{ txt.safety }}</div>
          </div>
        </template>
      </div>
    </div>

    <PracticeDialog v-if="practiceTech" v-model="practiceOpen" :style-id="lesson.id" :style-label="txt.name" :hanzi="lesson.hanzi[0]" :color="lesson.color" :tech="practiceTech" :tech-name="txt.techniques[practiceTech.id].name" />
    <ScrollPad />
  </q-page>
</template>

<script setup>
import ScrollPad from 'components/ScrollPad.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroCanvas from 'components/HeroCanvas.vue'
import PracticeDialog from 'components/PracticeDialog.vue'
import { lessonById } from 'src/data/lessons/structure'
import { useGameStore } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { useTrainingStore } from 'stores/training'
import { useContent } from 'src/composables/useContent'

const props = defineProps({ id: { type: String, required: true } })
const { t } = useI18n()
const game = useGameStore()
const settings = useSettingsStore()
const training = useTrainingStore()
const { lessons } = useContent()

const lesson = computed(() => lessonById(props.id))
const txt = computed(() => lessons.value[props.id])
const locked = computed(() => !settings.freeMode && !game.learned.includes(props.id))
const anim = ref(lesson.value?.anim || 'idle')
watch(() => props.id, () => { anim.value = lesson.value?.anim || 'idle' })
const currentAnimLabel = computed(() => {
  const tq = lesson.value.techniques.find(x => x.anim === anim.value)
  return tq ? txt.value.techniques[tq.id].name : txt.value.name
})

const practiceOpen = ref(false)
const practiceTech = ref(null)
function openPractice (tq) { practiceTech.value = tq; anim.value = tq.anim; practiceOpen.value = true }
function watchTech (tq) { anim.value = tq.anim; window.scrollTo({ top: 0, behavior: 'smooth' }) }
const fmt = (s) => s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min` : `${s} ${t('dojo.seconds')}`
</script>

<style lang="scss" scoped>
.stage {
  position: relative; height: min(62vh, 520px); min-height: 360px;
  background: radial-gradient(70% 60% at 50% 35%, rgba(255, 255, 255, 0.85), transparent 70%), linear-gradient(180deg, color-mix(in srgb, var(--c) 55%, #fff) 0%, var(--paper-2) 100%);
}
@media (min-width: 1024px) { .stage { position: sticky; top: 80px; } }
.stage-glyph { position: absolute; top: 10px; left: 0; right: 0; text-align: center; font-size: 64px; opacity: 0.18; color: #3a3346; letter-spacing: 0.15em; pointer-events: none; }
.stage-chip { position: absolute; left: 12px; bottom: 12px; background: var(--card); }
.bg-card { background: var(--paper-2); color: var(--ink); border: 1px solid var(--line); }
.hanzi-box { width: 70px; height: 70px; border-radius: 20px; display: grid; place-items: center; font-size: 44px; color: #3a3346; flex: none; box-shadow: inset 0 0 0 3px rgba(255, 255, 255, 0.55); }
.l-title { font-size: clamp(30px, 5vw, 44px); }
.mv { font-size: 13px; font-weight: 700; }
.tagline { font-size: 18px; color: var(--ink-soft); line-height: 1.55; }
.sec { font-size: 24px; }
.principles { list-style: none; padding: 0; margin: 10px 0 0; li { display: flex; gap: 10px; margin-bottom: 8px; line-height: 1.55; } }
.pn { color: var(--seal); font-size: 20px; flex: none; width: 22px; }
.tech-num { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; font-weight: 700; color: #3a3346; flex: none; }
.tech-name { font-size: 22px; }
.steps { padding-left: 22px; margin: 10px 0; li { margin-bottom: 6px; line-height: 1.55; } }
.tip { background: var(--paper-2); border-radius: 14px; padding: 10px 12px; font-size: 15px; border: 1px dashed var(--line); }
.quote { margin-top: 8px; }
.q-mark { font-size: 60px; line-height: 0.6; color: var(--seal); }
.q-text { font-family: var(--head-font); font-size: 24px; font-style: italic; line-height: 1.4; margin: 6px 0 10px; }
html:lang(zh) .q-text { font-style: normal; }
.safety { font-size: 14px; color: var(--ink-soft); }
.locked-box p { font-size: 17px; }
</style>
