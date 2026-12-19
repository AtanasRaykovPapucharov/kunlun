import { onMounted, onBeforeUnmount, shallowRef } from 'vue'

const idle = () => new Promise(resolve => {
  // let the page paint first, then build the scene when the browser is idle
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(() => resolve(), { timeout: 400 })
    else setTimeout(resolve, 30)
  }))
})

// Mounts a three.js scene class on a canvas, keeps it sized, and pauses it while off-screen.
// The scene is created after the first paint and its shaders are compiled asynchronously
// (KHR_parallel_shader_compile where available), so the page never freezes while it loads.
export function useThreeCanvas (canvasRef, wrapRef, factory) {
  const scene = shallowRef(null)
  const failed = shallowRef(false)
  const ready = shallowRef(false)
  let ro = null
  let io = null
  let alive = true

  onMounted(async () => {
    await idle()
    if (!alive) return
    try {
      scene.value = factory(canvasRef.value)
    } catch (e) {
      console.warn('WebGL unavailable', e)
      failed.value = true
      return
    }
    const s = scene.value
    const fit = () => {
      const r = wrapRef.value?.getBoundingClientRect()
      if (r && r.width > 0 && r.height > 0) s.resize(r.width, r.height)
    }
    fit()
    try {
      if (s.renderer && s.scene && s.camera) {
        // parallel compilation where the GPU driver supports it, otherwise a single compile now
        if (s.renderer.extensions.has('KHR_parallel_shader_compile')) await s.renderer.compileAsync(s.scene, s.camera)
        else s.renderer.compile(s.scene, s.camera)
      }
    } catch (e) { /* fall back to compiling on the first frame */ }
    if (!alive) { s.dispose(); return }
    ro = new ResizeObserver(fit)
    ro.observe(wrapRef.value)
    io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) s.start()
      else s.stop()
    }, { threshold: 0.01 })
    io.observe(wrapRef.value)
    requestAnimationFrame(() => requestAnimationFrame(() => { ready.value = true }))
  })

  onBeforeUnmount(() => {
    alive = false
    ro?.disconnect()
    io?.disconnect()
    scene.value?.dispose()
  })

  return { scene, failed, ready }
}
