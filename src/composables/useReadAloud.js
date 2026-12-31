import { ref, computed, onBeforeUnmount } from 'vue'

// Reads the story aloud with the browser's own speech synthesis (no network, no cost).
// The button appears only when the device has a voice for the current language.
// Paragraphs are split into sentences because some engines stop after ~15 s of speech.
const LANG = { bg: 'bg', en: 'en', es: 'es', zh: 'zh' }

export function useReadAloud (localeRef) {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
  const voices = ref(synth ? synth.getVoices() : [])
  const reading = ref(false)
  const current = ref(-1) // index of the paragraph being read
  let token = 0

  if (synth) {
    const update = () => { voices.value = synth.getVoices() }
    synth.addEventListener?.('voiceschanged', update)
    onBeforeUnmount(() => synth.removeEventListener?.('voiceschanged', update))
  }

  const voice = computed(() => {
    const code = LANG[localeRef.value] || 'en'
    const list = voices.value.filter(v => v.lang?.toLowerCase().replace('_', '-').startsWith(code))
    return list.find(v => v.localService && /natural|neural|google|premium|enhanced/i.test(v.name)) ||
      list.find(v => /natural|neural|google|premium|enhanced/i.test(v.name)) || list.find(v => v.localService) || list[0] || null
  })
  const available = computed(() => !!synth && !!voice.value)

  function stop () {
    token++
    reading.value = false
    current.value = -1
    synth?.cancel()
  }

  function chunks (text) {
    const parts = text.match(/[^.!?。！？…]+[.!?。！？…]+["»“”」』)]*\s*|[^.!?。！？…]+$/g) || [text]
    const out = []
    for (const p of parts) {
      const last = out[out.length - 1]
      if (last && last.length + p.length < 220) out[out.length - 1] = last + p
      else out.push(p)
    }
    return out.map(s => s.trim()).filter(Boolean)
  }

  function read (paragraphs) {
    if (!available.value) return
    stop()
    const my = ++token
    reading.value = true
    const queue = []
    paragraphs.forEach((p, i) => chunks(p).forEach(c => queue.push([i, c])))
    const next = (k) => {
      if (my !== token) return
      if (k >= queue.length) { stop(); return }
      const [i, text] = queue[k]
      const u = new SpeechSynthesisUtterance(text)
      u.voice = voice.value
      u.lang = voice.value.lang
      u.rate = localeRef.value === 'zh' ? 0.9 : 0.95
      u.onstart = () => { if (my === token) current.value = i }
      u.onend = () => next(k + 1)
      u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') next(k + 1) }
      synth.speak(u)
    }
    next(0)
  }

  onBeforeUnmount(stop)
  return { available, reading, current, read, stop }
}
