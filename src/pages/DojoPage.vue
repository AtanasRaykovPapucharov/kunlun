<template>
  <q-page class="page-wrap">
    <div class="page-title">
      <h1>{{ t('dojo.title') }}</h1>
      <span class="brush">武馆</span>
    </div>
    <p class="ink-soft q-mt-none intro">{{ t('dojo.intro') }}</p>

    <div class="row items-center justify-between q-mb-md q-col-gutter-sm">
      <div class="col-12 col-sm-auto">
        <q-toggle v-model="settings.freeMode" color="primary" :label="t('dojo.freeMode')" />
      </div>
      <div class="col-12 col-sm-auto row items-center q-gutter-sm">
        <span class="chip-soft"><q-icon name="sports_martial_arts" color="accent" />{{ t('progress.styles') }}: {{ game.learned.length }}/{{ LESSONS.length }}</span>
        <span class="chip-soft"><q-icon name="emoji_events" color="warning" />{{ t('progress.overall') }}: {{ training.overallMastery }}%</span>
      </div>
    </div>

    <div class="grid-auto">
      <router-link v-for="(l, i) in LESSONS" :key="l.id" :to="'/dojo/' + l.id" class="style-card silk-card silk-card--tint" :class="{ locked: isLocked(l) }" :style="{ '--tint': l.color }">
        <div class="row items-start no-wrap">
          <div class="hanzi-box" :style="{ background: l.color }">
            <span class="brush">{{ l.hanzi[0] }}</span>
          </div>
          <div class="col q-ml-md">
            <div class="ink-soft num">{{ String(i + 1).padStart(2, '0') }} · {{ l.pinyin }}</div>
            <div class="head name">{{ lessons[l.id].name }}</div>
            <div class="brush hz">{{ l.hanzi }}</div>
          </div>
          <q-circular-progress :value="training.styleMastery(l.id)" size="54px" :thickness="0.16" color="primary" track-color="grey-3" show-value class="mastery">
            <span class="mv">{{ training.styleMastery(l.id) }}%</span>
          </q-circular-progress>
        </div>
        <p class="tagline ink-soft q-mt-md q-mb-none">{{ lessons[l.id].tagline }}</p>
        <div v-if="isLocked(l)" class="lock-overlay">
          <q-icon name="lock" size="26px" />
          <div>{{ t('dojo.locked', { place: t('stations.' + l.station) }) }}</div>
        </div>
      </router-link>
    </div>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { LESSONS } from 'src/data/lessons/structure'
import { useGameStore } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { useTrainingStore } from 'stores/training'
import { useContent } from 'src/composables/useContent'

const { t } = useI18n()
const game = useGameStore()
const settings = useSettingsStore()
const training = useTrainingStore()
const { lessons } = useContent()
const isLocked = (l) => !settings.freeMode && !game.learned.includes(l.id)
</script>

<style lang="scss" scoped>
.intro { max-width: 720px; }
.style-card { display: block; padding: 20px; color: var(--ink); text-decoration: none; transition: transform 0.2s; position: relative; min-height: 190px; &:hover { transform: translateY(-4px); } }
.hanzi-box { width: 62px; height: 62px; border-radius: 18px; display: grid; place-items: center; font-size: 38px; color: #3a3346; flex: none; box-shadow: inset 0 0 0 3px rgba(255, 255, 255, 0.55); }
.num { font-size: 13px; letter-spacing: 0.06em; }
.name { font-size: 24px; margin-top: 2px; }
.hz { font-size: 18px; color: var(--seal); }
.mastery { flex: none; }
.mv { font-size: 12px; font-weight: 700; }
.tagline { font-size: 15px; line-height: 1.5; }
.lock-overlay {
  position: absolute; inset: 0; border-radius: inherit; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; padding: 20px;
  background: color-mix(in srgb, var(--paper) 72%, transparent); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); color: var(--ink-soft); font-weight: 600;
}
</style>
