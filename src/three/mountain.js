// 3D scene of Mount Kunlun: terrain from the shared height field, pastel hypsometric
// colouring, snow, the pilgrim path, the river, the lake, drifting clouds and pagodas.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { heightAt, pilgrimPath, RIVER, LAKE, MIN_ALT, MAX_ALT } from './terrain'

const SIZE = 100 // world units for the whole map
const VSCALE = 36 / (MAX_ALT - MIN_ALT) // vertical exaggeration
const toWorld = (x, y, h) => new THREE.Vector3((x - 0.5) * SIZE, (h - MIN_ALT) * VSCALE, (y - 0.5) * SIZE)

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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.shadowMap.enabled = true

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 600)
    this.camera.position.set(-38, 52, 88)

    this.hemi = new THREE.HemisphereLight(0xfff6ee, 0x9bb7d8, 1.5)
    this.scene.add(this.hemi)
    const sun = new THREE.DirectionalLight(0xfff0e0, 2.0)
    sun.position.set(-60, 80, 40)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 300 })
    this.scene.add(sun)
    this.sun = sun

    this.buildTerrain(dark)
    this.buildWater()
    this.buildPath()
    this.buildStations(stations, labels, current)
    this.buildClouds()
    this.setDark(dark)

    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.target.set(8, 12, -6)
    this.controls.enableDamping = true
    this.controls.maxPolarAngle = 1.35
    this.controls.minDistance = 25
    this.controls.maxDistance = 170
    this.controls.autoRotate = true
    this.controls.autoRotateSpeed = 0.35
    this.controls.update()
    canvas.addEventListener('pointerdown', () => { this.controls.autoRotate = false })

    this.raycaster = new THREE.Raycaster()
    this.pointer = new THREE.Vector2()
    this.onClick = this.onClick.bind(this)
    canvas.addEventListener('click', this.onClick)

    this.clock = new THREE.Clock()
    this.loop = this.loop.bind(this)
    this.running = false
  }

  buildTerrain (dark) {
    const N = 220
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, N, N)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    this.heights = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / SIZE + 0.5
      const y = pos.getZ(i) / SIZE + 0.5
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

    // skirt / base block so the map looks like a carved jade tile
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(SIZE, 4, SIZE), new THREE.MeshLambertMaterial({ color: dark ? 0x2b2d48 : 0xe9dccb }))
    skirt.position.y = -2.05
    this.scene.add(skirt)
    this.skirt = skirt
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

  buildStations (stations, labels, current) {
    this.pickables = []
    this.stationObjs = []
    for (const s of stations) {
      const base = toWorld(s.x, s.y, s.alt)
      const g = new THREE.Group()
      g.position.copy(base)
      let obj
      if (s.kind === 'temple') {
        obj = pagoda(new THREE.Color(s.color).offsetHSL(0, 0.15, -0.12), s.id === 'emptySky' ? 1 : 3)
      } else {
        obj = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 6), new THREE.MeshLambertMaterial({ color: s.color }))
        obj.position.y = 0.8
      }
      g.add(obj)
      const label = labelSprite(labels[s.id] || s.id, s.glyph, s.color)
      label.position.y = 5.2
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
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false }))
      const s = 8 + Math.random() * 12
      m.scale.set(s, s * 0.45, 1)
      m.position.set((Math.random() - 0.5) * 120, 22 + Math.random() * 18, (Math.random() - 0.5) * 120)
      m.userData.v = 0.6 + Math.random() * 1.4
      this.scene.add(m)
      this.clouds.push(m)
    }
  }

  setDark (dark) {
    this.dark = dark
    const sky = dark ? 0x1b1d33 : 0xf5e9f0
    this.scene.background = new THREE.Color(sky)
    this.scene.fog = new THREE.Fog(sky, 140, 320)
    this.hemi.intensity = dark ? 0.9 : 1.5
    this.hemi.color.set(dark ? 0xc9c4ff : 0xfff6ee)
    this.sun.intensity = dark ? 1.1 : 2.0
    this.sun.color.set(dark ? 0xbfc6ff : 0xfff0e0)
    this.colorTerrain(dark)
    this.skirt.material.color.set(dark ? 0x2b2d48 : 0xe9dccb)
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
      if (c.position.x > 70) c.position.x = -70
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
