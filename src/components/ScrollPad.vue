<template>
  <!-- On phones and small screens a 3D canvas captures touch drags (to turn the scene),
       so these buttons give a way to scroll the page past it. -->
  <Teleport to="body">
    <div class="scroll-pad">
      <button type="button" :aria-label="t('common.scrollUp')" @click="scroll(-1)"><q-icon name="keyboard_arrow_up" size="22px" /></button>
      <button type="button" :aria-label="t('common.scrollDown')" @click="scroll(1)"><q-icon name="keyboard_arrow_down" size="22px" /></button>
    </div>
  </Teleport>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
function scroll (dir) {
  window.scrollBy({ top: dir * Math.round(window.innerHeight * 0.7), behavior: 'smooth' })
}
</script>

<style scoped lang="scss">
.scroll-pad {
  display: none;
  position: fixed; right: 5px; top: 42%; transform: translateY(-50%); z-index: 2500;
  flex-direction: column; gap: 7px;
  button {
    width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.45);
    background: rgba(60, 50, 70, 0.26); color: #fff; backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer;
    -webkit-tap-highlight-color: transparent; transition: background 0.2s;
    &:active { background: rgba(60, 50, 70, 0.55); }
  }
}
@media (max-width: 1023px) { .scroll-pad { display: flex; } }
</style>
