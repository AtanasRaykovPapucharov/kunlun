<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useSettingsStore } from 'stores/settings'
import { useGameStore } from 'stores/game'
import { useTrainingStore } from 'stores/training'

defineOptions({ name: 'App' })

const settings = useSettingsStore()
const game = useGameStore()
const training = useTrainingStore()

onMounted(() => {
  settings.apply()
  // persist every store on change
  for (const s of [settings, game, training]) {
    s.$subscribe(() => s.persist(), { detached: true })
  }
})
</script>
