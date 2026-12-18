<template>
  <q-page class="home">
    <section class="hero-section page-wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="kicker row items-center no-wrap">
            <span class="seal kicker-seal">武</span>
            <span class="q-ml-sm">{{ t('app.subtitle') }}</span>
          </div>
          <h1 class="hero-title">{{ t('app.title') }}</h1>
          <div class="brush hero-hanzi">{{ t('app.hanzi') }}</div>
          <p class="hero-tag">{{ t('app.tagline') }}</p>

          <div class="row q-gutter-sm q-mt-md">
            <q-btn v-if="game.started" unelevated color="primary" size="lg" class="pill-btn" icon-right="arrow_forward" :label="t('home.continue')" to="/story" />
            <q-btn v-else unelevated color="primary" size="lg" class="pill-btn" icon-right="arrow_forward" :label="t('home.begin')" @click="begin" />
            <q-btn v-if="game.started" outline color="primary" size="lg" class="pill-btn" :label="t('home.newGame')" @click="begin" />
          </div>

          <div v-if="game.started" class="status silk-card q-mt-lg q-pa-md row items-center no-wrap">
            <span class="seal status-seal">{{ chapterGlyph }}</span>
            <div class="col q-ml-md">
              <div class="head status-title">{{ story.chapters[game.chapter] }}</div>
              <div class="row items-center q-gutter-x-md q-mt-xs ink-soft">
                <span><q-icon name="local_fire_department" color="primary" /> {{ t('stats.chi') }} {{ game.chi }}/{{ game.maxChi }}</span>
                <span><q-icon name="spa" color="secondary" /> {{ t('stats.wisdom') }} {{ game.wisdom }}</span>
                <span><q-icon name="sports_martial_arts" color="accent" /> {{ game.learned.length }}/8</span>
              </div>
              <q-linear-progress :value="game.progress / 100" color="primary" track-color="grey-3" size="6px" class="q-mt-sm" />
            </div>
          </div>
        </div>

        <div class="hero-stage">
          <div class="stage-sun" />
          <div class="stage-ring brush">昆 仑 · 武 道 · 心 法</div>
          <HeroCanvas :anim="anim" height="100%" />
          <div class="stage-caption">
            <div class="head">{{ t('home.hero') }}</div>
            <div class="ink-soft text-caption"><q-icon name="360" /> {{ t('home.drag') }}</div>
          </div>
        </div>
      </div>

      <div class="moves silk-card q-pa-sm q-mt-md">
        <div class="row no-wrap items-center moves-row">
          <span class="moves-label head q-px-sm">{{ t('home.moves') }}</span>
          <button v-for="m in moves" :key="m.anim" class="move-chip" :class="{ active: anim === m.anim }" @click="anim = m.anim">
            <span class="brush move-glyph">{{ m.glyph }}</span>{{ t('moves.' + m.key) }}
          </button>
        </div>
      </div>
    </section>

    <section class="page-wrap features">
      <div class="cloud-divider" />
      <div class="grid-auto">
        <router-link v-for="f in features" :key="f.key" :to="f.to" class="feature silk-card silk-card--tint q-pa-lg" :style="{ '--tint': f.color }">
          <span class="seal feature-seal" :style="{ background: f.color }">{{ f.glyph }}</span>
          <h3 class="q-mt-md">{{ t('home.' + f.key) }}</h3>
          <p class="ink-soft q-mt-sm q-mb-none">{{ t('home.' + f.key + 'd') }}</p>
        </router-link>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import HeroCanvas from 'components/HeroCanvas.vue'
import { useGameStore } from 'stores/game'
import { useContent } from 'src/composables/useContent'
import { CHAPTERS } from 'src/data/story/structure'

const { t } = useI18n()
const game = useGameStore()
const router = useRouter()
const { story } = useContent()

const anim = ref('salute')
const moves = [
  { key: 'salute', anim: 'salute', glyph: '礼' },
  { key: 'punch', anim: 'punch', glyph: '拳' },
  { key: 'kick', anim: 'kick', glyph: '腿' },
  { key: 'horse', anim: 'horse', glyph: '马' },
  { key: 'crane', anim: 'crane', glyph: '鹤' },
  { key: 'taiji', anim: 'taiji', glyph: '太' },
  { key: 'tiger', anim: 'tiger', glyph: '虎' },
  { key: 'drunken', anim: 'drunken', glyph: '醉' },
  { key: 'bagua', anim: 'bagua', glyph: '卦' },
  { key: 'kata', anim: 'kata', glyph: '套' }
]
const features = [
  { key: 'feat1', to: '/story', glyph: '书', color: '#f2a594' },
  { key: 'feat2', to: '/dojo', glyph: '拳', color: '#8fcdbd' },
  { key: 'feat3', to: '/map', glyph: '山', color: '#b6a6ea' }
]
const chapterGlyph = computed(() => CHAPTERS[game.chapter]?.glyph || '灯')

function begin () {
  game.newGame()
  router.push('/story')
}
</script>

<style lang="scss" scoped>
.hero-grid { display: grid; gap: 20px; grid-template-columns: 1fr; align-items: center; }
@media (min-width: 1024px) { .hero-grid { grid-template-columns: 1.05fr 1fr; gap: 36px; } }
.kicker { font-weight: 600; color: var(--ink-soft); }
.kicker-seal { width: 30px; height: 30px; font-size: 19px; }
.hero-title { font-size: clamp(42px, 7vw, 76px); margin-top: 14px; }
.hero-hanzi { font-size: clamp(30px, 4.5vw, 46px); color: var(--seal); margin-top: 4px; }
.hero-tag { font-size: 18px; line-height: 1.6; max-width: 520px; color: var(--ink-soft); margin-top: 14px; }
.status-seal { width: 52px; height: 52px; font-size: 30px; flex: none; }
.status-title { font-size: 22px; }

.hero-stage {
  position: relative; height: min(68vh, 600px); min-height: 420px; border-radius: 32px; overflow: hidden;
  background:
    radial-gradient(70% 55% at 50% 35%, rgba(255, 255, 255, 0.85), transparent 70%),
    linear-gradient(180deg, #fde3d8 0%, #f6e7f4 45%, #dff1ea 100%);
  box-shadow: var(--shadow);
  border: 1px solid var(--line);
}
.stage-sun { position: absolute; width: 46%; aspect-ratio: 1; border-radius: 50%; left: 27%; top: 8%; background: radial-gradient(circle, rgba(255, 168, 150, 0.55), rgba(255, 168, 150, 0) 70%); }
.stage-ring { position: absolute; top: 14px; left: 0; right: 0; text-align: center; font-size: 20px; color: var(--seal); opacity: 0.55; letter-spacing: 0.2em; }
.stage-caption { position: absolute; left: 16px; bottom: 14px; right: 16px; pointer-events: none; .head { font-size: 18px; } }

.moves-row { overflow-x: auto; gap: 6px; scrollbar-width: none; &::-webkit-scrollbar { display: none; } }
.moves-label { font-size: 18px; flex: none; }
.move-chip {
  flex: none; display: inline-flex; align-items: center; gap: 6px; border: 1.5px solid var(--line); background: var(--paper-2);
  color: var(--ink); border-radius: 999px; padding: 6px 14px 6px 8px; font: 600 14px var(--body-font); cursor: pointer; transition: all 0.2s;
  &:hover { border-color: var(--seal); }
  &.active { background: var(--seal); border-color: var(--seal); color: #fff8f0; .move-glyph { background: #fff8f0; color: var(--seal); } }
}
.move-glyph { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--seal); color: #fff8f0; font-size: 16px; }

.feature { text-decoration: none; color: var(--ink); display: block; transition: transform 0.2s; &:hover { transform: translateY(-4px); } h3 { font-size: 26px; } }
.feature-seal { width: 52px; height: 52px; font-size: 30px; }
</style>
