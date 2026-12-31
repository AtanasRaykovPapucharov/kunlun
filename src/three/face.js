// Semi-realistic head for the hero: a sculpted head mesh (eye sockets, brow ridge, nose,
// lips, cheekbones, jaw, chin), a painted skin map (brows, lips, warmth, subtle pores),
// real eyeballs with irises that follow the camera, eyelids that blink and express,
// and a hair shell with a soft, irregular hairline.
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const HEAD_R = 0.118
export const HEAD_C = new THREE.Vector3(0, 0.105, 0)
export const EYE = { x: 0.35, y: -0.08, z: 0.765, r: 0.122 } // in units of HEAD_R

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const G = (x, y, x0, y0, sx, sy) => Math.exp(-(((x - x0) / sx) ** 2) - (((y - y0) / sy) ** 2))
const G2 = (x, y, x0, y0, sx, sy) => G(x, y, x0, y0, sx, sy) + G(x, y, -x0, y0, sx, sy)

// Target facial profile along the midline: [y, z] in units of HEAD_R (nose excluded)
const PROFILE = [
  [0.65, 0.84], [0.45, 0.92], [0.28, 0.95], [0.14, 0.975], [0.04, 0.94], [-0.06, 0.925],
  [-0.3, 0.925], [-0.5, 0.91], [-0.62, 0.88], [-0.8, 0.875], [-0.95, 0.855],
  [-1.03, 0.86], [-1.1, 0.78], [-1.17, 0.52], [-1.25, 0.2]
]
// Nose added on top of the profile: [y, extra z, half-width]
const NOSE = [[0.02, 0, 0.06], [-0.15, 0.035, 0.06], [-0.32, 0.085, 0.065], [-0.45, 0.13, 0.08], [-0.5, 0.14, 0.09], [-0.55, 0.08, 0.1], [-0.6, 0, 0.1]]
// Catmull-Rom interpolation through the table rows (rows sorted by descending y)
function lerpTable (tab, y, col = 1) {
  if (y >= tab[0][0]) return tab[0][col]
  const n = tab.length
  if (y <= tab[n - 1][0]) return tab[n - 1][col]
  let i = 0
  while (i < n - 2 && y < tab[i + 1][0]) i++
  const p0 = tab[Math.max(0, i - 1)][col]; const p1 = tab[i][col]; const p2 = tab[i + 1][col]; const p3 = tab[Math.min(n - 1, i + 2)][col]
  const t = (tab[i][0] - y) / (tab[i][0] - tab[i + 1][0])
  const t2 = t * t; const t3 = t2 * t
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
}

function baseShape (nx, ny, nz) {
  const t = Math.max(0, Math.min(1, (0.1 - ny) / 1.1)) // 0 upper face → 1 chin
  const jaw = 0.12 * Math.exp(-((ny + 0.55) ** 2) / 0.05) * smooth(0.3, 0.8, Math.abs(nx))
  const x = nx * (1 - 0.2 * Math.pow(t, 1.5) + jaw) * 0.88
  const y = ny - 0.17 * t * t
  let z = nz * (1 - 0.08 * t)
  if (nz < -0.1 && ny > -0.45) z *= 1.08 // fuller occiput
  return [x, y, z]
}

// unit-sphere direction → sculpted head (in units of HEAD_R, relative to HEAD_C)
function sculpt (nx, ny, nz) {
  const [x, y, z0] = baseShape(nx, ny, nz)
  let z = z0
  if (nz > 0) {
    // pull the central facial strip onto the target profile, fading toward the cheeks
    const zc = baseShape(0, ny, Math.sqrt(Math.max(0, 1 - ny * ny)))[2]
    const wx = y > -0.55 ? 0.55 : 0.55 - (Math.min(0.55, -0.55 - y)) * 0.35
    const M = Math.exp(-((x / wx) ** 2)) * smooth(-1.3, -1.1, y) * smooth(0.9, 0.6, y)
    z += M * (lerpTable(PROFILE, y) - zc)
    const w = smooth(0.15, 0.55, nz)
    let d = 0
    d -= 0.08 * G2(x, y, EYE.x, EYE.y, 0.19, 0.12) // eye sockets
    d += 0.03 * G2(x, y, 0.3, 0.12, 0.24, 0.06) // brow ridge
    // nose
    const nw = lerpTable(NOSE, y, 2)
    d += lerpTable(NOSE, y, 1) * Math.exp(-((x / nw) ** 2))
    d += 0.035 * G2(x, y, 0.1, -0.53, 0.055, 0.045) // nostril wings
    d -= 0.02 * G2(x, y, 0.045, -0.585, 0.03, 0.018) // nostrils
    d -= 0.012 * G(x, y, 0, -0.65, 0.025, 0.04) // philtrum
    d -= 0.018 * G2(x, y, 0.17, -0.79, 0.035, 0.03) // mouth corners
    d += 0.03 * G(x, y, 0, -0.71, 0.15, 0.045) // upper lip
    d += 0.035 * G(x, y, 0, -0.835, 0.12, 0.04) // lower lip
    d -= 0.018 * G(x, y, 0, -0.787, 0.15, 0.011) // lip line
    d -= 0.022 * G(x, y, 0, -0.93, 0.1, 0.035) // under the lower lip
    d += 0.02 * G(x, y, 0, -1.02, 0.14, 0.07) // chin point
    d += 0.04 * G2(x, y, 0.5, -0.22, 0.16, 0.12) // cheekbones
    d -= 0.03 * G2(x, y, 0.74, 0.15, 0.1, 0.15) // temples
    z += d * w
  }
  return [x, y, z]
}

function weldNormals (geo) {
  const pos = geo.attributes.position
  const tmp = new THREE.BufferGeometry()
  tmp.setAttribute('position', pos.clone())
  tmp.setIndex(geo.index.clone())
  const welded = mergeVertices(tmp, 1e-6)
  welded.computeVertexNormals()
  const map = new Map()
  const wp = welded.attributes.position; const wn = welded.attributes.normal
  const key = (x, y, z) => `${x.toFixed(5)},${y.toFixed(5)},${z.toFixed(5)}`
  for (let i = 0; i < wp.count; i++) map.set(key(wp.getX(i), wp.getY(i), wp.getZ(i)), [wn.getX(i), wn.getY(i), wn.getZ(i)])
  const nor = geo.attributes.normal
  for (let i = 0; i < pos.count; i++) {
    const n = map.get(key(pos.getX(i), pos.getY(i), pos.getZ(i)))
    if (n) nor.setXYZ(i, n[0], n[1], n[2])
  }
  nor.needsUpdate = true
}

const HEADS = {}
// sculpting ~12k vertices is costly, so each resolution is built once and cloned
export function headGeometry (segW = 128, segH = 96) {
  const key = segW + 'x' + segH
  if (!HEADS[key]) HEADS[key] = buildHead(segW, segH)
  return HEADS[key].clone()
}

function buildHead (segW, segH) {
  const geo = new THREE.SphereGeometry(1, segW, segH)
  const pos = geo.attributes.position
  const dirs = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i); const ny = pos.getY(i); const nz = pos.getZ(i)
    dirs.set([nx, ny, nz], i * 3)
    const [x, y, z] = sculpt(nx, ny, nz)
    pos.setXYZ(i, HEAD_C.x + x * HEAD_R, HEAD_C.y + y * HEAD_R, HEAD_C.z + z * HEAD_R)
  }
  geo.setAttribute('dir', new THREE.BufferAttribute(dirs, 3))
  weldNormals(geo)
  // front planar UVs for the skin map: fx ∈ [-0.9, 0.9], fy ∈ [-1.4, 1.0]
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    const fx = (pos.getX(i) - HEAD_C.x) / HEAD_R
    const fy = (pos.getY(i) - HEAD_C.y) / HEAD_R
    if (dirs[i * 3 + 2] < 0.0) uv.setXY(i, 0.002, 0.002) // back of head → plain skin corner
    else uv.setXY(i, 0.5 + fx / 1.8, (fy + 1.4) / 2.4)
  }
  return geo
}

// copy pushed out along normals (amount may depend on the unit direction)
export function inflate (geo, amount, keepUV = true) {
  const g = geo.clone()
  const p = g.attributes.position; const n = g.attributes.normal; const d = g.attributes.dir
  for (let i = 0; i < p.count; i++) {
    const a = typeof amount === 'function' ? amount(d.getX(i), d.getY(i), d.getZ(i)) : amount
    p.setXYZ(i, p.getX(i) + n.getX(i) * a, p.getY(i) + n.getY(i) * a, p.getZ(i) + n.getZ(i) * a)
  }
  if (!keepUV) g.deleteAttribute('uv')
  return g
}

// ------------------------------------------------------------- skin map
const FS = 1024
const px = (fx, fy) => [FS / 2 + fx * (FS / 1.8), (FS / 2.4) * (1 - fy)]
export const SKIN = '#efc8aa'

function hash (i) { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s) }

let SKIN_TEX = null
export function skinTexture () {
  if (SKIN_TEX) return SKIN_TEX
  const c = document.createElement('canvas'); c.width = c.height = FS
  const ctx = c.getContext('2d')
  ctx.fillStyle = SKIN; ctx.fillRect(0, 0, FS, FS)
  const blob = (fx, fy, rx, ry, color, a) => {
    const [x, y] = px(fx, fy)
    const rr = rx * FS / 1.8
    const g = ctx.createRadialGradient(x, y, 0, x, y, rr)
    g.addColorStop(0, color.replace('A', a)); g.addColorStop(1, color.replace('A', 0))
    ctx.save(); ctx.translate(x, y); ctx.scale(1, (ry / rx) * (1.8 / 2.4) * (FS / 1.8) / (FS / 1.8)); ctx.translate(-x, -y)
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill(); ctx.restore()
  }
  // natural colour zones: warm cheeks/nose/ears, cooler eye area, darker under the jaw
  for (const s of [-1, 1]) blob(0.48 * s, -0.38, 0.22, 0.16, 'rgba(226,132,112,A)', 0.22)
  blob(0, -0.48, 0.1, 0.08, 'rgba(222,128,110,A)', 0.25)
  for (const s of [-1, 1]) blob(EYE.x * s, EYE.y - 0.05, 0.17, 0.12, 'rgba(150,110,130,A)', 0.14)
  for (const s of [-1, 1]) blob(EYE.x * s, EYE.y + 0.12, 0.16, 0.06, 'rgba(160,110,100,A)', 0.12)
  blob(0, -1.18, 0.5, 0.18, 'rgba(170,110,95,A)', 0.2)
  blob(0, 0.62, 0.6, 0.14, 'rgba(150,105,95,A)', 0.16) // shade under the hairline
  // painted ambient occlusion: sides of the nose, under the nose, under the lower lip, cheek hollows
  for (const s of [-1, 1]) blob(0.09 * s, -0.33, 0.04, 0.16, 'rgba(150,92,80,A)', 0.14)
  blob(0, -0.6, 0.1, 0.03, 'rgba(140,80,70,A)', 0.3)
  blob(0, -0.91, 0.11, 0.035, 'rgba(150,90,80,A)', 0.25)
  for (const s of [-1, 1]) blob(0.6 * s, -0.62, 0.14, 0.2, 'rgba(160,105,90,A)', 0.14)
  for (const s of [-1, 1]) blob(0.13 * s, -0.06, 0.05, 0.08, 'rgba(150,100,100,A)', 0.12)
  blob(0, -0.44, 0.035, 0.12, 'rgba(255,240,230,A)', 0.25) // nose bridge highlight
  // lips
  const [lx, ly] = px(0, -0.785)
  const lw = 0.17 * FS / 1.8
  ctx.fillStyle = 'rgba(190, 104, 100, 0.55)'
  ctx.beginPath() // upper lip with cupid's bow
  ctx.moveTo(lx - lw, ly)
  ctx.bezierCurveTo(lx - lw * 0.6, ly - 14, lx - lw * 0.25, ly - 20, lx - 3, ly - 15)
  ctx.quadraticCurveTo(lx, ly - 12, lx + 3, ly - 15)
  ctx.bezierCurveTo(lx + lw * 0.25, ly - 20, lx + lw * 0.6, ly - 14, lx + lw, ly)
  ctx.quadraticCurveTo(lx, ly + 4, lx - lw, ly)
  ctx.fill()
  ctx.fillStyle = 'rgba(198, 112, 104, 0.5)'
  ctx.beginPath() // lower lip
  ctx.moveTo(lx - lw * 0.92, ly + 2)
  ctx.bezierCurveTo(lx - lw * 0.6, ly + 30, lx + lw * 0.6, ly + 30, lx + lw * 0.92, ly + 2)
  ctx.quadraticCurveTo(lx, ly + 6, lx - lw * 0.92, ly + 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(110, 50, 52, 0.75)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'
  ctx.beginPath(); ctx.moveTo(lx - lw * 0.95, ly + 1); ctx.quadraticCurveTo(lx, ly + 5, lx + lw * 0.95, ly + 1); ctx.stroke()
  ctx.fillStyle = 'rgba(255, 235, 225, 0.35)'
  ctx.beginPath(); ctx.ellipse(lx, ly + 15, lw * 0.35, 4, 0, 0, Math.PI * 2); ctx.fill()
  // eyebrows: many fine hair strokes, determined shape (inner ends slightly lowered)
  for (const s of [-1, 1]) {
    const [ix, iy] = px(0.11 * s, 0.1)
    const [ax, ay] = px(0.36 * s, 0.17)
    const [ox, oy] = px(0.6 * s, 0.11)
    for (let k = 0; k < 900; k++) {
      const t = hash(k + (s > 0 ? 1000 : 0))
      const u = hash(k * 3.7 + 11)
      // point along the brow curve
      const bx = (1 - t) * (1 - t) * ix + 2 * (1 - t) * t * ax + t * t * ox
      const by = (1 - t) * (1 - t) * iy + 2 * (1 - t) * t * ay + t * t * oy
      const thick = 24 * (1 - t * 0.65)
      const yy = by + (u - 0.5) * thick
      const ang = t < 0.22 ? 1.15 - t * 2 : 0.3 - (t - 0.22) * 0.55
      const len = 9 + hash(k * 7.1) * 7
      ctx.strokeStyle = `rgba(${30 + hash(k) * 22}, ${24 + hash(k) * 14}, 30, ${0.35 + hash(k * 1.3) * 0.45})`
      ctx.lineWidth = 1.4
      ctx.beginPath(); ctx.moveTo(bx, yy)
      ctx.lineTo(bx + s * Math.cos(ang) * len, yy - Math.sin(ang) * len * 0.7)
      ctx.stroke()
    }
  }
  // subtle pores / skin variation
  const img = ctx.getImageData(0, 0, FS, FS)
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (hash(i * 0.25) - 0.5) * 7
    img.data[i] += n; img.data[i + 1] += n * 0.9; img.data[i + 2] += n * 0.85
  }
  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
  SKIN_TEX = tex
  return tex
}

// ------------------------------------------------------------- eyes
export function eyeTexture () {
  const W = 512; const H = 256
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')
  // sclera with faint vessels and warm edges
  const sg = ctx.createLinearGradient(0, 0, W, 0)
  sg.addColorStop(0, '#e9d9d4'); sg.addColorStop(0.25, '#f7f2ee'); sg.addColorStop(0.5, '#e9d9d4'); sg.addColorStop(1, '#e9d9d4')
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H)
  const cx = W * 0.25; const cy = H / 2 // front of the eyeball (+z)
  ctx.strokeStyle = 'rgba(200, 90, 90, 0.25)'; ctx.lineWidth = 0.8
  for (let k = 0; k < 18; k++) {
    const a = hash(k) * Math.PI * 2
    let x = cx + Math.cos(a) * 110; let y = cy + Math.sin(a) * 90
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let s = 0; s < 6; s++) { x += (cx - x) * 0.12 + (hash(k * 9 + s) - 0.5) * 10; y += (cy - y) * 0.12 + (hash(k * 5 + s) - 0.5) * 10; ctx.lineTo(x, y) }
    ctx.stroke()
  }
  const R = 43 // ≈ 0.52 rad iris radius
  const ig = ctx.createRadialGradient(cx, cy, 6, cx, cy, R)
  ig.addColorStop(0, '#2b1c12'); ig.addColorStop(0.28, '#8a6232'); ig.addColorStop(0.5, '#5a3c22')
  ig.addColorStop(0.85, '#3a2618'); ig.addColorStop(1, '#1d130d')
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
  // iris fibres
  for (let k = 0; k < 160; k++) {
    const a = (k / 160) * Math.PI * 2 + hash(k) * 0.03
    const r0 = 12 + hash(k * 3) * 6; const r1 = R * (0.75 + hash(k * 5) * 0.22)
    ctx.strokeStyle = hash(k * 7) > 0.5 ? 'rgba(196, 150, 86, 0.35)' : 'rgba(30, 18, 10, 0.35)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke()
  }
  // limbal ring and pupil
  ctx.strokeStyle = 'rgba(15, 9, 6, 0.85)'; ctx.lineWidth = 4
  ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.stroke()
  ctx.fillStyle = '#070505'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

// ------------------------------------------------------------- hair
const HAIRLINE = [
  [0, 0.36], [0.18, 0.4], [0.6, 0.44], [0.95, 0.38], [1.12, 0.1], [1.3, 0.06],
  [1.42, 0.34], [1.8, 0.34], [2.05, -0.56], [Math.PI, -0.66]
]
function hairlineAt (a) {
  for (let i = 0; i < HAIRLINE.length - 1; i++) {
    const [a0, h0] = HAIRLINE[i]; const [a1, h1] = HAIRLINE[i + 1]
    if (a <= a1) return h0 + (h1 - h0) * smooth(0, 1, (a - a0) / (a1 - a0))
  }
  return HAIRLINE[HAIRLINE.length - 1][1]
}

let HAIR = null
export function hairTextures () {
  // generated once per page and shared by every hero (home page, lessons)
  if (HAIR) return HAIR
  const W = 1024; const H = 512
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const m = document.createElement('canvas'); m.width = W; m.height = H
  const ctx = c.getContext('2d'); const mctx = m.getContext('2d')
  const img = ctx.createImageData(W, H); const mimg = mctx.createImageData(W, H)
  const D = img.data; const M = mimg.data
  // dark, mid and highlight hair colours (scalar math: no allocations in the pixel loop)
  const d0 = 27, d1 = 21, d2 = 23; const m0 = 52, m1 = 41, m2 = 40; const h0 = 98, h1 = 82, h2 = 76
  for (let py = 0; py < H; py++) {
    const theta = ((py + 0.5) / H) * Math.PI
    const st = Math.sin(theta); const ny = Math.cos(theta)
    const sny5 = Math.sin(ny * 5) * 0.8
    const sheenY = Math.exp(-((ny - 0.72) ** 2) / 0.012)
    for (let pxl = 0; pxl < W; pxl++) {
      const phi = ((pxl + 0.5) / W) * Math.PI * 2
      const nx = -Math.cos(phi) * st
      const nz = Math.sin(phi) * st
      const az = Math.abs(Math.atan2(nx, nz))
      // irregular, soft hairline: fine noise along the edge
      const jitter = (Math.sin(nx * 210) * 0.5 + Math.sin(nx * 97 + ny * 40) * 0.5) * 0.018 + (hash(Math.floor(nx * 400) + 7) - 0.5) * 0.02
      const d = ny - hairlineAt(az) + jitter
      // strands combed back (constant-x lines) with fine variation
      const s1 = 0.5 + 0.5 * Math.sin(nx * 260 + Math.sin(ny * 11 + nx * 3) * 2.2)
      const s2 = 0.5 + 0.5 * Math.sin(nx * 83 + 0.7 + sny5)
      const s3 = hash(Math.floor(nx * 700) + 3)
      const k = 0.4 * s1 + 0.12 * s2 + 0.48 * s3
      // soft sheen on the crown where light hits
      const sh = Math.min(1, sheenY * smooth(-0.4, 0.5, nz) * (0.4 + 0.6 * s1) * 0.8)
      const r = d0 + (m0 - d0) * k; const g = d1 + (m1 - d1) * k; const b = d2 + (m2 - d2) * k
      const o = (py * W + pxl) * 4
      D[o] = r + (h0 - r) * sh; D[o + 1] = g + (h1 - g) * sh; D[o + 2] = b + (h2 - b) * sh; D[o + 3] = 255
      // mask: hairs at the edge become sparse (alpha-tested), giving a natural line
      const soft = smooth(-0.012, 0.07, d) * (0.55 + 0.45 * s1 + 0.25 * s3)
      const mv = Math.round(Math.min(1, d > 0.07 ? 1 : soft) * 255)
      M[o] = mv; M[o + 1] = mv; M[o + 2] = mv; M[o + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0); mctx.putImageData(mimg, 0, 0)
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8
  const alpha = new THREE.CanvasTexture(m); alpha.anisotropy = 8
  HAIR = { map, alpha }
  return HAIR
}

// sphere-UV hair shell (separate from the face-projected head UVs)
export function hairGeometry (headGeo) {
  const sph = new THREE.SphereGeometry(1, 128, 96)
  const g = headGeo.clone()
  g.setAttribute('uv', sph.attributes.uv.clone())
  // volume: more on the crown and the back, thin at the hairline
  return inflate(g, (nx, ny, nz) => 0.006 + 0.012 * Math.max(0, ny) + 0.01 * Math.max(0, -nz) * smooth(-0.6, 0, ny))
}

export function taperTube (points, r0, r1 = 0.0006, seg = 24, radial = 6) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)))
  const geo = new THREE.TubeGeometry(curve, seg, r0, radial, false)
  const pos = geo.attributes.position
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    const c = curve.getPointAt(t)
    const k = (r0 + (r1 - r0) * Math.pow(t, 0.8)) / r0
    for (let j = 0; j <= radial; j++) {
      const idx = i * (radial + 1) + j
      pos.setXYZ(idx, c.x + (pos.getX(idx) - c.x) * k, c.y + (pos.getY(idx) - c.y) * k, c.z + (pos.getZ(idx) - c.z) * k)
    }
  }
  geo.computeVertexNormals()
  return geo
}

// Lid poses per expression: [upper rotation.x, lower rotation.x]
export const LID_POSES = {
  determined: [-0.5, 0.55],
  fierce: [-0.34, 0.4],
  calm: [0.02, 0.55],
  happy: [-0.25, 0.25],
  closed: [0.62, 0.55]
}
export function expressionFor (anim) {
  if (['breath', 'wuji', 'liftSky', 'taiji', 'pushHands', 'crane', 'wings', 'dropStance'].includes(anim)) return 'calm'
  if (['punch', 'kick', 'tiger', 'tigerRoar', 'horse', 'bowPunch', 'beak', 'kata', 'cat', 'palmChange', 'sideKick', 'elbow', 'doublePalm', 'mantis', 'snake'].includes(anim)) return 'fierce'
  if (['drunken', 'cup', 'drunkFall'].includes(anim)) return 'happy'
  return 'determined'
}
