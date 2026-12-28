// Procedural, cel-shaded 3D hero modelled after the reference art:
// black hair with a bun, red ribbon and a long braid, cream tunic with red trim,
// black collar and sash, red-black wrist wraps, black baggy trousers, cream shin
// wraps and black boots with red laces.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { POSES, ANIMS, JOINTS, REST } from './poses'
import { Hand, handsFor, buildBoot, SOLE_POINTS } from './limbs'
import { SpringPose, FootIK, Effects, levelFeet, BodyGuard } from './motion'
import { clothMaterial, rubberMaterial } from './materials'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { HEAD_R, HEAD_C, EYE, SKIN, headGeometry, skinTexture, eyeTexture, hairTextures, hairGeometry, taperTube, LID_POSES, expressionFor } from './face'

// phones and tablets: lower pixel ratio and shadow resolution for a faster start
const COARSE = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

const SOLE = 0xf2e8da
const COL = {
  skin: 0xf4d3b8,
  skinShade: 0xe6b89b,
  hair: 0x2b2531,
  tunic: 0xf8eedb,
  trim: 0xe8604c,
  trim2: 0xe48aa9,
  black: 0x24222b,
  pants: 0x2c2a35,
  wrap: 0xefe6d6,
  red: 0xd94a45,
  eye: 0x2e2632,
  outline: 0x1d1a22
}

function gradientMap () {
  const data = new Uint8Array([90, 170, 255])
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat)
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  tex.needsUpdate = true
  return tex
}

export class HeroModel {
  constructor () {
    this.grad = gradientMap()
    this.mats = {}
    this.realistic = true
    this.outlineMat = new THREE.MeshBasicMaterial({ color: COL.outline, side: THREE.BackSide })
    this.root = new THREE.Group()
    this.j = {}
    this.build()
    this.current = clonePose(REST)
    this.applyPose(this.current)
  }

  // physically based materials: woven cotton for the clothes, real skin for the hands
  mat (color, plain = false) {
    if (color === COL.skin && this.skinMat) return this.skinMat
    const key = color + (plain ? 'p' : '')
    if (!this.mats[key]) {
      if (color === SOLE) this.mats[key] = rubberMaterial(color)
      else if (color === COL.hair && this.hairPlainMat) this.mats[key] = this.hairPlainMat
      else this.mats[key] = clothMaterial(color, { normal: !plain, rough: color === COL.black ? 0.86 : 0.92 })
    }
    return this.mats[key]
  }

  mesh (geo, color, { outline = 0.012, shadow = true, material = null } = {}) {
    const m = new THREE.Mesh(geo, material || this.mat(color, !geo.attributes.uv))
    m.castShadow = shadow
    m.receiveShadow = true
    if (outline > 0 && !this.realistic) {
      const g = geo.clone()
      const pos = g.attributes.position
      const nor = g.attributes.normal
      for (let i = 0; i < pos.count; i++) {
        pos.setXYZ(i, pos.getX(i) + nor.getX(i) * outline, pos.getY(i) + nor.getY(i) * outline, pos.getZ(i) + nor.getZ(i) * outline)
      }
      const o = new THREE.Mesh(g, this.outlineMat)
      o.castShadow = false
      m.add(o)
    }
    return m
  }

  joint (name, parent, x, y, z) {
    const g = new THREE.Group()
    g.name = name
    g.position.set(x, y, z)
    g.rotation.order = 'YXZ'
    parent.add(g)
    this.j[name] = g
    return g
  }

  // tapered limb hanging along -Y
  limb (parent, len, r1, r2, color, opts = {}) {
    const geo = new THREE.CylinderGeometry(r1, r2, len, 14, 1)
    geo.translate(0, -len / 2, 0)
    const m = this.mesh(geo, color, opts)
    parent.add(m)
    return m
  }

  sphere (parent, r, color, x, y, z, sx = 1, sy = 1, sz = 1, opts = {}) {
    const m = this.mesh(new THREE.SphereGeometry(r, 20, 14), color, opts)
    m.position.set(x, y, z)
    m.scale.set(sx, sy, sz)
    parent.add(m)
    return m
  }

  box (parent, w, h, d, color, x, y, z, opts = {}) {
    const m = this.mesh(new THREE.BoxGeometry(w, h, d), color, opts)
    m.position.set(x, y, z)
    parent.add(m)
    return m
  }

  build () {
    const root = this.root
    const hips = this.joint('hips', root, 0, 0.98, 0)

    // ---- pelvis / trousers top
    // pelvis kept a little smaller than the belt so it never pushes through when the spine bends
    this.sphere(hips, 0.165, COL.pants, 0, -0.055, -0.005, 1.02, 0.68, 0.74)

    // ---- torso
    const spine = this.joint('spine', hips, 0, 0.07, 0)
    const chest = this.joint('chest', spine, 0, 0.2, 0)
    // narrow cloth belt: rides on the spine so the tunic hem can never poke through it,
    // and is wider than the pelvis and thigh tops so they stay inside it in every pose
    const sash = this.mesh(new THREE.CylinderGeometry(0.186, 0.194, 0.085, 32), COL.black)
    sash.position.y = -0.045; sash.scale.z = 0.78
    spine.add(sash)
    const torsoG = new THREE.CylinderGeometry(0.2, 0.165, 0.42, 18)
    const torso = this.mesh(torsoG, COL.tunic)
    torso.position.y = -0.06; torso.scale.z = 0.72
    chest.add(torso)
    // shoulders
    this.sphere(chest, 0.2, COL.tunic, 0, 0.13, 0, 1.05, 0.45, 0.72)
    // red undershirt V + black collar
    const vneck = this.mesh(new THREE.ConeGeometry(0.075, 0.16, 3), COL.trim, { outline: 0.004 })
    vneck.rotation.z = Math.PI; vneck.position.set(0, 0.12, 0.135); vneck.scale.z = 0.3
    chest.add(vneck)
    for (const s of [-1, 1]) {
      const c = this.box(chest, 0.035, 0.27, 0.02, COL.black, 0.045 * s, 0.07, 0.142, { outline: 0.004 })
      c.rotation.z = -0.38 * s
      c.rotation.x = -0.08
    }
    // collar back
    const collarBack = this.mesh(new THREE.TorusGeometry(0.075, 0.018, 8, 18, Math.PI), COL.black, { outline: 0.004 })
    collarBack.rotation.set(Math.PI / 2, 0, Math.PI); collarBack.position.set(0, 0.2, -0.01)
    chest.add(collarBack)

    // ---- neck & head
    const neck = this.joint('neck', chest, 0, 0.21, 0)
    this.skinMat = new THREE.MeshPhysicalMaterial({ color: SKIN, emissive: SKIN, emissiveIntensity: 0.07, roughness: 0.62, sheen: 0.35, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xff9a86) })
    this.limb(neck, 0.12, 0.056, 0.062, COL.skin, { outline: 0, material: this.skinMat }).position.y = 0.1
    const head = this.joint('head', neck, 0, 0.065, 0)
    head.scale.setScalar(1.08)
    this.buildHead(head)

    // ---- arms
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? 1 : -1
      const sh = this.joint('sh' + side, chest, 0.2 * s, 0.12, 0)
      this.sphere(sh, 0.075, COL.tunic, 0, -0.01, 0)
      this.limb(sh, 0.28, 0.07, 0.062, COL.tunic)
      const el = this.joint('el' + side, sh, 0, -0.28, 0)
      this.sphere(el, 0.06, COL.tunic, 0, 0, 0, 1, 1, 1, { outline: 0.008 })
      this.limb(el, 0.11, 0.062, 0.056, COL.tunic)
      // red wrist wrap with black bands
      const wrap = this.limb(el, 0.15, 0.056, 0.048, COL.red, { outline: 0.008 })
      wrap.position.y = -0.1
      for (const yy of [-0.13, -0.18, -0.23]) {
        const band = this.mesh(new THREE.TorusGeometry(0.051, 0.008, 6, 16), COL.black, { outline: 0 })
        band.rotation.x = Math.PI / 2; band.position.y = yy
        el.add(band)
      }
      const wr = this.joint('wr' + side, el, 0, -0.25, 0)
      // articulated hand in a black fingerless glove
      this.hands = this.hands || {}
      this.hands[side] = new Hand(this, wr, s, { black: COL.black, skin: COL.skin })
    }

    // ---- legs
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? 1 : -1
      const hip = this.joint('hip' + side, hips, 0.095 * s, -0.04, 0)
      // baggy trousers: bulging thigh
      this.sphere(hip, 0.105, COL.pants, 0, -0.05, 0, 1, 1, 1, { outline: 0.01 })
      this.limb(hip, 0.44, 0.105, 0.098, COL.pants)
      const kn = this.joint('kn' + side, hip, 0, -0.44, 0)
      this.sphere(kn, 0.1, COL.pants, 0, 0, 0, 1, 1, 1, { outline: 0.01 })
      const shin = this.limb(kn, 0.3, 0.11, 0.085, COL.pants)
      shin.scale.set(1.05, 1, 1)
      // puffed cuff over the wrap
      this.sphere(kn, 0.09, COL.pants, 0, -0.3, 0, 1.05, 0.55, 1.05, { outline: 0.008 })
      // cream wrap
      const wrap = this.limb(kn, 0.08, 0.058, 0.055, COL.wrap, { outline: 0.007 })
      wrap.position.y = -0.31
      const an = this.joint('an' + side, kn, 0, -0.42, 0)
      buildBoot(this, an, { black: COL.black, sole: 0xf2e8da, red: COL.red })
    }
  }

  buildHead (head) {
    const R = HEAD_R
    const C = HEAD_C
    // ---- sculpted head with painted skin
    const headGeo = headGeometry()
    const skinMap = skinTexture()
    // a little self-illumination keeps the realistic skin as bright as the cel-shaded body
    this.faceMat = new THREE.MeshPhysicalMaterial({
      map: skinMap, emissive: 0xffffff, emissiveMap: skinMap, emissiveIntensity: 0.07,
      roughness: 0.58, sheen: 0.35, sheenRoughness: 0.55, sheenColor: new THREE.Color(0xff9a86)
    })
    const skull = new THREE.Mesh(headGeo, this.faceMat)
    skull.castShadow = true
    head.add(skull)

    // ---- ears: shell + rim + inner bowl
    for (const s of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(C.x + 0.86 * R * s, C.y - 0.08 * R, C.z - 0.06 * R)
      ear.rotation.set(0, 0.35 * s, -0.08 * s)
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 14), this.skinMat)
      shell.scale.set(0.38, 1, 0.68)
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.0042, 8, 24, Math.PI * 1.45), this.skinMat)
      rim.rotation.set(0, Math.PI / 2 * s, Math.PI * 0.42)
      rim.position.set(0.004 * s, 0.002, -0.001)
      rim.scale.set(1, 1.3, 0.8)
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), new THREE.MeshStandardMaterial({ color: 0xc98f7c, roughness: 0.7 }))
      bowl.scale.set(0.35, 1, 0.8)
      bowl.position.set(0.006 * s, -0.003, 0.002)
      ear.add(shell, rim, bowl)
      ear.traverse(o => { o.castShadow = true })
      head.add(ear)
    }

    // ---- eyes: eyeballs that look around, eyelids that blink
    const eyeMap = eyeTexture()
    const eyeMat = new THREE.MeshPhysicalMaterial({ map: eyeMap, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04 })
    const lashMat = new THREE.MeshStandardMaterial({ color: 0x1b1418, roughness: 0.6 })
    const re = EYE.r * R
    this.eyes = []
    for (const s of [-1, 1]) {
      const g = new THREE.Group()
      g.position.set(C.x + EYE.x * R * s, C.y + EYE.y * R, C.z + EYE.z * R)
      g.rotation.z = 0.07 * s // slight upward tilt at the outer corner
      const ball = new THREE.Mesh(new THREE.SphereGeometry(re, 40, 28), eyeMat)
      ball.rotation.order = 'YXZ'
      g.add(ball)
      // pink inner corner (caruncle)
      const car = new THREE.Mesh(new THREE.SphereGeometry(re * 0.22, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd98f8a, roughness: 0.4 }))
      car.position.set(-s * re * 0.86, -re * 0.05, re * 0.38)
      g.add(car)
      // lids: hemispheres slightly larger than the eyeball, tilted so the opening is almond-shaped
      const lidGeo = new THREE.SphereGeometry(re * 1.08, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2)
      const upper = new THREE.Group(); upper.rotation.order = 'XYZ'
      upper.add(new THREE.Mesh(lidGeo, this.skinMat))
      const lash = new THREE.Mesh(new THREE.TorusGeometry(re * 1.1, re * 0.075, 6, 40, Math.PI), lashMat)
      lash.rotation.x = Math.PI / 2
      lash.scale.set(1, 1, 1.4)
      upper.add(lash)
      // lid crease
      const crease = new THREE.Mesh(new THREE.TorusGeometry(re * 1.13, re * 0.035, 6, 40, Math.PI * 0.8), new THREE.MeshStandardMaterial({ color: 0xc8957f, roughness: 0.8 }))
      crease.rotation.set(Math.PI / 2 - 0.5, 0, Math.PI * 0.1)
      upper.add(crease)
      const lower = new THREE.Group()
      const lowMesh = new THREE.Mesh(lidGeo, this.skinMat)
      lowMesh.rotation.x = Math.PI
      lower.add(lowMesh)
      const lash2 = new THREE.Mesh(new THREE.TorusGeometry(re * 1.09, re * 0.035, 6, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0x6e4a48, roughness: 0.7 }))
      lash2.rotation.x = Math.PI / 2
      lower.add(lash2)
      g.add(upper, lower)
      head.add(g)
      this.eyes.push({ g, ball, upper, lower, side: s })
    }
    this.lid = { u: LID_POSES.determined[0], l: LID_POSES.determined[1] }
    this.expression = 'determined'
    this.blinkIn = 2 + Math.random() * 2
    this.blinkT = -1
    this.gaze = new THREE.Vector2()
    this.saccade = new THREE.Vector2()
    this.saccadeIn = 1

    // ---- hair: textured shell with a soft hairline, plus loose strands
    const { map, alpha } = hairTextures()
    this.hairMat = new THREE.MeshStandardMaterial({ map, alphaMap: alpha, transparent: true, alphaTest: 0.03, roughness: 0.66, metalness: 0.0 })
    const hair = new THREE.Mesh(hairGeometry(headGeo), this.hairMat)
    hair.castShadow = false // the shadow pass would ignore the hairline mask and darken the face
    head.add(hair)
    const strandMat = new THREE.MeshStandardMaterial({ color: 0x3a2f34, roughness: 0.5 })
    const strands = [
      // loose locks in front of the ears
      [[0.088, 0.15, 0.06], [0.098, 0.11, 0.07], [0.1, 0.065, 0.072], [0.097, 0.03, 0.068]],
      [[-0.088, 0.15, 0.06], [-0.098, 0.11, 0.07], [-0.1, 0.07, 0.072], [-0.096, 0.035, 0.068]]
    ]
    for (const pts of strands) {
      const m = new THREE.Mesh(taperTube(pts, 0.0019), strandMat)
      m.castShadow = true
      head.add(m)
    }
    // bun with red ribbon
    const bunMat = new THREE.MeshStandardMaterial({ map, roughness: 0.62 })
    this.hairPlainMat = bunMat
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.05, 28, 20), bunMat)
    bun.position.set(0, 0.228, -0.07); bun.scale.set(1, 0.85, 1)
    bun.castShadow = true
    head.add(bun)
    const ribbon = this.mesh(new THREE.TorusGeometry(0.046, 0.012, 8, 24), COL.red, { outline: 0.003 })
    ribbon.position.set(0, 0.205, -0.06); ribbon.rotation.x = Math.PI / 2 + 0.5
    head.add(ribbon)
    for (const s of [-1, 1]) {
      const bow = this.sphere(head, 0.02, COL.red, 0.03 * s, 0.218, -0.115, 1.4, 0.7, 0.5, { outline: 0.003 })
      bow.rotation.z = 0.5 * s
    }
    // braid anchor (the braid itself is a physics rope in world space)
    this.braidAnchor = new THREE.Object3D()
    this.braidAnchor.position.set(0, 0.075, -0.135)
    head.add(this.braidAnchor)
  }

  setExpression (expr) { this.expression = LID_POSES[expr] ? expr : 'determined' }

  // blink, expression, gaze toward the camera with small saccades
  updateFace (dt, camera) {
    if (!this.eyes) return
    this.blinkIn -= dt
    if (this.blinkIn <= 0 && this.blinkT < 0) { this.blinkT = 0; this.blinkIn = 2.2 + Math.random() * 3.5 }
    const target = LID_POSES[this.expression]
    let u = target[0]; let l = target[1]
    if (this.blinkT >= 0) {
      this.blinkT += dt
      const k = this.blinkT < 0.07 ? this.blinkT / 0.07 : Math.max(0, 1 - (this.blinkT - 0.07) / 0.1)
      u = u + (LID_POSES.closed[0] - u) * k
      if (this.blinkT > 0.17) this.blinkT = -1
      this.lid.u = u
    } else {
      this.lid.u += (u - this.lid.u) * Math.min(1, dt * 10)
    }
    this.lid.l += (l - this.lid.l) * Math.min(1, dt * 10)
    // gaze
    this.saccadeIn -= dt
    if (this.saccadeIn <= 0) {
      this.saccade.set((Math.random() - 0.5) * 0.12, (Math.random() - 0.5) * 0.08)
      this.saccadeIn = 0.6 + Math.random() * 1.8
    }
    const cam = new THREE.Vector3()
    camera.getWorldPosition(cam)
    for (const e of this.eyes) {
      const local = e.g.worldToLocal(cam.clone())
      const yaw = Math.max(-0.45, Math.min(0.45, Math.atan2(local.x, local.z))) + this.saccade.x
      const pitch = Math.max(-0.3, Math.min(0.3, -Math.atan2(local.y, Math.hypot(local.x, local.z)))) + this.saccade.y
      e.ball.rotation.y += (yaw - e.ball.rotation.y) * Math.min(1, dt * 18)
      e.ball.rotation.x += (pitch - e.ball.rotation.x) * Math.min(1, dt * 18)
      // upper lid follows the eye a little when looking up/down
      e.upper.rotation.x = this.lid.u + e.ball.rotation.x * 0.4
      e.lower.rotation.x = this.lid.l + Math.max(0, e.ball.rotation.x) * 0.2
    }
  }

  applyPose (p) {
    const j = this.j
    j.hips.position.set(p.hipsX || 0, 0.98 + (p.hipsY || 0), p.hipsZ || 0)
    j.hips.rotation.set(p.hipsRx || 0, 0, p.hipsRz || 0)
    this.root.rotation.y = p.rootRy || 0
    for (const name of JOINTS) {
      const v = p[name]
      j[name].rotation.set(v[0], v[1], v[2])
    }
  }
}

function clonePose (p) {
  const o = {}
  for (const k in p) o[k] = Array.isArray(p[k]) ? [...p[k]] : p[k]
  return o
}

// Simple verlet rope for the braid
class Braid {
  constructor (model, scene) {
    this.model = model
    this.n = 11
    this.seg = 0.052
    this.pts = []
    this.prev = []
    this.meshes = []
    const group = new THREE.Group()
    scene.add(group)
    this.group = group
    const start = new THREE.Vector3()
    model.braidAnchor.getWorldPosition(start)
    for (let i = 0; i < this.n; i++) {
      const p = start.clone().add(new THREE.Vector3(0, -i * this.seg, -0.02 * i))
      this.pts.push(p)
      this.prev.push(p.clone())
      const r = 0.042 - i * 0.0018
      const m = model.mesh(new THREE.SphereGeometry(r, 12, 10), COL.hair, { outline: 0.006 })
      m.scale.set(1.0, 1.25, 0.85)
      group.add(m)
      this.meshes.push(m)
    }
    // tassel with red tie
    this.tie = model.mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.025, 10), COL.red, { outline: 0.004 })
    this.tassel = model.mesh(new THREE.ConeGeometry(0.03, 0.12, 10), COL.hair, { outline: 0.005 })
    group.add(this.tie, this.tassel)
    this.tmp = new THREE.Vector3()
    this.colliders = [
      { j: 'head', off: new THREE.Vector3(0, 0.1, 0), r: 0.15 },
      { j: 'neck', off: new THREE.Vector3(0, 0.0, 0), r: 0.09 },
      { j: 'chest', off: new THREE.Vector3(0, 0.05, 0), r: 0.2 },
      { j: 'chest', off: new THREE.Vector3(0, -0.15, 0), r: 0.19 },
      { j: 'hips', off: new THREE.Vector3(0, 0, 0), r: 0.19 }
    ]
  }

  update (dt) {
    const a = this.tmp
    this.model.braidAnchor.getWorldPosition(a)
    this.pts[0].copy(a)
    this.prev[0].copy(a)
    const g = -9.8 * dt * dt
    for (let i = 1; i < this.n; i++) {
      const p = this.pts[i]; const q = this.prev[i]
      const vx = (p.x - q.x) * 0.96; const vy = (p.y - q.y) * 0.96; const vz = (p.z - q.z) * 0.96
      q.copy(p)
      p.x += vx; p.y += vy + g; p.z += vz - 0.0004 // slight backward drift (wind)
    }
    const cols = this.colliders.map(c => {
      const w = c.off.clone()
      this.model.j[c.j].localToWorld(w)
      return { c: w, r: c.r }
    })
    for (let it = 0; it < 6; it++) {
      for (let i = 1; i < this.n; i++) {
        const p0 = this.pts[i - 1]; const p1 = this.pts[i]
        const dx = p1.x - p0.x; const dy = p1.y - p0.y; const dz = p1.z - p0.z
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5
        const diff = (d - this.seg) / d
        if (i === 1) {
          p1.x -= dx * diff; p1.y -= dy * diff; p1.z -= dz * diff
        } else {
          p0.x += dx * diff * 0.5; p0.y += dy * diff * 0.5; p0.z += dz * diff * 0.5
          p1.x -= dx * diff * 0.5; p1.y -= dy * diff * 0.5; p1.z -= dz * diff * 0.5
        }
        for (const col of cols) {
          const ex = p1.x - col.c.x; const ey = p1.y - col.c.y; const ez = p1.z - col.c.z
          const e = Math.sqrt(ex * ex + ey * ey + ez * ez)
          if (e < col.r && e > 1e-5) {
            const k = (col.r - e) / e
            p1.x += ex * k; p1.y += ey * k; p1.z += ez * k
          }
        }
        if (p1.y < 0.03) p1.y = 0.03
      }
    }
    // place meshes, oriented along the rope
    const up = new THREE.Vector3(0, 1, 0)
    for (let i = 0; i < this.n; i++) {
      const m = this.meshes[i]
      m.position.copy(this.pts[i])
      const next = this.pts[Math.min(this.n - 1, i + 1)]
      const prev = this.pts[Math.max(0, i - 1)]
      const dir = prev.clone().sub(next).normalize()
      if (dir.lengthSq() > 0) m.quaternion.setFromUnitVectors(up, dir)
      // braid twist look
      m.rotateY(i % 2 ? 0.6 : -0.6)
    }
    const last = this.pts[this.n - 1]
    const pre = this.pts[this.n - 2]
    const dir = pre.clone().sub(last).normalize()
    this.tie.position.copy(last).addScaledVector(dir, -0.03)
    this.tie.quaternion.setFromUnitVectors(up, dir)
    this.tassel.position.copy(last).addScaledVector(dir, -0.09)
    this.tassel.quaternion.setFromUnitVectors(up, dir)
  }
}

function lerp (a, b, t) { return a + (b - a) * t }

export class HeroScene {
  constructor (canvas, { anim = 'idle', interactive = true, platform = true, petals = true, dark = false } = {}) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COARSE ? 1.5 : 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.0

    this.scene = new THREE.Scene()
    // soft studio environment for realistic ambient light and fabric sheen
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
    this.scene.environment = this.envTex
    this.scene.environmentIntensity = 0.38
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
    this.camera.position.set(0.9, 1.5, 5.3)

    this.hemi = new THREE.HemisphereLight(0xfff4ec, 0xb9c8e8, 0.35)
    this.scene.add(this.hemi)
    const sun = new THREE.DirectionalLight(0xfff3e6, 3.1)
    sun.position.set(2.5, 5, 3.5)
    sun.castShadow = true
    sun.shadow.mapSize.set(COARSE ? 1024 : 2048, COARSE ? 1024 : 2048)
    sun.shadow.radius = 4
    sun.shadow.normalBias = 0.02
    sun.shadow.camera.left = -2; sun.shadow.camera.right = 2
    sun.shadow.camera.top = 3; sun.shadow.camera.bottom = -1
    sun.shadow.bias = -0.0008
    this.scene.add(sun)
    this.sun = sun
    const rim = new THREE.DirectionalLight(0xffc6d9, 1.5)
    rim.position.set(-3, 2.5, -3)
    this.scene.add(rim)
    this.rim = rim

    this.model = new HeroModel()
    this.scene.add(this.model.root)

    if (platform) this.buildPlatform()
    if (petals) this.buildPetals()
    this.setDark(dark)

    this.model.root.updateMatrixWorld(true)
    this.braid = new Braid(this.model, this.scene)
    this.spring = new SpringPose()
    this.ik = new FootIK(this.model)
    this.guard = new BodyGuard(this.model)
    this.fx = new Effects(this.scene, this.model)
    this.fx.setDark(dark)
    this.look = new THREE.Vector2()
    this.groundY = 0.012

    if (interactive) {
      this.controls = new OrbitControls(this.camera, canvas)
      this.controls.target.set(0, 0.95, 0)
      this.controls.enablePan = false
      this.controls.enableDamping = true
      this.controls.minDistance = 2.6
      this.controls.maxDistance = 7
      this.controls.minPolarAngle = 0.5
      this.controls.maxPolarAngle = 1.62
      this.controls.update()
    } else {
      this.camera.lookAt(0, 0.95, 0)
    }

    this.clock = new THREE.Clock()
    this.time = 0
    this.circleAngle = 0
    this.play(anim)
    this.running = false
    this.loop = this.loop.bind(this)
  }

  buildPlatform () {
    const g = new THREE.Group()
    const toon = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 })
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.14, 48), toon(0xcfe7de))
    base.position.y = -0.07; base.receiveShadow = true
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.02, 48), toon(0xf6efe3))
    top.position.y = 0.0; top.receiveShadow = true
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.018, 8, 64), toon(0xe8786c))
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.012
    // yin-yang inlay
    const yy = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), new THREE.MeshStandardMaterial({ map: yinYangTexture(), roughness: 0.6, transparent: true }))
    yy.rotation.x = -Math.PI / 2; yy.position.y = 0.013; yy.receiveShadow = true
    g.add(base, top, ring, yy)
    this.platformMats = { base: base.material, top: top.material }
    this.scene.add(g)
    this.platform = g
  }

  buildPetals () {
    const N = 46
    const geo = new THREE.PlaneGeometry(0.05, 0.035)
    const mat = new THREE.MeshBasicMaterial({ color: 0xf7b7c8, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    const inst = new THREE.InstancedMesh(geo, mat, N)
    const colors = [0xf7b7c8, 0xfbd3e0, 0xffe0c2, 0xd9ccf3]
    this.petalData = []
    for (let i = 0; i < N; i++) {
      this.petalData.push({
        x: (Math.random() - 0.5) * 4, y: Math.random() * 3, z: (Math.random() - 0.5) * 3,
        s: 0.15 + Math.random() * 0.25, r: Math.random() * 6, w: 0.5 + Math.random()
      })
      inst.setColorAt(i, new THREE.Color(colors[i % colors.length]))
    }
    this.petals = inst
    this.scene.add(inst)
    this.dummy = new THREE.Object3D()
  }

  setDark (dark) {
    this.fx?.setDark(dark)
    this.dark = dark
    this.hemi.color.set(dark ? 0xd9d6ff : 0xfff4ec)
    this.hemi.groundColor.set(dark ? 0x3a3560 : 0xb9c8e8)
    this.hemi.intensity = dark ? 0.3 : 0.35
    this.sun.color.set(dark ? 0xe8e4ff : 0xfff3e6)
    this.sun.intensity = dark ? 2.6 : 3.1
    this.scene.environmentIntensity = dark ? 0.26 : 0.38
    if (this.rim) this.rim.color.set(dark ? 0xb9a8ff : 0xffc6d9)
    if (this.platformMats) {
      this.platformMats.base.color.set(dark ? 0x4a4f7a : 0xcfe7de)
      this.platformMats.top.color.set(dark ? 0x2f3253 : 0xf6efe3)
    }
  }

  // play several moves one after another (each for about one full cycle)
  playSequence (names, onStep, onDone) {
    const list = names.filter(n => ANIMS[n])
    if (!list.length) return
    this.seq = { list, i: -1, t: 0, dur: 0, onStep, onDone }
    this.nextInSequence()
  }

  stopSequence () { this.seq = null }

  nextInSequence () {
    const q = this.seq
    q.i++
    if (q.i >= q.list.length) { this.seq = null; this.play('idle'); q.onDone?.(); return }
    const name = q.list[q.i]
    const a = ANIMS[name]
    const cycle = a.frames.reduce((acc, f) => acc + f[1], 0)
    q.dur = a.loop ? (cycle < 1.6 ? cycle * 2 : cycle) + 0.2 : cycle + 0.35
    q.t = 0
    this.play(name)
    q.onStep?.(name, q.i)
  }

  play (name) {
    const a = ANIMS[name] || ANIMS.idle
    this.anim = a
    this.animName = name
    this.model.setExpression(expressionFor(name))
    const [hl, hr] = handsFor(name)
    this.model.hands.L.setShape(hl); this.model.hands.R.setShape(hr)
    this.frame = 0
    this.frameT = 0
    if (!a.walkCircle) this.circleAngle = 0
  }

  stepAnim (dt) {
    const a = this.anim
    this.frameT += dt
    let [poseName, hold, rate] = a.frames[this.frame]
    if (this.frameT > hold) {
      this.frameT = 0
      this.frame++
      if (this.frame >= a.frames.length) {
        if (a.loop) this.frame = 0
        else { this.play(a.next || 'idle'); return this.stepAnim(0) }
      }
      ;[poseName, hold, rate] = this.anim.frames[this.frame]
    }
    const target = POSES[poseName]
    const cur = this.model.current
    this.spring.step(cur, target, rate, Math.min(dt, 1 / 20))
    // breathing on top of any pose
    const br = Math.sin(this.time * 2.1) * 0.025
    const p = { ...cur, chest: [cur.chest[0] - br, cur.chest[1], cur.chest[2]], head: [cur.head[0] + br * 0.6, cur.head[1], cur.head[2]] }
    // a living body is never perfectly still: slow, tiny, uncorrelated drifts + shoulders rising with the breath
    const t = this.time
    const n = (f, ph) => Math.sin(t * f + ph) * 0.6 + Math.sin(t * f * 1.73 + ph * 2.3) * 0.4
    const calm = ['idle', 'stance', 'salute', 'wuji', 'breath', 'liftSky', 'taiji', 'pushHands', 'crane'].includes(this.animName)
    const A = calm ? 0.018 : 0.008
    p.spine = [p.spine[0] + A * 0.6 * n(0.9, 1), p.spine[1] + A * n(0.7, 2), p.spine[2] + A * 0.7 * n(0.8, 3)]
    p.neck = [p.neck[0] + A * 0.6 * n(1.1, 4), p.neck[1] + A * n(0.6, 5), p.neck[2]]
    p.shL = [p.shL[0], p.shL[1], p.shL[2] + br * 0.35 + A * 0.5 * n(1.3, 6)]
    p.shR = [p.shR[0], p.shR[1], p.shR[2] - br * 0.35 - A * 0.5 * n(1.2, 7)]
    if (a.walkCircle) {
      this.circleAngle += dt * 0.7
      const R = 0.55
      p.hipsX = Math.cos(this.circleAngle) * R - R
      p.hipsZ = Math.sin(this.circleAngle) * R
      p.rootRy = -this.circleAngle + Math.PI
    }
    this.model.applyPose(p)
    if (a.walkCircle) {
      // move root instead of hips so the whole body orbits
      this.model.root.position.set(p.hipsX, 0, p.hipsZ)
      this.model.j.hips.position.x = 0; this.model.j.hips.position.z = 0
    } else {
      this.model.root.position.set(0, 0, 0)
    }
    this.lookAtViewer(dt)
    this.groundFeet()
    // fighter's bounce in the guard stance (feet stay planted, knees absorb it)
    const bounceOn = this.animName === 'idle' || this.animName === 'stance'
    this.bounceW = (this.bounceW || 0) + ((bounceOn ? 1 : 0) - (this.bounceW || 0)) * Math.min(1, dt * 3)
    const bounce = -Math.abs(Math.sin(this.time * 3.1)) * 0.022 * this.bounceW
    this.balance(dt)
    const grounded = this.ik.update(Math.min(dt, 1 / 20), this.groundY, (pos, k = 1) => this.fx.dust(pos, k), bounce)
    levelFeet([this.model.j.anL, this.model.j.anR], grounded.map(g => (g ? 1 : 0)))
    this.guard.update(this.model.root)
  }

  // keep the centre of mass over the supporting foot (or between both feet)
  balance (dt) {
    const m = this.model
    const feet = this.ik.feet.filter(f => f.mode === 'locked')
    const target = this._balT || (this._balT = new THREE.Vector2())
    if (feet.length) {
      m.root.updateMatrixWorld(true)
      const hp = m.j.hips.getWorldPosition(new THREE.Vector3())
      const cp = m.j.chest.getWorldPosition(new THREE.Vector3())
      const hd = m.j.head.getWorldPosition(new THREE.Vector3())
      const comX = hp.x * 0.5 + cp.x * 0.35 + hd.x * 0.15
      const comZ = hp.z * 0.5 + cp.z * 0.35 + hd.z * 0.15
      let sx = 0; let sz = 0
      feet.forEach(f => { sx += f.lock.x; sz += f.lock.z })
      sx /= feet.length; sz /= feet.length
      const w = feet.length === 1 ? 0.9 : 0.25
      target.set((sx - comX) * w, (sz - comZ) * w)
      if (target.length() > 0.09) target.setLength(0.09)
    } else target.set(0, 0)
    // critically damped follow so weight shifts look deliberate, not snappy
    const b = this._bal || (this._bal = { x: 0, z: 0, vx: 0, vz: 0 })
    const om = 9; const h = Math.min(dt, 1 / 20)
    b.vx += (om * om * (target.x - b.x) - 2 * om * b.vx) * h; b.x += b.vx * h
    b.vz += (om * om * (target.y - b.z) - 2 * om * b.vz) * h; b.z += b.vz * h
    // world offset → root-local (the root may be turned)
    const ry = m.root.rotation.y
    const lx = b.x * Math.cos(ry) - b.z * Math.sin(ry)
    const lz = b.x * Math.sin(ry) + b.z * Math.cos(ry)
    m.j.hips.position.x += lx
    m.j.hips.position.z += lz
    m.root.updateMatrixWorld(true)
  }

  // the head turns a little toward the viewer, more in calm poses than in strikes
  lookAtViewer (dt) {
    const m = this.model
    const calm = ['idle', 'stance', 'salute', 'wuji', 'breath', 'liftSky'].includes(this.animName)
    const w = calm ? 0.55 : 0.18
    m.root.updateMatrixWorld(true)
    const cam = this.camera.getWorldPosition(new THREE.Vector3())
    const local = m.j.neck.worldToLocal(cam)
    const yaw = THREE.MathUtils.clamp(Math.atan2(local.x, local.z), -0.7, 0.7) * w
    const pitch = THREE.MathUtils.clamp(-Math.atan2(local.y - 0.12, Math.hypot(local.x, local.z)), -0.35, 0.35) * w * 0.6
    const k = Math.min(1, dt * 4)
    this.look.x += (yaw - this.look.x) * k
    this.look.y += (pitch - this.look.y) * k
    m.j.head.rotation.y += this.look.x
    m.j.head.rotation.x += this.look.y
  }

  // keep the soles on the floor: level grounded feet, then lift/lower the whole body
  groundFeet () {
    const m = this.model
    const root = m.root
    root.updateMatrixWorld(true)
    const v = this._v || (this._v = new THREE.Vector3())
    const soleMin = (an) => {
      let min = Infinity
      for (const sp of SOLE_POINTS) { v.set(sp[0], sp[1], sp[2]); an.localToWorld(v); if (v.y < min) min = v.y }
      return min
    }
    const feet = [m.j.anL, m.j.anR]
    const mins = feet.map(soleMin)
    const low = Math.min(...mins)
    const qp = this._qp || (this._qp = new THREE.Quaternion())
    const qd = this._qd || (this._qd = new THREE.Quaternion())
    const fwd = this._f || (this._f = new THREE.Vector3())
    const e = this._e || (this._e = new THREE.Euler())
    feet.forEach((an, i) => {
      const w = 1 - THREE.MathUtils.smoothstep(mins[i] - low, 0.025, 0.12)
      if (w <= 0) return
      an.getWorldQuaternion(qd)
      fwd.set(0, 0, 1).applyQuaternion(qd)
      if (Math.abs(fwd.y) > 0.9) return
      e.set(0, Math.atan2(fwd.x, fwd.z), 0)
      qd.setFromEuler(e) // desired: flat on the ground, same heading
      an.parent.getWorldQuaternion(qp)
      qd.premultiply(qp.invert())
      an.quaternion.slerp(qd, w)
    })
    root.updateMatrixWorld(true)
    const ground = Math.min(...feet.map(soleMin))
    const GROUND_Y = 0.012
    root.position.y += GROUND_Y - ground
    root.updateMatrixWorld(true)
  }

  stepPetals (dt) {
    if (!this.petals) return
    const d = this.dummy
    this.petalData.forEach((p, i) => {
      p.y -= dt * p.s
      p.x += Math.sin(this.time * p.w + i) * dt * 0.15 + dt * 0.05
      p.r += dt * p.w
      if (p.y < 0.02) { p.y = 3 + Math.random(); p.x = (Math.random() - 0.5) * 4 }
      d.position.set(p.x, p.y, p.z)
      d.rotation.set(p.r, p.r * 0.7, p.r * 0.3)
      d.updateMatrix()
      this.petals.setMatrixAt(i, d.matrix)
    })
    this.petals.instanceMatrix.needsUpdate = true
  }

  resize (w, h) {
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // keep the whole body in frame on tall (mobile) canvases
    this.camera.fov = w / h < 0.8 ? 38 : 30
    this.camera.updateProjectionMatrix()
  }

  update (dt) {
    this.time += dt
    if (this.seq) { this.seq.t += dt; if (this.seq.t >= this.seq.dur) this.nextInSequence() }
    this.stepAnim(dt)
    this.model.root.updateMatrixWorld(true)
    this.model.updateFace(dt, this.camera)
    this.model.hands.L.update(dt); this.model.hands.R.update(dt)
    const fastAnims = ['punch', 'kick', 'tiger', 'tigerRoar', 'beak', 'kata', 'bowPunch', 'horse', 'palmChange', 'drunkFall', 'sideKick', 'elbow', 'doublePalm', 'mantis', 'snake']
    this.fx.update(dt, this.camera.position, fastAnims.includes(this.animName))
    this.braid.update(Math.min(dt, 1 / 30))
    this.stepPetals(dt)
    if (this.controls) this.controls.update()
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
    this.fx?.dispose()
    this.envTex?.dispose()
    this.controls?.dispose()
    this.scene.traverse(o => {
      if (o.geometry) o.geometry.dispose()
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map?.dispose(); m.dispose() })
    })
    this.renderer.dispose()
  }
}

function yinYangTexture () {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const r = 120; const cx = 128; const cy = 128
  g.fillStyle = '#fbf3e8'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#3a3346'
  g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fill()
  g.beginPath(); g.arc(cx, cy - r / 2, r / 2, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#fbf3e8'; g.beginPath(); g.arc(cx, cy + r / 2, r / 2, 0, Math.PI * 2); g.fill()
  g.beginPath(); g.arc(cx, cy - r / 2, r / 7, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#3a3346'; g.beginPath(); g.arc(cx, cy + r / 2, r / 7, 0, Math.PI * 2); g.fill()
  g.strokeStyle = '#e8786c'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
