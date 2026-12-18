// Deterministic terrain shared by the 2D topographic map and the 3D mountain scene.
// Coordinates: x (west→east) and y (north→south) in [0, 1]. Heights in metres.

export const SUMMIT = { x: 0.64, y: 0.3 }
export const MIN_ALT = 980
export const MAX_ALT = 7167 // Kunlun Goddess peak (Liushi Shan), the crown of the Kunlun range
export const MAP_KM = 42 // map side in kilometres

// --- seeded value noise --------------------------------------------------
function hash (ix, iy, seed) {
  let h = ix * 374761393 + iy * 668265263 + seed * 2147483647
  h = (h ^ (h >>> 13)) * 1274126177
  h = h ^ (h >>> 16)
  return (h >>> 0) / 4294967295
}
const fade = t => t * t * (3 - 2 * t)
function vnoise (x, y, seed) {
  const ix = Math.floor(x); const iy = Math.floor(y)
  const fx = fade(x - ix); const fy = fade(y - iy)
  const a = hash(ix, iy, seed); const b = hash(ix + 1, iy, seed)
  const c = hash(ix, iy + 1, seed); const d = hash(ix + 1, iy + 1, seed)
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy
}
function fbm (x, y, oct = 5, seed = 7) {
  let s = 0; let amp = 0.5; let f = 1; let norm = 0
  for (let i = 0; i < oct; i++) {
    s += amp * vnoise(x * f, y * f, seed + i * 31)
    norm += amp; amp *= 0.5; f *= 2.03
  }
  return s / norm
}
function ridged (x, y, oct = 5, seed = 3) {
  let s = 0; let amp = 0.5; let f = 1; let norm = 0
  for (let i = 0; i < oct; i++) {
    const n = 1 - Math.abs(vnoise(x * f, y * f, seed + i * 17) * 2 - 1)
    s += amp * n * n
    norm += amp; amp *= 0.5; f *= 2.1
  }
  return s / norm
}

function segDist (px, py, ax, ay, bx, by) {
  const vx = bx - ax; const vy = by - ay
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)))
  const dx = px - (ax + vx * t); const dy = py - (ay + vy * t)
  return { d: Math.hypot(dx, dy), t }
}

// Ridges radiating from the summit (end points)
const RIDGES = [
  [0.12, 0.9], [0.05, 0.42], [0.95, 0.75], [0.98, 0.1], [0.4, 0.02], [0.55, 0.98]
]
// The river that the boatman rows up — winds along the south-west
export const RIVER = [
  [0.0, 0.97], [0.08, 0.93], [0.14, 0.95], [0.22, 0.9], [0.28, 0.93], [0.36, 0.97], [0.45, 1.0]
]
// Mountain lake of the White Crane
export const LAKE = { x: 0.385, y: 0.615, r: 0.03 }

// Smooth "massif" used for routing the pilgrim path
export function baseField (x, y) {
  const dx = x - SUMMIT.x; const dy = y - SUMMIT.y
  const d2 = dx * dx + dy * dy
  return 0.5 * Math.exp(-d2 / 0.14) + 0.5 * Math.exp(-d2 / 0.045)
}

function rawHeight (x, y) {
  let h = baseField(x, y)
  // ridges
  for (const [ex, ey] of RIDGES) {
    const { d, t } = segDist(x, y, SUMMIT.x, SUMMIT.y, ex, ey)
    h += 0.2 * Math.exp(-(d * d) / 0.0012) * (1 - t * 0.8)
  }
  // crags and valleys
  const m = baseField(x, y)
  h += 0.3 * (ridged(x * 6, y * 6) - 0.45) * (0.25 + m * 1.2)
  h += 0.06 * (ridged(x * 16, y * 16, 3, 11) - 0.45) * (0.2 + m)
  h += 0.12 * (fbm(x * 3, y * 3) - 0.5)
  // river valley carving
  let rd = 1
  for (let i = 0; i < RIVER.length - 1; i++) {
    rd = Math.min(rd, segDist(x, y, ...RIVER[i], ...RIVER[i + 1]).d)
  }
  h -= 0.12 * Math.exp(-(rd * rd) / 0.004)
  // lake basin
  const ld = Math.hypot(x - LAKE.x, y - LAKE.y)
  h -= 0.05 * Math.exp(-(ld * ld) / (LAKE.r * LAKE.r * 1.6))
  return h
}

// Normalisation computed once on a grid
let NORM = null
function computeNorm () {
  let min = Infinity; let max = -Infinity
  const N = 160
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      const v = rawHeight(i / N, j / N)
      if (v < min) min = v
      if (v > max) max = v
    }
  }
  // make sure the summit point is the maximum
  max = Math.max(max, rawHeight(SUMMIT.x, SUMMIT.y))
  NORM = { min, max }
}

export function heightAt (x, y) {
  if (!NORM) computeNorm()
  const v = (rawHeight(x, y) - NORM.min) / (NORM.max - NORM.min)
  return MIN_ALT + Math.max(0, Math.min(1, v)) * (MAX_ALT - MIN_ALT)
}

export function heightGrid (n) {
  const arr = new Float32Array((n + 1) * (n + 1))
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) arr[j * (n + 1) + i] = heightAt(i / n, j / n)
  }
  return arr
}

// --- pilgrim path: gradient ascent on the smooth massif with switchbacks -----
let PATH = null
export function pilgrimPath () {
  if (PATH) return PATH
  const pts = []
  let x = 0.2; let y = 0.9
  const eps = 0.002
  for (let k = 0; k < 2000; k++) {
    pts.push([x, y])
    const gx = (baseField(x + eps, y) - baseField(x - eps, y)) / (2 * eps)
    const gy = (baseField(x, y + eps) - baseField(x, y - eps)) / (2 * eps)
    const g = Math.hypot(gx, gy) || 1
    const dist = Math.hypot(x - SUMMIT.x, y - SUMMIT.y)
    if (dist < 0.006) break
    // switchbacks: wobble perpendicular to the gradient
    const wob = Math.sin(k * 0.09) * 0.55
    const nx = gx / g; const ny = gy / g
    const step = 0.0035
    x += (nx - ny * wob) * step
    y += (ny + nx * wob) * step
  }
  pts.push([SUMMIT.x, SUMMIT.y])
  // smooth
  const sm = pts.map((p, i) => {
    let sx = 0; let sy = 0; let c = 0
    for (let k = -4; k <= 4; k++) {
      const q = pts[Math.min(pts.length - 1, Math.max(0, i + k))]
      sx += q[0]; sy += q[1]; c++
    }
    return [sx / c, sy / c]
  })
  sm[sm.length - 1] = [SUMMIT.x, SUMMIT.y]
  PATH = sm.map(([px, py]) => ({ x: px, y: py, h: heightAt(px, py) }))
  return PATH
}

// Position a station at the first path point that reaches a given altitude
export function pointAtAltitude (alt) {
  const p = pilgrimPath()
  let runMax = 0
  for (let i = 0; i < p.length; i++) {
    runMax = Math.max(runMax, p[i].h)
    if (runMax >= alt) return { ...p[i], idx: i }
  }
  return { ...p[p.length - 1], idx: p.length - 1 }
}
