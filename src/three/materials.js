// Physically based materials for the hero: woven cotton, cloth shoes, rubber soles.
import * as THREE from 'three'

let FABRIC = null

// Procedural plain-weave cotton: a height field of interlaced threads with slubs,
// turned into a tangent-space normal map plus a matching roughness map.
export function fabricMaps () {
  if (FABRIC) return FABRIC
  const S = 256
  const h = new Float32Array(S * S)
  const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x) }
  const P = 8 // pixels per thread
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const cx = Math.floor(x / P); const cy = Math.floor(y / P)
      const fx = (x % P) / P; const fy = (y % P) / P
      const warpUp = (cx + cy) % 2 === 0
      const warp = Math.sin(fx * Math.PI) * (warpUp ? 1 : 0.55) // thread across x
      const weft = Math.sin(fy * Math.PI) * (warpUp ? 0.55 : 1)
      const slub = 0.85 + 0.3 * rnd(cx * 31 + Math.floor(y / 32)) // uneven yarn
      // large soft folds (cloth creases) on top of the fine weave
      const u = x / S; const v = y / S
      const folds = Math.sin((u * 2 + v * 0.6) * Math.PI * 2 + Math.sin(v * Math.PI * 2) * 1.3) * 0.5 +
        Math.sin((u * 1 - v * 1.4) * Math.PI * 2 + 0.7) * 0.35
      h[y * S + x] = Math.max(warp, weft) * slub * 0.6 + rnd(x * 7 + y * 131) * 0.05 + folds * 1.4
    }
  }
  const nc = document.createElement('canvas'); nc.width = nc.height = S
  const rc = document.createElement('canvas'); rc.width = rc.height = S
  const nctx = nc.getContext('2d'); const rctx = rc.getContext('2d')
  const nimg = nctx.createImageData(S, S); const rimg = rctx.createImageData(S, S)
  const at = (x, y) => h[((y + S) % S) * S + ((x + S) % S)]
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * 1.6
      const dy = (at(x, y + 1) - at(x, y - 1)) * 1.6
      const l = Math.hypot(dx, dy, 1)
      const o = (y * S + x) * 4
      nimg.data[o] = ((-dx / l) * 0.5 + 0.5) * 255
      nimg.data[o + 1] = ((dy / l) * 0.5 + 0.5) * 255
      nimg.data[o + 2] = ((1 / l) * 0.5 + 0.5) * 255
      nimg.data[o + 3] = 255
      const r = 200 + (1 - at(x, y)) * 50
      rimg.data[o] = rimg.data[o + 1] = rimg.data[o + 2] = r; rimg.data[o + 3] = 255
    }
  }
  nctx.putImageData(nimg, 0, 0); rctx.putImageData(rimg, 0, 0)
  const normal = new THREE.CanvasTexture(nc); normal.wrapS = normal.wrapT = THREE.RepeatWrapping; normal.repeat.set(5, 5); normal.anisotropy = 4
  const rough = new THREE.CanvasTexture(rc); rough.wrapS = rough.wrapT = THREE.RepeatWrapping; rough.repeat.set(5, 5)
  FABRIC = { normal, rough }
  return FABRIC
}

export function clothMaterial (color, { sheen = 0.35, rough = 0.92, normal = true } = {}) {
  const f = fabricMaps()
  const c = new THREE.Color(color)
  return new THREE.MeshPhysicalMaterial({
    color: c,
    roughness: rough,
    roughnessMap: normal ? f.rough : null,
    normalMap: normal ? f.normal : null,
    normalScale: new THREE.Vector2(0.38, 0.38),
    sheen,
    sheenRoughness: 0.8,
    // dark cloth keeps a faint, coloured sheen; light cloth a soft white one
    sheenColor: c.clone().lerp(new THREE.Color(0xffffff), c.getHSL({}).l < 0.3 ? 0.12 : 0.35)
  })
}

export function rubberMaterial (color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0 })
}
