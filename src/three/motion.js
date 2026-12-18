// Motion layer for the hero: spring-driven joints, planted feet with two-bone leg IK
// and automatic stepping, a head that glances at the viewer, motion trails and dust.
import * as THREE from 'three'
import { SOLE_POINTS } from './limbs'

const _v = new THREE.Vector3()

// ------------------------------------------------------------------ springs
// Every channel of the pose follows its keyframe target like a damped spring:
// fast frames get a little overshoot (follow-through), slow ones settle smoothly.
export class SpringPose {
  constructor () { this.vel = {} }
  step (cur, target, rate, dt) {
    const omega = rate * 1.3
    const zeta = rate >= 10 ? 0.62 : rate >= 5 ? 0.82 : 1.0
    const n = Math.max(1, Math.ceil((dt * omega) / 0.2))
    const h = dt / n
    for (const key in target) {
      const tv = target[key]
      if (Array.isArray(tv)) {
        const cv = cur[key]
        const vv = this.vel[key] || (this.vel[key] = [0, 0, 0])
        for (let j = 0; j < 3; j++) {
          let x = cv[j]; let v = vv[j]
          for (let s = 0; s < n; s++) { v += (omega * omega * (tv[j] - x) - 2 * zeta * omega * v) * h; x += v * h }
          cv[j] = x; vv[j] = v
        }
      } else {
        let x = cur[key] || 0; let v = this.vel[key] || 0
        for (let s = 0; s < n; s++) { v += (omega * omega * (tv - x) - 2 * zeta * omega * v) * h; x += v * h }
        cur[key] = x; this.vel[key] = v
      }
    }
    // joint limits: elbows and knees never hyperextend, even when overshooting
    for (const k of ['elL', 'elR']) if (cur[k][0] > 0.02) { cur[k][0] = 0.02; this.vel[k] && (this.vel[k][0] = 0) }
    for (const k of ['knL', 'knR']) if (cur[k][0] < 0) { cur[k][0] = 0; this.vel[k] && (this.vel[k][0] = 0) }
  }
}

// ------------------------------------------------------------------ feet
export function soleMin (an) {
  let min = Infinity
  for (const sp of SOLE_POINTS) {
    _v.set(sp[0], sp[1], sp[2]); an.localToWorld(_v)
    if (_v.y < min) min = _v.y
  }
  return min
}

const THIGH = 0.44
const SHIN = 0.42

function solveLeg (hip, knee, T, tmp) {
  const { H, D, pole, Pp, thigh, X, Y, Z, m, qw, qp } = tmp
  hip.getWorldPosition(H)
  knee.getWorldQuaternion(qp)
  pole.set(0, 0, 1).applyQuaternion(qp) // current knee direction keeps the pose's character
  D.subVectors(T, H)
  const dist = Math.min(THIGH + SHIN - 0.002, Math.max(0.08, D.length()))
  D.normalize()
  const cosK = (THIGH * THIGH + SHIN * SHIN - dist * dist) / (2 * THIGH * SHIN)
  const bend = Math.PI - Math.acos(THREE.MathUtils.clamp(cosK, -1, 1))
  const alpha = Math.acos(THREE.MathUtils.clamp((THIGH * THIGH + dist * dist - SHIN * SHIN) / (2 * THIGH * dist), -1, 1))
  Pp.copy(pole).addScaledVector(D, -pole.dot(D))
  if (Pp.lengthSq() < 1e-6) Pp.set(0, 0, 1).addScaledVector(D, -D.z)
  Pp.normalize()
  thigh.copy(D).multiplyScalar(Math.cos(alpha)).addScaledVector(Pp, Math.sin(alpha))
  Y.copy(thigh).negate()
  Z.copy(Pp).addScaledVector(thigh, -Pp.dot(thigh)).normalize()
  X.crossVectors(Y, Z)
  m.makeBasis(X, Y, Z)
  qw.setFromRotationMatrix(m)
  hip.parent.getWorldQuaternion(qp)
  hip.quaternion.copy(qp.invert().multiply(qw))
  knee.rotation.set(bend, 0, 0)
}

// Planted feet: a foot that touches the floor stays where it is while the body moves.
// When the pose drifts too far away the foot lifts and steps to its new place.
export class FootIK {
  constructor (model) {
    this.m = model
    this.feet = ['L', 'R'].map(s => ({
      s, hip: model.j['hip' + s], knee: model.j['kn' + s], an: model.j['an' + s],
      mode: 'free', lock: new THREE.Vector3(), from: new THREE.Vector3(), cur: new THREE.Vector3(),
      t: 0, w: 0, air: 0
    }))
    this.tmp = {
      H: new THREE.Vector3(), D: new THREE.Vector3(), pole: new THREE.Vector3(), Pp: new THREE.Vector3(),
      thigh: new THREE.Vector3(), X: new THREE.Vector3(), Y: new THREE.Vector3(), Z: new THREE.Vector3(),
      m: new THREE.Matrix4(), qw: new THREE.Quaternion(), qp: new THREE.Quaternion()
    }
    this.P = new THREE.Vector3()
    this.T = new THREE.Vector3()
  }

  reset () { this.feet.forEach(f => { f.mode = 'free'; f.w = 0 }) }

  // returns true for every foot that is (nearly) on the floor, for the leveller.
  // `bounce` lowers the body after the pose has been measured, so planted knees absorb it.
  update (dt, ground, onLand, bounce = 0) {
    const root = this.m.root
    root.updateMatrixWorld(true)
    for (const f of this.feet) {
      f.an.getWorldPosition(f.pose || (f.pose = new THREE.Vector3()))
      f.h = soleMin(f.an) - ground
    }
    if (bounce) { root.position.y += bounce; root.updateMatrixWorld(true) }
    const res = []
    for (const f of this.feet) {
      const other = this.feet[f.s === 'L' ? 1 : 0]
      const P = f.pose; const h = f.h
      f.air = Math.max(f.air * Math.exp(-dt * 2), h)
      if (f.mode === 'free') {
        if (h < 0.02) {
          f.mode = 'locked'; f.lock.copy(P)
          if (f.air > 0.07) onLand?.(P)
          f.air = 0
        }
      } else if (f.mode === 'locked') {
        const drift = Math.hypot(f.lock.x - P.x, f.lock.z - P.z)
        if (h > 0.045) f.mode = 'free'
        else if ((drift > 0.12 && other.mode !== 'swing') || drift > 0.3) {
          f.mode = 'swing'; f.from.copy(f.lock); f.t = 0
        }
      } else if (f.mode === 'swing') {
        f.t += dt / 0.2
        if (f.t >= 1) { f.mode = 'locked'; f.lock.copy(P); onLand?.(P, 0.5) }
      }
      const wantW = f.mode === 'free' ? 0 : 1
      f.w += (wantW - f.w) * Math.min(1, dt * (wantW ? 30 : 12))
      if (f.mode === 'locked') f.cur.set(f.lock.x, P.y, f.lock.z)
      else if (f.mode === 'swing') {
        const e = f.t * f.t * (3 - 2 * f.t)
        f.cur.lerpVectors(f.from, P, e)
        f.cur.y = P.y + Math.sin(Math.PI * f.t) * 0.07
      }
      if (f.w > 0.001) {
        this.T.copy(P).lerp(f.cur, f.w)
        solveLeg(f.hip, f.knee, this.T, this.tmp)
        f.hip.updateMatrixWorld(true)
      } else if (bounce) {
        // free foot simply rides with the body
      }
      res.push(f.mode === 'locked' || (f.mode === 'swing' && (f.t < 0.15 || f.t > 0.85)))
    }
    return res
  }
}

// keep the feet flat on the floor (weights 0..1 per foot)
const _qd = new THREE.Quaternion(); const _qp = new THREE.Quaternion(); const _f = new THREE.Vector3(); const _e = new THREE.Euler()
export function levelFeet (feet, weights) {
  feet.forEach((an, i) => {
    const w = weights[i]
    if (w <= 0) return
    an.getWorldQuaternion(_qd)
    _f.set(0, 0, 1).applyQuaternion(_qd)
    if (Math.abs(_f.y) > 0.9) return
    _e.set(0, Math.atan2(_f.x, _f.z), 0)
    _qd.setFromEuler(_e)
    an.parent.getWorldQuaternion(_qp)
    _qd.premultiply(_qp.invert())
    an.quaternion.slerp(_qd, w)
    an.updateMatrixWorld(true)
  })
}

// ------------------------------------------------------------------ trails
function glowTexture () {
  const c = document.createElement('canvas'); c.width = c.height = 64
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(32, 32, 1, 32, 32, 31)
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

class Trail {
  constructor (scene, joint, offset, color, width) {
    this.joint = joint; this.offset = new THREE.Vector3(...offset); this.width = width
    this.N = 18
    this.pts = Array.from({ length: this.N }, () => new THREE.Vector3())
    this.spd = new Float32Array(this.N)
    this.init = false
    const geo = new THREE.BufferGeometry()
    this.pos = new Float32Array(this.N * 2 * 3)
    this.col = new Float32Array(this.N * 2 * 4)
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4))
    const idx = []
    for (let i = 0; i < this.N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    geo.setIndex(idx)
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending
    }))
    this.mesh.frustumCulled = false
    this.color = new THREE.Color(color)
    scene.add(this.mesh)
  }

  update (dt, camPos, enabled) {
    const p = _v.copy(this.offset)
    this.joint.localToWorld(p)
    if (!this.init) { this.pts.forEach(q => q.copy(p)); this.init = true }
    const speed = p.distanceTo(this.pts[0]) / Math.max(dt, 1e-3)
    for (let i = this.N - 1; i > 0; i--) { this.pts[i].copy(this.pts[i - 1]); this.spd[i] = this.spd[i - 1] }
    this.pts[0].copy(p)
    this.spd[0] = enabled ? THREE.MathUtils.smoothstep(speed, 1.6, 4.5) : 0
    const side = new THREE.Vector3(); const dir = new THREE.Vector3(); const view = new THREE.Vector3()
    for (let i = 0; i < this.N; i++) {
      const a = this.pts[i]; const b = this.pts[Math.min(this.N - 1, i + 1)]
      dir.subVectors(a, b); if (dir.lengthSq() < 1e-8) dir.set(0, 1, 0)
      view.subVectors(camPos, a)
      side.crossVectors(dir, view).normalize()
      const k = 1 - i / (this.N - 1)
      const w = this.width * k
      this.pos.set([a.x + side.x * w, a.y + side.y * w, a.z + side.z * w, a.x - side.x * w, a.y - side.y * w, a.z - side.z * w], i * 6)
      const alpha = this.spd[i] * k * 0.75
      const c = this.color
      this.col.set([c.r, c.g, c.b, alpha, c.r, c.g, c.b, alpha], i * 8)
    }
    this.mesh.geometry.attributes.position.needsUpdate = true
    this.mesh.geometry.attributes.color.needsUpdate = true
  }

  dispose () { this.mesh.geometry.dispose(); this.mesh.material.dispose() }
}

export class Effects {
  constructor (scene, model) {
    const j = model.j
    this.trails = [
      new Trail(scene, j.wrL, [0, -0.07, 0], 0xffc9a8, 0.035),
      new Trail(scene, j.wrR, [0, -0.07, 0], 0xffc9a8, 0.035),
      new Trail(scene, j.anL, [0, -0.04, 0.16], 0xf5b8d0, 0.045),
      new Trail(scene, j.anR, [0, -0.04, 0.16], 0xf5b8d0, 0.045)
    ]
    const tex = glowTexture()
    this.puffs = Array.from({ length: 14 }, () => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xf3e3d3, transparent: true, depthWrite: false, opacity: 0 }))
      s.visible = false; s.userData = { life: 0, v: new THREE.Vector3() }
      scene.add(s)
      return s
    })
    this.next = 0
  }

  dust (pos, strength = 1) {
    for (let k = 0; k < 4; k++) {
      const s = this.puffs[this.next]; this.next = (this.next + 1) % this.puffs.length
      const a = Math.random() * Math.PI * 2
      s.position.set(pos.x + Math.cos(a) * 0.05, 0.03, pos.z + Math.sin(a) * 0.05)
      s.userData.v.set(Math.cos(a) * 0.35 * strength, 0.12 + Math.random() * 0.1, Math.sin(a) * 0.35 * strength)
      s.userData.life = 1
      s.userData.size = 0.12 + Math.random() * 0.08
      s.visible = true
    }
  }

  update (dt, camPos, trailsOn) {
    this.trails.forEach(t => t.update(dt, camPos, trailsOn))
    for (const s of this.puffs) {
      if (!s.visible) continue
      const u = s.userData
      u.life -= dt * 1.6
      if (u.life <= 0) { s.visible = false; continue }
      s.position.addScaledVector(u.v, dt)
      u.v.multiplyScalar(Math.exp(-dt * 3))
      const sz = u.size * (1 + (1 - u.life) * 2.2)
      s.scale.set(sz, sz * 0.6, 1)
      s.material.opacity = u.life * 0.55
    }
  }

  setDark (dark) { this.puffs.forEach(p => p.material.color.set(dark ? 0x9b97c8 : 0xf3e3d3)) }
  dispose () { this.trails.forEach(t => t.dispose()) }
}

// ------------------------------------------------------------------ self-collision guard
// After legs are solved, arms that would pass through a leg, the torso or the head are
// nudged out by turning the shoulder (a few small iterations, no visible popping).
const _a = new THREE.Vector3(); const _b = new THREE.Vector3(); const _p = new THREE.Vector3()
const _c = new THREE.Vector3(); const _s = new THREE.Vector3(); const _n = new THREE.Vector3()
const _q = new THREE.Quaternion(); const _qs = new THREE.Quaternion(); const _qpar = new THREE.Quaternion()
const _v1 = new THREE.Vector3(); const _v2 = new THREE.Vector3()

function closestOnSeg (p, a, b, out) {
  _c.subVectors(b, a)
  const t = Math.max(0, Math.min(1, _c.dot(_v1.subVectors(p, a)) / _c.lengthSq()))
  return out.copy(a).addScaledVector(_c, t)
}

export class BodyGuard {
  constructor (model) {
    const j = model.j
    this.j = j
    const P = (joint, x = 0, y = 0, z = 0) => ({ joint, o: new THREE.Vector3(x, y, z) })
    this.caps = []
    for (const S of ['L', 'R']) {
      this.caps.push({ a: P(j['hip' + S]), b: P(j['kn' + S]), r: 0.108, leg: S })
      this.caps.push({ a: P(j['kn' + S]), b: P(j['an' + S]), r: 0.098, leg: S })
      this.caps.push({ a: P(j['an' + S], 0, -0.04, -0.04), b: P(j['an' + S], 0, -0.04, 0.18), r: 0.056, leg: S })
    }
    this.caps.push({ a: P(j.spine, 0, -0.05, 0), b: P(j.chest, 0, 0.1, 0), r: 0.12, torso: true })
    this.caps.push({ a: P(j.head, 0, 0.06, 0), b: P(j.head, 0, 0.14, 0), r: 0.11 })
    this.arms = ['L', 'R'].map(S => ({
      sh: j['sh' + S],
      pts: [
        { p: P(j['el' + S]), r: 0.058, elbow: true },
        { p: P(j['el' + S], 0, -0.12, 0), r: 0.052 },
        { p: P(j['wr' + S]), r: 0.048 },
        { p: P(j['wr' + S], 0, -0.06, 0), r: 0.046 }
      ]
    }))
    this.cache = new Map()
  }

  world (ref, out) { return ref.joint.localToWorld(out.copy(ref.o)) }

  update (root) {
    root.updateMatrixWorld(true)
    for (const arm of this.arms) {
      for (let it = 0; it < 3; it++) {
        let worst = 0; let wp = null
        for (const pt of arm.pts) {
          this.world(pt.p, _p)
          for (const cap of this.caps) {
            if (cap.torso && pt.elbow) continue
            this.world(cap.a, _a); this.world(cap.b, _b)
            closestOnSeg(_p, _a, _b, _s)
            const d = _p.distanceTo(_s)
            const depth = cap.r + pt.r - d
            if (depth > worst) { worst = depth; wp = pt; _n.subVectors(_p, _s).normalize(); if (d < 1e-5) _n.set(0, 1, 0) }
          }
        }
        if (!wp || worst < 0.004) break
        // turn the shoulder so the offending point moves out along the contact normal
        arm.sh.getWorldPosition(_a)
        this.world(wp.p, _p)
        _v1.subVectors(_p, _a).normalize()
        _v2.copy(_p).addScaledVector(_n, worst + 0.006).sub(_a).normalize()
        _q.setFromUnitVectors(_v1, _v2)
        arm.sh.getWorldQuaternion(_qs)
        _qs.premultiply(_q)
        arm.sh.parent.getWorldQuaternion(_qpar)
        arm.sh.quaternion.copy(_qpar.invert().multiply(_qs))
        arm.sh.updateMatrixWorld(true)
      }
    }
  }
}
