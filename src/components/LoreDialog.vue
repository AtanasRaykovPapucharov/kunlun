<template>
  <q-dialog :model-value="!!id" @update:model-value="v => { if (!v) emit('close') }">
    <div v-if="entry" class="lore-card silk-card">
      <div class="lore-head">
        <div class="lore-hanzi" :class="meta.plain ? 'kai' : 'brush'" :style="{ fontSize: [0, 48, 46, 38, 31][meta.hanzi.length] + 'px' }">{{ meta.hanzi }}</div>
        <div>
          <div class="ink-soft lore-pinyin">{{ meta.pinyin }}</div>
          <div class="head lore-name">{{ entry.name }}</div>
        </div>
      </div>
      <p class="lore-text">{{ entry.text }}</p>
      <div class="row justify-between items-center">
        <span class="seal lore-seal" :class="{ plain: meta.plain }">{{ meta.hanzi[0] }}</span>
        <q-btn flat no-caps color="primary" icon="close" :label="t('common.close')" v-close-popup />
      </div>
    </div>
  </q-dialog>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { LORE, LORE_TEXT } from 'src/data/lore'

const props = defineProps({ id: { type: String, default: '' } })
const emit = defineEmits(['close'])
const { t, locale } = useI18n()
const meta = computed(() => LORE.find(e => e.id === props.id) || { hanzi: '', pinyin: '' })
const entry = computed(() => (LORE_TEXT[locale.value] || LORE_TEXT.en).entries[props.id])
</script>

<style scoped>
.lore-card { width: min(460px, 92vw); padding: 22px 22px 14px; background: var(--paper) !important; }
.lore-head { display: flex; gap: 16px; align-items: center; margin-bottom: 12px; }
.lore-hanzi { line-height: 1.05; color: var(--seal); min-width: 60px; text-align: center; white-space: nowrap; flex: none; }
.lore-pinyin { font-style: italic; font-size: 14px; }
.lore-name { font-size: 20px; line-height: 1.25; }
.lore-text { line-height: 1.7; font-size: 15.5px; margin: 0 0 12px; }
.lore-seal { width: 30px; height: 30px; font-size: 16px; opacity: 0.85; }
.lore-seal.plain { font-family: 'STKaiti', 'KaiTi', 'Noto Serif SC', serif; }
</style>
