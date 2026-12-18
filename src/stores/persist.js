export function load (key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) }
  } catch (e) {
    return fallback
  }
}

export function save (key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch (e) { /* storage full or blocked */ }
}
