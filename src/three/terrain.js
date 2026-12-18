// Deterministic terrain shared by the 2D topographic map and the 3D mountain scene.
// Coordinates: x (west→east) and y (north→south); the Kunlun massif fills [0, 1]²,
// the wider map (EXT) also takes in the river valley down to the town of Baishui. Heights in metres.

export const SUMMIT = { x: 0.64, y: 0.3 }
export const MIN_ALT = 980
export const MAX_ALT = 7167 // Kunlun Goddess peak (Liushi Shan), the crown of the Kunlun range
export const MAP_KM = 42 // kilometres per map unit
// the full map: from the town in the south-west to the glaciers in the north-east
export const EXT = { x0: -0.62, y0: -0.06, span: 1.7 }
// the town of Baishui on the river, with its canals and city wall
export const TOWN = { x: -0.36, y: 1.36, r: 0.075 }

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
export function fbm (x, y, oct = 5, seed = 7) {
  let s = 0; let amp = 0.5; let f = 1; let norm = 0
  for (let i = 0; i < oct; i++) {
    s += amp * vnoise(x * f, y * f, seed + i * 31)
    norm += amp; amp *= 0.5; f *= 2.03
  }
  return s / norm
}
export function ridged (x, y, oct = 5, seed = 3) {
  let s = 0; let amp = 0.5; let f = 1; let norm = 0
  for (let i = 0; i < oct; i++) {
    const n = 1 - Math.abs(vnoise(x * f, y * f, seed + i * 17) * 2 - 1)
    s += amp * n * n
    norm += amp; amp *= 0.5; f *= 2.1
  }
  return s / norm
}

const smooth01 = (t) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c) }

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
  [0.52, 1.03], [0.45, 1.0], [0.36, 0.97], [0.28, 0.93], [0.22, 0.9], [0.14, 0.95], [0.08, 0.93], [0.0, 0.97],
  [-0.07, 1.05], [-0.12, 1.14], [-0.2, 1.22], [-0.27, 1.29], [-0.33, 1.35], [-0.39, 1.4], [-0.47, 1.47], [-0.56, 1.52], [-0.66, 1.58]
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
  // lowland: the plain toward the town sinks gently, with low rolling hills
  const far = Math.max(0, (Math.hypot(x - 0.45, y - 0.55) - 0.75))
  h -= far * 0.35
  h += 0.04 * (fbm(x * 9 + 3, y * 9 + 7, 4, 21) - 0.5) * Math.min(1, far * 4)
  // foothill ranges of the wider Kunlun around the valley (kept away from the river and the town)
  const tdist = Math.hypot(x - TOWN.x, y - TOWN.y)
  const hills = (ridged(x * 3.2 + 11, y * 3.2 + 5, 5, 31) - 0.35) * 0.32 * smooth01(far * 7 + 0.15) * smooth01((rd - 0.03) * 12) * smooth01((tdist - 0.12) * 6)
  h += Math.max(-0.02, hills)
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
  // below the massif's foot the valley keeps falling gently toward the town (down to ~380 m)
  const alt = MIN_ALT + Math.max(-0.1, Math.min(1, v)) * (MAX_ALT - MIN_ALT)
  // the town sits on a flat terrace by the river
  const td = Math.hypot(x - TOWN.x, y - TOWN.y)
  const k = Math.exp(-((td / (TOWN.r * 1.6)) ** 4))
  return alt * (1 - k) + 430 * k
}

// height grid over the full map (EXT), row-major, (n+1)²
export function heightGridExt (n) {
  const arr = new Float32Array((n + 1) * (n + 1))
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) arr[j * (n + 1) + i] = heightAt(EXT.x0 + (i / n) * EXT.span, EXT.y0 + (j / n) * EXT.span)
  }
  return arr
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

// ---------------------------------------------------------------------------
// The land beyond the map: never reachable, only seen. Distance (in map units)
// outside the playable square blends the real terrain into the far Kunlun
// ranges (north and west, snow-capped) and lower loess hills to the south,
// with the Baishui river valley running on towards the plains.
export const RIVER_OUT = [[-0.66, 1.58], [-0.98, 1.86], [-1.45, 2.22], [-2.2, 2.75], [-3.3, 3.4], [-5.2, 4.4]]

export function farHeight (x, y) {
  const cx = Math.max(EXT.x0, Math.min(EXT.x0 + EXT.span, x))
  const cy = Math.max(EXT.y0, Math.min(EXT.y0 + EXT.span, y))
  const d = Math.hypot(x - cx, y - cy)
  if (d === 0) return heightAt(x, y)
  const edge = heightAt(cx, cy)
  // valley of the river towards the plains
  let rd = 9
  for (let k = 0; k < RIVER_OUT.length - 1; k++) {
    const [ax, ay] = RIVER_OUT[k]; const [bx, by] = RIVER_OUT[k + 1]
    rd = Math.min(rd, segDist(x, y, ax, ay, bx, by).d)
  }
  const north = smooth01((0.9 - y) / 1.6) // small y is north, towards the high plateau
  const west = smooth01((-0.2 - x) / 1.8) * (1 - smooth01((y - 1.6) / 1.2))
  const hills = 450 + fbm(x * 2.6, y * 2.6, 5, 41) * 1200
  const range = Math.pow(ridged(x * 1.35 + 4, y * 1.35 - 2, 5, 77), 1.4) * (1500 + 3100 * Math.max(north, west * 0.8))
  const rise = smooth01(d / 1.1)
  let far = hills + range * rise
  far *= 0.25 + 0.75 * smooth01((rd - 0.03) / 0.5) // the valley floor stays low
  far = Math.max(far, 380)
  const w = smooth01(d / 0.22)
  return edge * (1 - w) + far * w
}
