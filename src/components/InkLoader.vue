<template>
  <div class="ink-loader" role="status" :aria-label="t('common.loading')">
    <svg viewBox="0 0 120 120" class="ring">
      <circle cx="60" cy="60" r="50" class="track" />
      <path d="M60 10 A50 50 0 0 1 110 60" class="brush-arc" />
    </svg>
    <span class="seal-glyph brush">{{ glyph }}</span>
    <span class="label">{{ t('common.loading') }}</span>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
defineProps({ glyph: { type: String, default: '武' } })
const { t } = useI18n()
</script>

<style scoped>
.ink-loader { position: relative; width: 120px; height: 150px; display: flex; flex-direction: column; align-items: center; }
.ring { width: 120px; height: 120px; animation: spin 1.5s linear infinite; }
.track { fill: none; stroke: color-mix(in srgb, var(--seal) 22%, transparent); stroke-width: 3; }
.brush-arc { fill: none; stroke: var(--seal); stroke-width: 5; stroke-linecap: round; }
.seal-glyph { position: absolute; top: 30px; left: 30px; width: 60px; height: 60px; display: grid; place-items: center; border-radius: 14px;
  background: var(--seal); color: #fff6ee; font-size: 36px; animation: breath 1.5s ease-in-out infinite; box-shadow: 0 10px 24px -10px rgba(160, 50, 40, .6); }
.label { margin-top: 8px; font-size: 12px; letter-spacing: .25em; text-transform: uppercase; color: var(--ink-soft); }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes breath { 50% { transform: scale(.93); } }
@media (prefers-reduced-motion: reduce) { .ring, .seal-glyph { animation: none; } }
</style>
