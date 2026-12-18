// Articulated hands (fingerless gloves, 14 finger joints per hand with shapes:
// fist, palm, claw, beak, cup, relaxed) and soft cloth kung fu boots.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// [mcp, pip, dip] curl per finger (index, middle, ring, pinky), spread, thumb [baseX, baseZ, mid, tip]
export const HAND_SHAPES = {
  fist: { f: [[1.5, 1.7, 1.05], [1.55, 1.75, 1.05], [1.55, 1.75, 1.05], [1.5, 1.7, 1.0]], spread: 0, thumb: [-0.25, 1.05, 0.55, 0.35] },
  palm: { f: [[0.06, 0.05, 0.03], [0.05, 0.05, 0.03], [0.06, 0.05, 0.03], [0.08, 0.06, 0.04]], spread: 0.02, thumb: [-0.55, 0.2, 0.1, 0.05] },
  relaxed: { f: [[0.3, 0.45, 0.3], [0.35, 0.5, 0.32], [0.4, 0.55, 0.35], [0.45, 0.6, 0.38]], spread: 0.05, thumb: [-0.55, 0.35, 0.2, 0.15] },
  claw: { f: [[0.45, 1.15, 0.95], [0.45, 1.2, 0.95], [0.45, 1.2, 0.95], [0.45, 1.15, 0.9]], spread: 0.16, thumb: [-0.95, 0.45, 0.6, 0.55] },
  beak: { f: [[0.95, 0.3, 0.15], [1.0, 0.3, 0.15], [1.0, 0.3, 0.15], [0.95, 0.3, 0.15]], spread: -0.1, thumb: [-0.35, 1.0, 0.35, 0.15] },
  hook: { f: [[0.55, 1.35, 1.0], [0.6, 1.4, 1.0], [1.4, 1.65, 1.0], [1.4, 1.6, 1.0]], spread: -0.04, thumb: [-0.4, 0.95, 0.6, 0.5] },
  cup: { f: [[0.75, 1.05, 0.75], [1.5, 1.7, 1.0], [1.5, 1.7, 1.0], [1.45, 1.65, 1.0]], spread: 0.02, thumb: [-0.45, 0.8, 0.5, 0.45] }
}

export function handsFor (anim) {
  const m = {
    salute: ['palm', 'fist'],
    crane: ['beak', 'beak'],
    wings: ['palm', 'palm'],
    beak: ['palm', 'beak'],
    taiji: ['palm', 'palm'],
    pushHands: ['palm', 'palm'],
    liftSky: ['palm', 'palm'],
    breath: ['relaxed', 'relaxed'],
    wuji: ['relaxed', 'relaxed'],
    tiger: ['claw', 'claw'],
    tigerRoar: ['claw', 'claw'],
    cat: ['claw', 'claw'],
    drunken: ['relaxed', 'cup'],
    cup: ['relaxed', 'cup'],
    drunkFall: ['relaxed', 'cup'],
    bagua: ['palm', 'palm'],
    palmChange: ['palm', 'palm'],
    dropStance: ['beak', 'palm'],
    doublePalm: ['palm', 'palm'],
    mantis: ['hook', 'hook'],
    snake: ['palm', 'palm']
  }
  return m[anim] || ['fist', 'fist']
}

const FINGERS = [
  // z offset, segment lengths, radius
  { z: 0.026, len: [0.042, 0.026, 0.021], r: 0.0083 },
  { z: 0.0088, len: [0.046, 0.029, 0.022], r: 0.0086 },
  { z: -0.0088, len: [0.043, 0.027, 0.021], r: 0.0081 },
  { z: -0.025, len: [0.034, 0.021, 0.018], r: 0.0072 }
]
const SPREAD_K = [1.4, 0.45, -0.45, -1.4]

function capsule (len, r) {
  const g = new THREE.CapsuleGeometry(r, Math.max(0.001, len - r * 0.6), 4, 10)
  g.translate(0, -len / 2, 0)
  return g
}

export class Hand {
  // model: HeroModel (for materials/outline helper), wr: wrist joint, s: +1 left / -1 right
  constructor (model, wr, s, colors) {
    this.s = s
    const glove = colors.black; const skin = colors.skin
    const palm = model.mesh(new RoundedBoxGeometry(0.034, 0.088, 0.078, 3, 0.014), glove, { outline: 0.004 })
    palm.position.set(-s * 0.002, -0.046, 0.002)
    wr.add(palm)
    // knuckle pad, slightly rounded toward the fingers
    const knuck = model.mesh(new THREE.CapsuleGeometry(0.014, 0.05, 4, 10), glove, { outline: 0.004 })
    knuck.rotation.x = Math.PI / 2
    knuck.position.set(-s * 0.002, -0.084, 0.001)
    wr.add(knuck)
    this.fingers = FINGERS.map((f) => {
      const joints = []
      let parent = wr
      let y = -0.088
      for (let k = 0; k < 3; k++) {
        const j = new THREE.Group()
        j.position.set(k === 0 ? -s * 0.002 : 0, k === 0 ? y : -f.len[k - 1], k === 0 ? f.z : 0)
        parent.add(j)
        const seg = model.mesh(capsule(f.len[k], f.r * (1 - k * 0.07)), skin, { outline: 0.0024 })
        j.add(seg)
        joints.push(j)
        parent = j
        y = 0
      }
      return joints
    })
    // thumb: base sits on the palm side, angled forward
    const t0 = new THREE.Group()
    t0.position.set(-s * 0.012, -0.022, 0.03)
    wr.add(t0)
    t0.add(model.mesh(capsule(0.034, 0.013), glove, { outline: 0.004 }))
    const t1 = new THREE.Group(); t1.position.y = -0.034; t0.add(t1)
    t1.add(model.mesh(capsule(0.029, 0.0098), skin, { outline: 0.0024 }))
    const t2 = new THREE.Group(); t2.position.y = -0.028; t1.add(t2)
    t2.add(model.mesh(capsule(0.024, 0.009), skin, { outline: 0.0024 }))
    this.thumb = [t0, t1, t2]
    this.cur = JSON.parse(JSON.stringify(HAND_SHAPES.relaxed))
    this.target = 'relaxed'
    this.apply()
  }

  setShape (name) { this.target = HAND_SHAPES[name] ? name : 'fist' }

  update (dt) {
    const tgt = HAND_SHAPES[this.target]
    const k = 1 - Math.exp(-14 * dt)
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) this.cur.f[i][j] += (tgt.f[i][j] - this.cur.f[i][j]) * k
    this.cur.spread += (tgt.spread - this.cur.spread) * k
    for (let j = 0; j < 4; j++) this.cur.thumb[j] += (tgt.thumb[j] - this.cur.thumb[j]) * k
    this.apply()
  }

  apply () {
    const s = this.s
    this.fingers.forEach((joints, i) => {
      joints.forEach((jn, k) => {
        // curl toward the palm (the palm faces -s·x)
        jn.rotation.set(k === 0 ? -this.cur.spread * SPREAD_K[i] : 0, 0, -s * this.cur.f[i][k])
      })
    })
    const [bx, bz, mid, tip] = this.cur.thumb
    this.thumb[0].rotation.set(bx, 0, -s * bz * 0.8)
    this.thumb[1].rotation.set(0, 0, -s * mid)
    this.thumb[2].rotation.set(0, 0, -s * tip)
  }
}

// ---------------------------------------------------------------- boots
function shoeUpper () {
  let g = new THREE.SphereGeometry(1, 40, 24)
  g.deleteAttribute('uv'); g.deleteAttribute('normal')
  g = mergeVertices(g)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) * 0.054; let y = p.getY(i) * 0.05; let z = p.getZ(i) * 0.138
    // flat sole, tapered rounded toe, raised instep toward the ankle
    if (y < -0.03) y = -0.03 + (y + 0.03) * 0.15
    if (z > 0.06) x *= 1 - (z - 0.06) * 1.6
    if (z > 0.08 && y > 0) y *= 1 - (z - 0.08) * 3.2
    if (y > 0) y += 0.026 * Math.exp(-(((z + 0.02) / 0.07) ** 2))
    p.setXYZ(i, x, y - 0.035, z + 0.062)
  }
  g.computeVertexNormals()
  return g
}

function soleGeometry () {
  const s = new THREE.Shape()
  // foot outline in (x, z): rounded heel, wider ball, rounded toe
  const pts = []
  for (let a = 0; a <= 64; a++) {
    const t = (a / 64) * Math.PI * 2
    const z = Math.sin(t) // -1 heel … 1 toe
    const wide = 0.049 + 0.008 * Math.exp(-(((z - 0.45) / 0.4) ** 2)) - 0.006 * Math.max(0, -z)
    const x = Math.cos(t) * wide * (z > 0.75 ? 1 - (z - 0.75) * 1.4 : 1)
    pts.push(new THREE.Vector2(x, 0.062 + z * 0.143))
  }
  s.setFromPoints(pts)
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 32 })
  g.rotateX(Math.PI / 2) // extrude downward along -y, outline in x/z
  return g
}

// sole sample points (ankle-local) for ground contact
export const SOLE_POINTS = [
  [0, -0.09, -0.075], [0.04, -0.09, -0.045], [-0.04, -0.09, -0.045],
  [0.052, -0.09, 0.12], [-0.052, -0.09, 0.12], [0, -0.09, 0.2]
]

export function buildBoot (model, an, colors) {
  const upper = model.mesh(shoeUpper(), colors.black, { outline: 0.006 })
  an.add(upper)
  const sole = model.mesh(soleGeometry(), colors.sole, { outline: 0.004 })
  sole.position.y = -0.07
  an.add(sole)
  // boot shaft with a soft rolled top
  const shaft = model.mesh(new THREE.CylinderGeometry(0.058, 0.056, 0.11, 20), colors.black, { outline: 0.006 })
  shaft.position.y = 0.035
  an.add(shaft)
  const rim = model.mesh(new THREE.TorusGeometry(0.058, 0.007, 8, 24), colors.black, { outline: 0.003 })
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.09
  an.add(rim)
  // red laces criss-crossing the front of the shaft and instep
  const laceMat = model.mat(colors.red)
  for (let k = 0; k < 4; k++) {
    for (const r of [-0.55, 0.55]) {
      const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.0035, 0.05, 3, 6), laceMat)
      const y = 0.07 - k * 0.032
      const zz = k < 3 ? 0.058 : 0.068
      l.position.set(0, y, zz)
      l.rotation.set(k < 3 ? 0 : -0.5, 0, Math.PI / 2 + r)
      an.add(l)
    }
  }
  // small bow at the top
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.003, 6, 12), laceMat)
    b.position.set(0.011 * s, 0.088, 0.06); b.rotation.set(0, 0.3 * s, 0.6 * s)
    an.add(b)
  }
}
