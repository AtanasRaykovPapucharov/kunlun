<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSettingsStore } from 'stores/settings'
import { useGameStore } from 'stores/game'
import { useTrainingStore } from 'stores/training'

defineOptions({ name: 'App' })

const settings = useSettingsStore()
const game = useGameStore()
const training = useTrainingStore()
const router = useRouter()

onMounted(() => {
  settings.apply()
  if (game.started) game.backfillLore()
  // fade the splash out once the first page has rendered
  router.isReady().then(() => requestAnimationFrame(() => {
    const sp = document.getElementById('splash')
    if (!sp) return
    sp.classList.add('gone')
    setTimeout(() => sp.remove(), 600)
  }))
  // persist every store on change
  for (const s of [settings, game, training]) {
    s.$subscribe(() => s.persist(), { detached: true })
  }
})
</script>
