<template>
  <q-layout view="hHh lpR fFf">
    <div class="silk-bg" />
    <q-header class="app-header" :class="{ scrolled }">
      <q-toolbar class="q-px-md">
        <!-- обратно към Game Book Hub (на телефон – само логото) -->
        <gbh-hub-link class="hub-link q-mr-sm" style="--gbh-link-color: var(--seal); --gbh-link-text: var(--ink); --gbh-link-bg: var(--card); --gbh-link-border: var(--line)"></gbh-hub-link>
        <router-link to="/" class="brand row items-center no-wrap">
          <span class="seal brand-seal">昆</span>
          <span class="column q-ml-sm">
            <span class="head brand-title">{{ t('app.title') }}</span>
            <span class="brush brand-sub gt-xs">{{ t('app.hanzi') }}</span>
          </span>
        </router-link>
        <q-space />
        <nav v-if="$q.screen.gt.sm" class="row no-wrap desk-nav q-mr-md">
          <router-link v-for="n in nav" :key="n.to" :to="n.to" class="desk-link" :class="{ active: isActive(n) }">
            <q-icon :name="n.icon" size="18px" class="q-mr-xs" />{{ t(n.label) }}
          </router-link>
        </nav>
        <q-btn flat round dense class="q-mr-xs" :aria-label="t('lang.label')">
          <span class="lang-badge">{{ currentLang.short }}</span>
          <q-menu anchor="bottom right" self="top right" class="lang-menu">
            <q-list style="min-width: 160px">
              <q-item v-for="l in LOCALES" :key="l.value" v-close-popup clickable :active="l.value === settings.locale" active-class="text-primary" @click="settings.setLocale(l.value)">
                <q-item-section avatar><span class="lang-badge">{{ l.short }}</span></q-item-section>
                <q-item-section>{{ l.label }}</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
        <q-btn flat round dense :aria-label="t('theme.toggle')" @click="settings.toggleDark()">
          <transition name="fade-up" mode="out-in">
            <q-icon :key="settings.dark" :name="settings.dark ? 'dark_mode' : 'light_mode'" size="22px" />
          </transition>
          <q-tooltip>{{ settings.dark ? t('theme.dark') : t('theme.light') }}</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view v-slot="{ Component, route }">
        <transition name="fade-up" mode="out-in">
          <component :is="Component" :key="route.name" />
        </transition>
      </router-view>
    </q-page-container>

    <q-footer v-if="$q.screen.lt.md" class="bottom-nav">
      <q-tabs dense no-caps align="justify" indicator-color="transparent" active-color="primary">
        <q-route-tab v-for="n in nav" :key="n.to" :to="n.to" :exact="n.exact" :icon="n.icon" :label="t(n.label)" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSettingsStore, LOCALES } from 'stores/settings'

const { t } = useI18n()
const settings = useSettingsStore()
const route = useRoute()

const nav = [
  { to: '/', label: 'nav.home', icon: 'temple_buddhist', exact: true },
  { to: '/story', label: 'nav.story', icon: 'auto_stories' },
  { to: '/map', label: 'nav.map', icon: 'landscape' },
  { to: '/dojo', label: 'nav.dojo', icon: 'sports_martial_arts' },
  { to: '/progress', label: 'nav.progress', icon: 'insights' }
]
const isActive = (n) => n.exact ? route.path === n.to : route.path.startsWith(n.to)
const currentLang = computed(() => LOCALES.find(l => l.value === settings.locale) || LOCALES[0])

const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 8 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style lang="scss" scoped>
.app-header { transition: background 0.25s ease, box-shadow 0.25s ease; background: color-mix(in srgb, var(--paper) 84%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.app-header.scrolled { background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 1px 0 var(--line); }
.brand { text-decoration: none; color: var(--ink); }
.brand-seal { width: 38px; height: 38px; font-size: 24px; transform: rotate(-4deg); }
.brand-title { font-size: 21px; line-height: 1; }
.brand-sub { font-size: 14px; color: var(--seal); line-height: 1.1; }
/* с бутона към Game Book Hub в хедъра: на тесен телефон – само печатът на книгата */
@media (max-width: 440px) { .brand .column { display: none; } }
.desk-nav { gap: 4px; }
.desk-link {
  display: inline-flex; align-items: center; padding: 8px 14px; border-radius: 999px;
  color: var(--ink-soft); text-decoration: none; font-weight: 600; font-size: 15px;
  transition: background 0.2s, color 0.2s;
  &:hover { background: var(--paper-2); color: var(--ink); }
  &.active { background: var(--seal); color: #fff8f0; }
}
.lang-badge {
  display: inline-grid; place-items: center; min-width: 30px; height: 26px; padding: 0 6px;
  border-radius: 8px; border: 1.5px solid currentColor; font-size: 12px; font-weight: 700;
}
</style>
