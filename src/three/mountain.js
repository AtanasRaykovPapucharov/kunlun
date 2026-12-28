// 3D scene of Mount Kunlun: terrain from the shared height field, pastel hypsometric
// colouring, snow, the pilgrim path, the river, the lake, drifting clouds and pagodas.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { heightAt, farHeight, pilgrimPath, RIVER, RIVER_OUT, LAKE, TOWN, EXT, MIN_ALT, MAX_ALT } from './terrain'

// phones and tablets: lower pixel ratio and shadow resolution for a faster start
const COARSE = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

const UNIT = 100 // world units per map unit (the Kunlun massif is 100 × 100)
const SIZE = EXT.span * UNIT // the whole map, town included
const CX = EXT.x0 + EXT.span / 2
const CY = EXT.y0 + EXT.span / 2
const VSCALE = 44 / (MAX_ALT - MIN_ALT) // vertical exaggeration
const toWorld = (x, y, h) => new THREE.Vector3((x - CX) * UNIT, (h - MIN_ALT) * VSCALE, (y - CY) * UNIT)
const rnd = (i) => { const v = Math.sin(i * 91.345 + 7.1) * 43758.5453; return v - Math.floor(v) }

// pastel hypsometric ramp
const RAMP_LIGHT = [
  [980, '#9fd6b8'], [1600, '#b9e2b0'], [2300, '#e3e6a8'], [3000, '#f3d3a0'],
  [3800, '#e9b9a8'], [4500, '#cdb3dc'], [5200, '#e6e1f2'], [5800, '#ffffff']
]
const RAMP_DARK = [
  [980, '#3f6f6a'], [1600, '#557c62'], [2300, '#7b7d5c'], [3000, '#8b6f62'],
  [3800, '#7c6280'], [4500, '#6e6a9a'], [5200, '#b8b6d8'], [5800, '#e8e8f6']
]

export function rampColor (h, dark = false) {
  const R = dark ? RAMP_DARK : RAMP_LIGHT
  if (h <= R[0][0]) return new THREE.Color(R[0][1])
  for (let i = 0; i < R.length - 1; i++) {
    const [h0, c0] = R[i]; const [h1, c1] = R[i + 1]
    if (h <= h1) return new THREE.Color(c0).lerp(new THREE.Color(c1), (h - h0) / (h1 - h0))
  }
  return new THREE.Color(R[R.length - 1][1])
}

function labelSprite (text, glyph, color) {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  const font = '600 34px "Noto Serif", "Noto Serif SC", serif'
  ctx.font = font
  const w = Math.ceil(ctx.measureText(text).width) + 96
  c.width = w; c.height = 72
  ctx.font = font
  ctx.fillStyle = 'rgba(255,250,242,0.92)'
  const r = 34
  ctx.beginPath(); ctx.roundRect(2, 2, w - 4, 68, r); ctx.fill()
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke()
  ctx.fillStyle = color
  ctx.beginPath(); ctx.arc(36, 36, 26, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#fff'; ctx.font = '36px "Ma Shan Zheng", "Noto Serif SC", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText(glyph, 36, 38)
  ctx.fillStyle = '#3a3346'; ctx.font = font; ctx.textAlign = 'left'
  ctx.fillText(text, 72, 38)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }))
  s.scale.set(w / 72 * 2.2, 2.2, 1)
  s.renderOrder = 10
  return s
}

function pagoda (color, tiers = 3) {
  const g = new THREE.Group()
  const wall = new THREE.MeshLambertMaterial({ color: 0xfff4e6 })
  const roof = new THREE.MeshLambertMaterial({ color })
  const pillar = new THREE.MeshLambertMaterial({ color: 0xd9534f })
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.4, 2.2), new THREE.MeshLambertMaterial({ color: 0xd8cfc4 }))
  base.position.y = 0.2; g.add(base)
  let y = 0.4; let w = 1.5
  for (let i = 0; i < tiers; i++) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 0.75, w), i === 0 ? pillar : wall)
    body.position.y = y + 0.375; g.add(body)
    const rf = new THREE.Mesh(new THREE.ConeGeometry(w * 0.95, 0.55, 4, 1), roof)
    rf.rotation.y = Math.PI / 4; rf.position.y = y + 0.75 + 0.25; g.add(rf)
    y += 0.95; w *= 0.78
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 8), new THREE.MeshLambertMaterial({ color: 0xf3c969 }))
  spire.position.y = y + 0.3; g.add(spire)
  g.traverse(o => { if (o.isMesh) o.castShadow = true })
  return g
}

function cloudTexture () {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62)
  grd.addColorStop(0, 'rgba(255,255,255,0.95)'); grd.addColorStop(0.5, 'rgba(255,255,255,0.45)'); grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

export class MountainScene {
  constructor (canvas, { stations = [], labels = {}, dark = false, onSelect = null, current = null } = {}) {
    this.canvas = canvas
    this.onSelect = onSelect
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COARSE ? 1.5 : 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.shadowMap.enabled = true

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 3200)
    this.camera.position.set(-95, 85, 150)

    this.hemi = new THREE.HemisphereLight(0xfff6ee, 0x9bb7d8, 1.5)
    this.scene.add(this.hemi)
    const sun = new THREE.DirectionalLight(0xfff0e0, 2.0)
    sun.position.set(-60, 80, 40)
    sun.castShadow = true
    sun.shadow.mapSize.set(COARSE ? 1024 : 2048, COARSE ? 1024 : 2048)
    Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 300 })
    this.scene.add(sun)
    this.sun = sun

    this.buildSky()
    this.buildTerrain(dark)
    this.buildHinterland()
    this.buildWater()
    this.buildPath()
    this.buildForest()
    this.buildTown()
    this.buildStations(stations, labels, current)
    this.buildClouds()
    this.setDark(dark)

    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.target.set(-5, 6, 8)
    this.controls.enableDamping = true
    this.controls.maxPolarAngle = 1.35
    this.controls.minDistance = 25
    this.controls.maxDistance = 330
    this.controls.screenSpacePanning = false
    this.controls.autoRotate = true
    this.controls.autoRotateSpeed = 0.35
    this.controls.update()
    canvas.addEventListener('pointerdown', () => { if (this.controls.enabled) this.controls.autoRotate = false })

    this.raycaster = new THREE.Raycaster()
    this.pointer = new THREE.Vector2()
    this.onClick = this.onClick.bind(this)
    canvas.addEventListener('click', this.onClick)

    this.clock = new THREE.Clock()
    this.loop = this.loop.bind(this)
    this.running = false
  }

  buildTerrain (dark) {
    const N = COARSE ? 250 : 340
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, N, N)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    this.heights = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / UNIT + CX
      const y = pos.getZ(i) / UNIT + CY
      const h = heightAt(x, y)
      this.heights[i] = h
      pos.setY(i, (h - MIN_ALT) * VSCALE)
    }
    geo.computeVertexNormals()
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3))
    this.terrainGeo = geo
    this.colorTerrain(dark)
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.receiveShadow = true
    mesh.castShadow = true
    this.scene.add(mesh)
    this.terrain = mesh

  }

  // a gradient sky dome with a soft sun (vermilion by day) or a pale moon by night
  buildSky () {
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color(0xb9d4ec) }, horizon: { value: new THREE.Color(0xf5e9f0) },
        sunCol: { value: new THREE.Color(0xf2756a) }, sunDir: { value: new THREE.Vector3(-0.55, 0.1, -0.82).normalize() },
        sunSize: { value: 0.9993 }
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + cameraPosition, 1.0); gl_Position.z = gl_Position.w; }',
      fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunCol; uniform vec3 sunDir; uniform float sunSize; varying vec3 vDir;
        void main(){ vec3 d = normalize(vDir); float h = clamp(d.y, 0.0, 1.0);
          vec3 c = mix(horizon, top, pow(h, 0.55));
          float s = dot(d, sunDir);
          c = mix(c, sunCol, smoothstep(sunSize - 0.0003, sunSize + 0.0001, s) * 0.7);
          c += sunCol * pow(max(s, 0.0), 60.0) * 0.12;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`
    })
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2500, 48, 24), this.skyMat)
    dome.frustumCulled = false
    dome.renderOrder = -1
    this.scene.add(dome)
  }

  // the land beyond the map, out to the horizon: the far Kunlun ranges, loess hills,
  // the river winding on to the plains; seen but never reached
  buildHinterland () {
    const SEG = COARSE ? 240 : 360; const R = 1500
    const geo = new THREE.PlaneGeometry(2, 2, SEG, SEG)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    const half = SIZE / 2
    this.farHeights = new Float32Array(pos.count)
    // denser grid near the map, coarser towards the horizon
    const warp = (u) => Math.sign(u) * Math.pow(Math.abs(u), 1.75) * R
    for (let i = 0; i < pos.count; i++) {
      const wx = warp(pos.getX(i)); const wz = warp(pos.getZ(i))
      const x = wx / UNIT + CX; const y = wz / UNIT + CY
      const inside = Math.abs(wx) < half - 0.5 && Math.abs(wz) < half - 0.5
      const h = inside ? heightAt(x, y) - 160 : farHeight(x, y)
      this.farHeights[i] = h
      pos.setXYZ(i, wx, (h - MIN_ALT) * VSCALE, wz)
    }
    geo.computeVertexNormals()
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3))
    this.farGeo = geo
    const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }))
    mesh.receiveShadow = true
    this.scene.add(mesh)

    // the river flowing on towards the plains
    const pts = RIVER_OUT.map(([x, y]) => toWorld(x, y, farHeight(x, y) + 15))
    pts.unshift(toWorld(RIVER[RIVER.length - 2][0], RIVER[RIVER.length - 2][1], heightAt(...RIVER[RIVER.length - 2]) + 15))
    const curve = new THREE.CatmullRomCurve3(pts)
    const water = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 1.1, 6, false), new THREE.MeshLambertMaterial({ color: 0x8fcbe6 }))
    this.scene.add(water)

    // scattered pine woods on the near hills
    const list = []
    for (let i = 0; list.length < (COARSE ? 600 : 1000) && i < 30000; i++) {
      const x = EXT.x0 - 1.4 + rnd(i * 3 + 101) * (EXT.span + 2.8)
      const y = EXT.y0 - 1.4 + rnd(i * 3 + 102) * (EXT.span + 2.8)
      if (x > EXT.x0 && x < EXT.x0 + EXT.span && y > EXT.y0 && y < EXT.y0 + EXT.span) continue
      const h = farHeight(x, y)
      const patch = Math.sin(x * 9 + Math.sin(y * 7) * 2) * Math.sin(y * 8 + 0.4)
      if (h > 650 && h < 2800 && patch > 0.1) list.push([x, y, h])
    }
    const cone = new THREE.ConeGeometry(0.6, 2.2, 5); cone.translate(0, 1.0, 0)
    const inst = new THREE.InstancedMesh(cone, new THREE.MeshLambertMaterial({ color: 0x4a8268 }), list.length)
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const sc = new THREE.Vector3()
    list.forEach(([x, y, h], i) => {
      const s = 0.9 + rnd(i * 5) * 0.9
      m.compose(toWorld(x, y, h), q, sc.set(s, s, s)); inst.setMatrixAt(i, m)
    })
    this.scene.add(inst)
  }

  colorHinterland (dark) {
    if (!this.farGeo) return
    const col = this.farGeo.attributes.color; const nor = this.farGeo.attributes.normal
    const rock = new THREE.Color(dark ? '#5a5675' : '#c8bfd6')
    const haze = new THREE.Color(dark ? '#3a3d66' : '#cfd9ea')
    for (let i = 0; i < col.count; i++) {
      const h = this.farHeights[i]
      const c = rampColor(h, dark)
      const slope = 1 - nor.getY(i)
      if (slope > 0.3 && h > 2400 && h < 5600) c.lerp(rock, Math.min(1, (slope - 0.3) * 2))
      const px = this.farGeo.attributes.position.getX(i); const pz = this.farGeo.attributes.position.getZ(i)
      const away = Math.max(0, Math.hypot(px, pz) - SIZE * 0.6) / 500
      c.lerp(haze, Math.min(0.55, away * 0.5))
      col.setXYZ(i, c.r, c.g, c.b)
    }
    col.needsUpdate = true
  }

  colorTerrain (dark) {
    const geo = this.terrainGeo
    const col = geo.attributes.color
    const nor = geo.attributes.normal
    for (let i = 0; i < col.count; i++) {
      const h = this.heights[i]
      const c = rampColor(h, dark)
      const slope = 1 - nor.getY(i)
      // steep rock gets a soft lavender-grey, gentle high slopes keep snow
      if (slope > 0.35 && h > 2400) c.lerp(new THREE.Color(dark ? '#5a5675' : '#c8bfd6'), Math.min(1, (slope - 0.35) * 2))
      col.setXYZ(i, c.r, c.g, c.b)
    }
    col.needsUpdate = true
  }

  buildWater () {
    const waterMat = new THREE.MeshLambertMaterial({ color: 0x8fcbe6, transparent: true, opacity: 0.92 })
    // river ribbon
    const pts = RIVER.map(([x, y]) => toWorld(x, y, heightAt(x, y) + 15))
    const curve = new THREE.CatmullRomCurve3(pts)
    const river = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.7, 6, false), waterMat)
    this.scene.add(river)
    // lake
    let minH = Infinity
    for (let a = 0; a < 16; a++) {
      const r = LAKE.r * 0.6
      minH = Math.min(minH, heightAt(LAKE.x + Math.cos(a) * r, LAKE.y + Math.sin(a) * r))
    }
    const lake = new THREE.Mesh(new THREE.CircleGeometry(LAKE.r * SIZE * 0.9, 40), waterMat)
    lake.rotation.x = -Math.PI / 2
    const lp = toWorld(LAKE.x, LAKE.y, minH + 20)
    lake.position.copy(lp)
    this.scene.add(lake)
    this.waterMat = waterMat
  }

  buildPath () {
    const p = pilgrimPath()
    const pts = p.filter((_, i) => i % 2 === 0).map(q => toWorld(q.x, q.y, q.h).add(new THREE.Vector3(0, 0.35, 0)))
    const curve = new THREE.CatmullRomCurve3(pts)
    const mat = new THREE.MeshBasicMaterial({ color: 0xe2574c })
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 400, 0.22, 5, false), mat)
    this.scene.add(tube)
    this.pathCurve = curve
    // travelling lantern on the path
    this.lantern = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd36b }))
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTexture(), color: 0xffc46b, transparent: true, depthWrite: false }))
    halo.scale.set(4, 4, 1)
    this.lantern.add(halo)
    this.scene.add(this.lantern)
  }

  // cedar and pine forests on the lower slopes, blossoming trees in the valley
  buildForest () {
    const cone = new THREE.ConeGeometry(0.55, 2.0, 6); cone.translate(0, 1.3, 0)
    const trunk = new THREE.CylinderGeometry(0.1, 0.13, 0.5, 5); trunk.translate(0, 0.25, 0)
    const crown = new THREE.IcosahedronGeometry(0.75, 0); crown.translate(0, 1.05, 0)
    const pines = []; const blossoms = []
    for (let i = 0; pines.length < (COARSE ? 850 : 1300) && i < 40000; i++) {
      const x = EXT.x0 + rnd(i * 2) * EXT.span; const y = EXT.y0 + rnd(i * 2 + 1) * EXT.span
      const h = heightAt(x, y)
      let rd = 1
      for (let k = 0; k < RIVER.length - 1; k++) {
        const [ax, ay] = RIVER[k]; const [bx, by] = RIVER[k + 1]
        const vx = bx - ax; const vy = by - ay
        const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)))
        rd = Math.min(rd, Math.hypot(x - ax - vx * t, y - ay - vy * t))
      }
      const town = Math.hypot(x - TOWN.x, y - TOWN.y)
      if (rd < 0.018 || town < TOWN.r * 1.25) continue
      // slope test
      const sl = Math.abs(heightAt(x + 0.004, y) - h) + Math.abs(heightAt(x, y + 0.004) - h)
      // forests grow in patches (a slow wave decides where), never above the tree line
      const patch = Math.sin(x * 23 + Math.sin(y * 17) * 2) * Math.sin(y * 19 + 1.3) + 0.2
      if (h > 700 && h < 2900 && sl < 160 && patch > 0.05 && rnd(i * 7) < 0.9) pines.push([x, y, h])
      else if (h <= 900 && town < 0.45 && blossoms.length < 260 && rnd(i * 5) < 0.5) blossoms.push([x, y, h])
    }
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const sc = new THREE.Vector3(); const col = new THREE.Color()
    const make = (geo, list, mat, sizeF, colorF) => {
      const inst = new THREE.InstancedMesh(geo, mat, list.length)
      list.forEach(([x, y, h], i) => {
        const s = sizeF(i)
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(i * 13) * 6.28)
        m.compose(toWorld(x, y, h).add(new THREE.Vector3(0, -0.15, 0)), q, sc.set(s, s * (0.9 + rnd(i * 3) * 0.4), s))
        inst.setMatrixAt(i, m)
        if (colorF) inst.setColorAt(i, colorF(i, col))
      })
      inst.castShadow = true
      this.scene.add(inst)
      return inst
    }
    const pineMat = new THREE.MeshLambertMaterial({ color: 0xffffff })
    this.pines = make(cone, pines, pineMat, i => 0.7 + rnd(i * 17) * 0.7, (i, c) => c.set(i % 3 ? 0x4f8a6e : 0x3f7660).offsetHSL(0, 0, (rnd(i) - 0.5) * 0.08))
    make(trunk, pines, new THREE.MeshLambertMaterial({ color: 0x6b4a3a }), i => 0.7 + rnd(i * 17) * 0.7)
    make(trunk, blossoms, new THREE.MeshLambertMaterial({ color: 0x6b4a3a }), () => 1)
    make(crown, blossoms, new THREE.MeshLambertMaterial({ color: 0xffffff }), i => 0.8 + rnd(i * 11) * 0.5, (i, c) => c.set([0xf7b7c8, 0xfbd3e0, 0xffffff, 0xf4a7b9][i % 4]))
  }

  // the town of Baishui: walls and gate towers, houses along canals, bridges, the pagoda,
  // Zhao's pavilion over the water and the lanterns of the festival
  buildTown () {
    const g = new THREE.Group()
    const base = toWorld(TOWN.x, TOWN.y, heightAt(TOWN.x, TOWN.y))
    g.position.copy(base)
    this.scene.add(g)
    const R = TOWN.r * UNIT // town radius in world units
    const riverLocal = []
    for (let k = 0; k < RIVER.length; k++) {
      const w = toWorld(RIVER[k][0], RIVER[k][1], 0)
      riverLocal.push([w.x - base.x, w.z - base.z])
    }
    const nearRiver = (x, z) => {
      let d = 1e9
      for (let k = 0; k < riverLocal.length - 1; k++) {
        const [ax, az] = riverLocal[k]; const [bx, bz] = riverLocal[k + 1]
        const vx = bx - ax; const vz = bz - az
        const t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)))
        d = Math.min(d, Math.hypot(x - ax - vx * t, z - az - vz * t))
      }
      return d
    }
    const W = R * 0.92
    // city wall with crenellated top and four gate towers
    const wallMat = new THREE.MeshLambertMaterial({ color: 0xcdbfae })
    for (const [x, z, w, d] of [[0, -W, 2 * W, 0.6], [0, W, 2 * W, 0.6], [-W, 0, 0.6, 2 * W], [W, 0, 0.6, 2 * W]]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), wallMat)
      wall.position.set(x, 0.7, z); wall.castShadow = true; wall.receiveShadow = true
      g.add(wall)
    }
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x5b4f66 })
    const redMat = new THREE.MeshLambertMaterial({ color: 0xc9473f })
    for (const [x, z] of [[0, -W], [0, W], [-W, 0], [W, 0]]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 1.4), redMat)
      tower.position.set(x, 1.2, z); tower.castShadow = true
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.4, 0.8, 4), roofMat)
      roof.rotation.y = Math.PI / 4; roof.position.set(x, 2.4, z)
      g.add(tower, roof)
    }
    // houses on a street grid, never on the canal
    const houses = []
    for (let gx = -W + 1.2; gx < W - 1; gx += 1.55) {
      for (let gz = -W + 1.2; gz < W - 1; gz += 1.45) {
        if (Math.abs(gx) < 0.55 || Math.abs(gz) < 0.55) continue // main streets
        if (nearRiver(gx, gz) < 1.5) continue
        if (Math.hypot(gx - W * 0.35, gz + W * 0.35) < 1.6) continue // pagoda square
        houses.push([gx + (rnd(gx * 7 + gz) - 0.5) * 0.25, gz + (rnd(gz * 5 - gx) - 0.5) * 0.25, rnd(gx * 3 + gz * 11)])
      }
    }
    const body = new THREE.BoxGeometry(1.1, 0.75, 0.95); body.translate(0, 0.375, 0)
    const roofG = new THREE.ConeGeometry(0.95, 0.55, 4); roofG.rotateY(Math.PI / 4); roofG.scale(1.05, 1, 0.95); roofG.translate(0, 1.0, 0)
    const ib = new THREE.InstancedMesh(body, new THREE.MeshLambertMaterial({ color: 0xffffff }), houses.length)
    const ir = new THREE.InstancedMesh(roofG, new THREE.MeshLambertMaterial({ color: 0xffffff }), houses.length)
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const v = new THREE.Vector3(); const sc = new THREE.Vector3(); const c = new THREE.Color()
    houses.forEach(([x, z, r], i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r > 0.5 ? 0 : Math.PI / 2)
      const s = 0.8 + r * 0.5
      m.compose(v.set(x, 0, z), q, sc.set(s, 0.8 + r * 0.6, s))
      ib.setMatrixAt(i, m); ir.setMatrixAt(i, m)
      ib.setColorAt(i, c.set([0xf6ecdc, 0xf3e1cf, 0xefe6f2, 0xfbefe2][i % 4]))
      ir.setColorAt(i, c.set([0x4d4458, 0x5a4a50, 0x3f4a5a, 0x7a3b3b][Math.floor(r * 4) % 4]))
    })
    ib.castShadow = ir.castShadow = true; ib.receiveShadow = true
    g.add(ib, ir)
    // pagoda on the temple square and Zhao's red pavilion over the water
    const pag = pagoda(new THREE.Color(0x5b4f66), 5)
    pag.scale.setScalar(0.9); pag.position.set(W * 0.35, 0, -W * 0.35)
    g.add(pag)
    let best = null; let bd = 1e9
    for (let k = 0; k < riverLocal.length; k++) {
      const [x, z] = riverLocal[k]; const d = Math.hypot(x - W * 0.2, z - W * 0.2)
      if (d < bd && Math.hypot(x, z) < W) { bd = d; best = [x, z] }
    }
    if (best) {
      const pav = new THREE.Group()
      const deck = new THREE.Mesh(new THREE.BoxGeometry(3, 0.25, 3), new THREE.MeshLambertMaterial({ color: 0x8a5a44 }))
      deck.position.y = 0.4
      const hall = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 2), redMat); hall.position.y = 1.0
      const proof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 0.9, 4), new THREE.MeshLambertMaterial({ color: 0xd9a441 }))
      proof.rotation.y = Math.PI / 4; proof.position.y = 1.95
      pav.add(deck, hall, proof)
      pav.position.set(best[0], 0, best[1])
      pav.traverse(o => { o.castShadow = true })
      g.add(pav)
    }
    // bridges where the main streets cross the canal
    const bridgeMat = new THREE.MeshLambertMaterial({ color: 0xb99a7c })
    for (let k = 0; k < riverLocal.length - 1; k++) {
      const [ax, az] = riverLocal[k]; const [bx, bz] = riverLocal[k + 1]
      const mx = (ax + bx) / 2; const mz = (az + bz) / 2
      if (Math.hypot(mx, mz) > W * 0.95) continue
      const br = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.18, 6, 12, Math.PI), bridgeMat)
      br.position.set(mx, 0.0, mz)
      br.rotation.y = Math.atan2(bx - ax, bz - az)
      br.scale.set(1, 0.5, 2.2)
      g.add(br)
    }
    // festival lanterns along the streets and the water
    const lantGeo = new THREE.SphereGeometry(0.16, 8, 6)
    const lantMat = new THREE.MeshBasicMaterial({ color: 0xff7a5c })
    const lan = []
    for (let i = 0; i < 160; i++) {
      const a = rnd(i * 3) * Math.PI * 2; const rr = rnd(i * 5) * W * 0.95
      const along = i % 2 === 0
      const x = along ? (rnd(i * 7) - 0.5) * 2 * W : Math.cos(a) * rr
      const z = along ? (i % 4 === 0 ? 0.3 : -0.3) : Math.sin(a) * rr
      lan.push([x, 1.0 + rnd(i * 9) * 0.6, z])
    }
    const il = new THREE.InstancedMesh(lantGeo, lantMat, lan.length)
    lan.forEach(([x, y, z], i) => { m.compose(v.set(x, y, z), q.identity(), sc.set(1, 1.25, 1)); il.setMatrixAt(i, m) })
    g.add(il)
    this.lanterns = il
    // boats on the river below the town
    for (let k = 0; k < 4; k++) {
      const i = Math.min(RIVER.length - 2, 9 + k * 2)
      const [x, y] = RIVER[i]
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 0.4), new THREE.MeshLambertMaterial({ color: 0x6b4a3a }))
      b.position.copy(toWorld(x + 0.01, y, heightAt(x, y) + 20))
      b.rotation.y = k
      this.scene.add(b)
    }
  }

  buildStations (stations, labels, current) {
    this.pickables = []
    this.stationObjs = []
    for (const s of stations) {
      const base = toWorld(s.x, s.y, s.alt)
      const g = new THREE.Group()
      g.position.copy(base)
      let obj
      if (s.kind === 'town') {
        obj = new THREE.Group()
      } else if (s.kind === 'temple') {
        obj = pagoda(new THREE.Color(s.color).offsetHSL(0, 0.15, -0.12), s.id === 'emptySky' ? 1 : 3)
      } else {
        obj = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 6), new THREE.MeshLambertMaterial({ color: s.color }))
        obj.position.y = 0.8
      }
      g.add(obj)
      const label = labelSprite(labels[s.id] || s.id, s.glyph, s.color)
      label.position.y = s.kind === 'town' ? 9 : 5.2
      g.add(label)
      // tall thin pin to connect label and building
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), new THREE.MeshBasicMaterial({ color: s.color }))
      pin.position.y = 3.3
      g.add(pin)
      if (s.id === current) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.14, 8, 40), new THREE.MeshBasicMaterial({ color: 0xe2574c }))
        ring.rotation.x = Math.PI / 2; ring.position.y = 0.3
        g.add(ring)
        this.currentRing = ring
      }
      g.userData.station = s.id
      g.traverse(o => { o.userData.station = s.id })
      this.scene.add(g)
      this.pickables.push(g)
      this.stationObjs.push({ s, g, label })
    }
  }

  buildClouds () {
    const tex = cloudTexture()
    this.clouds = []
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false }))
      const s = 8 + Math.random() * 12
      m.scale.set(s, s * 0.45, 1)
      m.position.set((Math.random() - 0.5) * SIZE, 22 + Math.random() * 18, (Math.random() - 0.5) * SIZE)
      m.userData.v = 0.6 + Math.random() * 1.4
      this.scene.add(m)
      this.clouds.push(m)
    }
  }

  setDark (dark) {
    this.dark = dark
    const sky = dark ? 0x1b1d33 : 0xf5e9f0
    this.scene.background = new THREE.Color(sky)
    this.scene.fog = new THREE.Fog(sky, 200, 1150)
    this.hemi.intensity = dark ? 0.9 : 1.5
    this.hemi.color.set(dark ? 0xc9c4ff : 0xfff6ee)
    this.sun.intensity = dark ? 1.1 : 2.0
    this.sun.color.set(dark ? 0xbfc6ff : 0xfff0e0)
    this.colorTerrain(dark)
    this.colorHinterland(dark)
    if (this.skyMat) {
      this.skyMat.uniforms.top.value.set(dark ? 0x141634 : 0xb9d4ec)
      this.skyMat.uniforms.horizon.value.set(sky)
      this.skyMat.uniforms.sunCol.value.set(dark ? 0xf3efe0 : 0xf2756a)
      this.skyMat.uniforms.sunSize.value = dark ? 0.9995 : 0.9993
    }
    this.clouds?.forEach(c => { c.material.opacity = dark ? 0.25 : 0.55 })
  }

  focus (id) {
    const o = this.stationObjs.find(x => x.s.id === id)
    if (!o) return
    this.controls.autoRotate = false
    const t = o.g.position.clone()
    this.tween = { from: this.controls.target.clone(), to: t, camFrom: this.camera.position.clone(), camTo: t.clone().add(new THREE.Vector3(-18, 16, 26)), t: 0 }
  }

  onClick (ev) {
    const r = this.canvas.getBoundingClientRect()
    this.pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1)
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hits = this.raycaster.intersectObjects(this.pickables, true)
    if (hits.length && this.onSelect) {
      const id = hits[0].object.userData.station
      if (id) { this.onSelect(id); this.focus(id) }
    }
  }

  resize (w, h) {
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.fov = w / h < 0.9 ? 55 : 42
    this.camera.updateProjectionMatrix()
  }

  update (dt) {
    const t = this.clock.elapsedTime
    this.clouds.forEach(c => {
      c.position.x += c.userData.v * dt
      if (c.position.x > SIZE / 2) c.position.x = -SIZE / 2
    })
    if (this.pathCurve) {
      const u = (t * 0.02) % 1
      this.lantern.position.copy(this.pathCurve.getPointAt(u)).add(new THREE.Vector3(0, 0.6, 0))
    }
    if (this.currentRing) {
      const s = 1 + Math.sin(t * 3) * 0.12
      this.currentRing.scale.set(s, s, s)
    }
    if (this.tween) {
      const tw = this.tween
      tw.t = Math.min(1, tw.t + dt * 1.2)
      const k = tw.t * tw.t * (3 - 2 * tw.t)
      this.controls.target.lerpVectors(tw.from, tw.to, k)
      this.camera.position.lerpVectors(tw.camFrom, tw.camTo, k)
      if (tw.t >= 1) this.tween = null
    }
    // the world beyond is only a view: keep the orbit centre over the map
    const tg = this.controls.target; const lim = SIZE * 0.5
    tg.x = Math.max(-lim, Math.min(lim, tg.x)); tg.z = Math.max(-lim, Math.min(lim, tg.z)); tg.y = Math.max(0, Math.min(40, tg.y))
    this.controls.update()
    this.renderer.render(this.scene, this.camera)
  }

  loop () {
    if (!this.running) return
    const dt = Math.min(this.clock.getDelta(), 0.05)
    this.update(dt)
    this.raf = requestAnimationFrame(this.loop)
  }

  start () { if (this.running) return; this.running = true; this.clock.getDelta(); this.loop() }
  stop () { this.running = false; cancelAnimationFrame(this.raf) }

  // touch devices: the view can be locked so a swipe scrolls the page instead of turning the scene
  setInteractive (on) {
    if (!this.controls) return
    this.controls.enabled = on
    this.renderer.domElement.style.touchAction = on ? 'none' : 'pan-y'
  }

  dispose () {
    this.stop()
    this.canvas.removeEventListener('click', this.onClick)
    this.controls.dispose()
    this.scene.traverse(o => {
      if (o.geometry) o.geometry.dispose()
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map?.dispose(); m.dispose() })
    })
    this.renderer.dispose()
  }
}
