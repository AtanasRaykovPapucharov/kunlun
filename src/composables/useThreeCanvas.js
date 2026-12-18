import { onMounted, onBeforeUnmount, shallowRef } from 'vue'

// Mounts a three.js scene class on a canvas, keeps it sized, and pauses it while off-screen.
export function useThreeCanvas (canvasRef, wrapRef, factory) {
  const scene = shallowRef(null)
  const failed = shallowRef(false)
  let ro = null
  let io = null

  onMounted(() => {
    try {
      scene.value = factory(canvasRef.value)
    } catch (e) {
      console.warn('WebGL unavailable', e)
      failed.value = true
      return
    }
    const fit = () => {
      const r = wrapRef.value.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) scene.value.resize(r.width, r.height)
    }
    fit()
    ro = new ResizeObserver(fit)
    ro.observe(wrapRef.value)
    io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) scene.value.start()
      else scene.value.stop()
    }, { threshold: 0.01 })
    io.observe(wrapRef.value)
  })

  onBeforeUnmount(() => {
    ro?.disconnect()
    io?.disconnect()
    scene.value?.dispose()
  })

  return { scene, failed }
}
