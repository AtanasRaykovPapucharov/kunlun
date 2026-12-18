// Procedural Chinese painting on aged silk, after the court "blue-green" landscapes
// (青绿山水: mineral green hills with ink contours, hemp-fibre strokes and moss dots),
// Ma Yuan's pines and scholars, and free-brush (写意) plum and rock.
// paint(scene, cfg, uid) returns the inner SVG markup for a 800 × 320 picture.

const W = 800
const H = 320
const INK = '#2a2620'
const C = {
  green: '#5d8a63', jade: '#4f7f72', azure: '#6d8ea6', ochre: '#c29a5c', ochreL: '#d8b97f',
  red: '#b93a2b', white: '#f5efe1', slate: '#3e4a52', trunk: '#6b5238', needle: '#22352b',
  willow: '#8aa364', moss: '#2e4a38', peach: '#e48e74', blossom: '#e2463a'
}

const f = n => Math.round(n * 10) / 10
function rng (seed) {
  let s = (seed % 2147483646) + 1
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}

// smooth path through points (Catmull-Rom → cubic Bézier)
function smooth (pts, close = true) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]; const p1 = pts[i]; const p2 = pts[i + 1]; const p3 = pts[i + 2] || p2
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return close ? d + ' Z' : d
}

export function paint (scene, cfg, uid) {
  const r = rng([...scene].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 100000)
  const motif = cfg.motif
  const night = cfg.night
  const snow = cfg.snow
  const autumn = cfg.autumn
  const id = n => `url(#${uid}${n})`
  const out = []
  const lights = []
  let push = s => out.push(s)

  // ------------------------------------------------------------- elements
  function farRange (base, h, color, op, step = 28) {
    const pts = [[-20, base + 40], [-20, base]]
    for (let x = -10; x <= W + 20; x += step * (0.6 + r() * 0.8)) pts.push([x, base - h * (0.25 + r() * 0.75)])
    pts.push([W + 20, base], [W + 20, base + 40])
    push(`<path d="${smooth(pts)}" fill="${color}" fill-opacity="${op}" filter="${id('soft')}"/>`)
  }

  // a blue-green mountain made of rounded lobes, with contour, hemp-fibre texture and moss dots
  function mountain (cx, base, w, h, o = {}) {
    const n = o.lobes || (3 + Math.floor(r() * 3))
    const tops = []
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1)
      const x = cx - w / 2 + w * (0.12 + t * 0.76) + (r() - 0.5) * w * 0.08
      const peak = 1 - Math.abs(t - (o.peakAt ?? 0.55)) * 1.3
      tops.push([x, base - h * Math.max(0.35, peak) * (0.85 + r() * 0.2)])
    }
    const pts = [[cx - w / 2 - 30, base + 30], [cx - w / 2, base]]
    tops.forEach((tp, i) => {
      if (i) {
        const pv = tops[i - 1]
        pts.push([(pv[0] + tp[0]) / 2, Math.max(pv[1], tp[1]) + h * (0.12 + r() * 0.12)])
      }
      pts.push([tp[0] - 9, tp[1] + 3], [tp[0] + 9, tp[1] + 3])
    })
    pts.push([cx + w / 2, base], [cx + w / 2 + 30, base + 30])
    const d = smooth(pts)
    const grad = snow ? 'gs' : o.far ? 'gf' : 'gm'
    push(`<g filter="${id('ink')}"><path d="${d}" fill="${id(grad)}"/>`)
    push(`<path d="${d}" fill="none" stroke="${INK}" stroke-opacity="${o.far ? 0.35 : 0.7}" stroke-width="${o.far ? 0.8 : 1.3}"/>`)
    // inner ridges: smaller nested lobes inside each crest, as the court painters layered them
    if (!o.far) {
      tops.forEach(([x, y]) => {
        for (let j = 0; j < 2; j++) {
          const ox = x + (j ? 1 : -1) * (12 + r() * 14); const oy = y + h * (0.18 + r() * 0.15)
          const rw = 14 + r() * 16
          push(`<path d="M${f(ox - rw)} ${f(oy + rw * 0.9)} C${f(ox - rw * 0.6)} ${f(oy)} ${f(ox + rw * 0.6)} ${f(oy)} ${f(ox + rw)} ${f(oy + rw * 0.9)}" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="0.9"/>`)
          for (let k = 0; k < 5; k++) push(`<ellipse cx="${f(ox + (r() - 0.5) * rw * 1.4)}" cy="${f(oy + 2 + r() * 3)}" rx="1.2" ry="0.9" fill="${snow ? INK : C.moss}" fill-opacity="0.7"/>`)
        }
      })
    }
    // hemp-fibre strokes (披麻皴) running down from each crest
    tops.forEach(([x, y]) => {
      const k = o.far ? 3 : 6
      for (let j = 0; j < k; j++) {
        const side = j % 2 ? 1 : -1
        const sx = x + side * (2 + r() * 10); const sy = y + 5 + r() * 6
        const len = h * (0.3 + r() * 0.35)
        push(`<path d="M${f(sx)} ${f(sy)} q${f(side * (6 + r() * 10))} ${f(len * 0.5)} ${f(side * (14 + r() * 22))} ${f(len)}" fill="none" stroke="${INK}" stroke-opacity="${o.far ? 0.15 : 0.28}" stroke-width="0.8"/>`)
      }
    })
    push('</g>')
    // moss dots (苔点) and tiny ridge trees along the crests
    if (!o.far) {
      tops.forEach(([x, y]) => {
        for (let j = 0; j < 9; j++) {
          const dx = (r() - 0.5) * 34
          const yy = y + 4 + dx * dx * 0.02 + r() * 3
          push(`<ellipse cx="${f(x + dx)}" cy="${f(yy)}" rx="${f(1 + r() * 1.3)}" ry="${f(0.8 + r())}" fill="${snow ? INK : C.moss}" fill-opacity="${0.55 + r() * 0.35}"/>`)
        }
        for (let j = 0; j < 3; j++) {
          const tx = x + (r() - 0.5) * 26; const ty = y + 6 + r() * 6
          push(`<path d="M${f(tx)} ${f(ty)} v-7" stroke="${INK}" stroke-width="0.6" stroke-opacity="0.6"/><ellipse cx="${f(tx)}" cy="${f(ty - 7)}" rx="2.2" ry="3" fill="${C.moss}" fill-opacity="0.7"/>`)
        }
      })
    }
    return tops
  }

  function mist (x, y, rx, ry, op = 0.9) {
    push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${id('silkc')}" fill-opacity="${op}" filter="${id('mist')}"/>`)
  }

  function ripples (y0, y1, n = 10, x0 = 0, x1 = W) {
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0); const y = y0 + r() * (y1 - y0)
      push(`<path d="M${f(x)} ${f(y)} q8 -2 16 0 t16 0" fill="none" stroke="${INK}" stroke-opacity="0.16" stroke-width="0.7"/>`)
    }
  }

  function bank (pts, color = 'gb') {
    const d = smooth(pts)
    push(`<g filter="${id('ink')}"><path d="${d}" fill="${id(color)}"/><path d="${smooth(pts, false)}" fill="none" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.1"/></g>`)
    for (let i = 0; i < 14; i++) {
      const p = pts[1 + Math.floor(r() * (pts.length - 2))]
      push(`<ellipse cx="${f(p[0] + (r() - 0.5) * 30)}" cy="${f(p[1] + 2 + r() * 4)}" rx="1.4" ry="1" fill="${C.moss}" fill-opacity="0.7"/>`)
    }
  }

  // Ma Yuan pine: leaning trunk with bark rings, needle wheels in dark ink
  function pine (x, y, s, lean = 0.4, height = 120) {
    const pts = []
    for (let i = 0; i <= 6; i++) {
      const t = i / 6
      pts.push([x + Math.sin(t * 2.6) * 18 * s + lean * height * t * s, y - height * t * s])
    }
    const d = smooth(pts, false)
    push(`<g filter="${id('ink')}"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${f(10 * s)}" stroke-linecap="round"/>`)
    push(`<path d="${d}" fill="none" stroke="${C.trunk}" stroke-width="${f(7.5 * s)}" stroke-linecap="round"/>`)
    for (let i = 1; i < 6; i++) {
      const [px, py] = pts[i]
      push(`<path d="M${f(px - 3 * s)} ${f(py)} q${f(3 * s)} ${f(-3 * s)} ${f(6 * s)} 0" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="0.8"/>`)
    }
    const clusters = []
    for (let i = 2; i <= 6; i++) {
      const [px, py] = pts[i]
      const dir = i % 2 ? 1 : -1
      const len = (30 + r() * 30) * s * (i === 6 ? 0.6 : 1)
      const ex = px + dir * len; const ey = py - 6 * s + (r() - 0.5) * 10 * s
      push(`<path d="M${f(px)} ${f(py)} q${f(dir * len * 0.5)} ${f(-10 * s)} ${f(ex - px)} ${f(ey - py)}" fill="none" stroke="${INK}" stroke-width="${f(2.4 * s)}" stroke-linecap="round"/>`)
      clusters.push([ex, ey], [px + dir * len * 0.5, py - 8 * s])
    }
    clusters.push(pts[6])
    push('</g>')
    clusters.forEach(([cx, cy]) => needles(cx, cy, (13 + r() * 6) * s))
  }

  function needles (cx, cy, R) {
    push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(R * 1.05)}" ry="${f(R * 0.42)}" fill="${C.needle}" fill-opacity="${night ? 0.5 : 0.3}"/>`)
    let d = ''
    for (let row = 0; row < 2; row++) {
      const oy = cy + row * R * 0.22; const rr = R * (row ? 0.85 : 1)
      for (let a = 0; a < 15; a++) {
        const ang = Math.PI * (1.04 + a / 14 * 0.92)
        d += `M${f(cx)} ${f(oy + R * 0.1)} L${f(cx + Math.cos(ang) * rr)} ${f(oy + Math.sin(ang) * rr * 0.55)} `
      }
    }
    push(`<path d="${d}" stroke="${C.needle}" stroke-width="0.8" stroke-opacity="0.85"/>`)
  }

  function willow (x, y, s) {
    push(`<path d="M${f(x)} ${f(y)} q${f(-4 * s)} ${f(-26 * s)} ${f(6 * s)} ${f(-52 * s)}" fill="none" stroke="${INK}" stroke-width="${f(5 * s)}" stroke-linecap="round"/>`)
    push(`<path d="M${f(x)} ${f(y)} q${f(-4 * s)} ${f(-26 * s)} ${f(6 * s)} ${f(-52 * s)}" fill="none" stroke="${C.trunk}" stroke-width="${f(3.4 * s)}" stroke-linecap="round"/>`)
    let d = ''
    push(`<ellipse cx="${f(x + 6 * s)}" cy="${f(y - 34 * s)}" rx="${f(28 * s)}" ry="${f(26 * s)}" fill="${C.willow}" fill-opacity="0.18" filter="${id('soft')}"/>`)
    for (let i = 0; i < 48; i++) {
      const sx = x + 6 * s + (r() - 0.5) * 72 * s; const sy = y - 56 * s + Math.abs(r() - 0.5) * 22 * s
      const len = (28 + r() * 40) * s; const dx = (r() - 0.5) * 12 * s
      d += `M${f(sx)} ${f(sy)} c${f(dx * 0.2)} ${f(-6 * s)} ${f(dx)} ${f(len * 0.3)} ${f(dx)} ${f(len)} `
    }
    push(`<path d="${d}" fill="none" stroke="#6f8a4a" stroke-width="1.1" stroke-opacity="0.85"/>`)
  }

  function leafy (x, y, s, palette) {
    const cols = palette || (autumn ? ['#c9773e', '#d9a548', '#8f9a4a', '#b5552f'] : ['#4f7a4e', '#6f9558', '#3f6448', '#8aa45e'])
    push(`<path d="M${f(x)} ${f(y)} q${f(2 * s)} ${f(-20 * s)} ${f(-2 * s)} ${f(-40 * s)} M${f(x)} ${f(y - 22 * s)} q${f(10 * s)} ${f(-6 * s)} ${f(16 * s)} ${f(-18 * s)} M${f(x)} ${f(y - 28 * s)} q${f(-10 * s)} ${f(-4 * s)} ${f(-14 * s)} ${f(-14 * s)}" fill="none" stroke="${INK}" stroke-width="${f(2.2 * s)}" stroke-linecap="round"/>`)
    const centers = [[x - 2 * s, y - 44 * s], [x + 16 * s, y - 38 * s], [x - 14 * s, y - 34 * s], [x + 4 * s, y - 52 * s]]
    centers.forEach(([cx, cy], k) => {
      for (let i = 0; i < 16; i++) {
        const a = r() * 6.28; const rad = r() * 11 * s
        push(`<ellipse cx="${f(cx + Math.cos(a) * rad)}" cy="${f(cy + Math.sin(a) * rad * 0.7)}" rx="${f(2 * s)}" ry="${f(1.5 * s)}" fill="${cols[(i + k) % cols.length]}" fill-opacity="0.85"/>`)
      }
    })
  }

  function bareTree (x, y, s) {
    let d = ''
    const branch = (bx, by, ang, len, depth) => {
      const ex = bx + Math.cos(ang) * len; const ey = by + Math.sin(ang) * len
      d += `M${f(bx)} ${f(by)} L${f(ex)} ${f(ey)} `
      if (depth > 0) {
        branch(ex, ey, ang - 0.5 + (r() - 0.5) * 0.3, len * 0.7, depth - 1)
        branch(ex, ey, ang + 0.45 + (r() - 0.5) * 0.3, len * 0.66, depth - 1)
      }
    }
    branch(x, y, -Math.PI / 2, 26 * s, 4)
    push(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${f(1.3 * s)}" stroke-linecap="round" filter="${id('ink')}"/>`)
  }

  function bamboo (x, y, h, s) {
    const nodes = Math.round(h / 22)
    let d = ''
    for (let i = 0; i < nodes; i++) d += `M${f(x + i * 0.6)} ${f(y - i * 22)} l0.6 -20 `
    push(`<path d="${d}" stroke="#3d5f45" stroke-width="${f(4 * s)}" stroke-linecap="butt"/>`)
    for (let i = 2; i < nodes; i += 2) {
      const bx = x + i * 0.6; const by = y - i * 22 - 2
      for (let k = 0; k < 4; k++) {
        const dir = k % 2 ? 1 : -1; const len = 16 + r() * 10; const ang = (dir > 0 ? -0.3 : Math.PI + 0.3) + (r() - 0.5) * 0.7
        const ex = bx + Math.cos(ang) * len; const ey = by + Math.sin(ang) * len + 8
        push(`<path d="M${f(bx)} ${f(by)} Q${f((bx + ex) / 2)} ${f((by + ey) / 2 - 5)} ${f(ex)} ${f(ey)} Q${f((bx + ex) / 2)} ${f((by + ey) / 2 + 1)} ${f(bx)} ${f(by)} Z" fill="#2f4a37" fill-opacity="0.85"/>`)
      }
    }
  }

  // free-brush plum branch with vermilion blossoms
  function plum (x, y, s, dir = -1) {
    const main = [[x, y], [x + dir * 40 * s, y - 30 * s], [x + dir * 70 * s, y - 34 * s], [x + dir * 120 * s, y - 70 * s], [x + dir * 170 * s, y - 80 * s]]
    push(`<path d="${smooth(main, false)}" fill="none" stroke="${INK}" stroke-width="${f(6 * s)}" stroke-linecap="round" filter="${id('ink')}"/>`)
    const twigs = []
    main.slice(1).forEach(([px, py], i) => {
      const ex = px + dir * (14 + r() * 26) * s; const ey = py - (20 + r() * 30) * s
      push(`<path d="M${f(px)} ${f(py)} L${f(ex)} ${f(ey)}" stroke="${INK}" stroke-width="${f(1.6 * s)}" stroke-linecap="round"/>`)
      twigs.push([px, py], [ex, ey], [(px + ex) / 2, (py + ey) / 2])
      if (i % 2) {
        const fx = px - dir * 10 * s; const fy = py + 18 * s
        push(`<path d="M${f(px)} ${f(py)} L${f(fx)} ${f(fy)}" stroke="${INK}" stroke-width="${f(1.3 * s)}"/>`)
        twigs.push([fx, fy])
      }
    })
    twigs.forEach(([bx, by], i) => {
      const k = i % 3 === 0 ? 'bud' : 'open'
      if (k === 'bud') push(`<circle cx="${f(bx)}" cy="${f(by)}" r="${f(3 * s)}" fill="${C.blossom}" fill-opacity="0.9"/>`)
      else {
        for (let p = 0; p < 5; p++) {
          const a = p / 5 * 6.28 + i
          push(`<circle cx="${f(bx + Math.cos(a) * 3.4 * s)}" cy="${f(by + Math.sin(a) * 3.4 * s)}" r="${f(2.8 * s)}" fill="${C.blossom}" fill-opacity="0.82"/>`)
        }
        push(`<circle cx="${f(bx)}" cy="${f(by)}" r="${f(1.1 * s)}" fill="#f6d36b"/>`)
        for (let p = 0; p < 5; p++) {
          const a = p / 5 * 6.28 + 0.3
          push(`<path d="M${f(bx)} ${f(by)} l${f(Math.cos(a) * 4.5 * s)} ${f(Math.sin(a) * 4.5 * s)}" stroke="${INK}" stroke-width="0.5"/>`)
        }
      }
    })
  }

  // xieyi scholar's rock: ink silhouette with dry-brush strokes and ochre wash
  function rock (x, y, w, h) {
    const pts = [[x - w / 2, y], [x - w * 0.48, y - h * 0.35], [x - w * 0.36, y - h * 0.55], [x - w * 0.3, y - h * 0.5], [x - w * 0.2, y - h * 0.9], [x - w * 0.07, y - h], [x + w * 0.04, y - h * 0.86], [x + w * 0.14, y - h * 0.58], [x + w * 0.27, y - h * 0.72], [x + w * 0.36, y - h * 0.44], [x + w / 2, y]]
    push(`<g filter="${id('ink')}"><path d="${smooth(pts)}" fill="${id('grock')}"/>`)
    push(`<path d="${smooth(pts.slice(0, 7), false)}" fill="none" stroke="${INK}" stroke-width="7" stroke-opacity="0.85" stroke-linecap="round"/>`)
    push(`<path d="${smooth(pts.slice(6), false)}" fill="none" stroke="${INK}" stroke-width="3" stroke-opacity="0.6" stroke-linecap="round"/>`)
    ;[pts[4], pts[5], pts[8]].forEach(([px, py]) => push(`<path d="M${f(px)} ${f(py + 6)} q${f(-6)} ${f(h * 0.3)} ${f(4)} ${f(h * 0.6)}" fill="none" stroke="${INK}" stroke-width="4" stroke-opacity="0.5" stroke-linecap="round"/>`))
    for (let i = 0; i < 9; i++) {
      const sx = x - w * 0.3 + r() * w * 0.6; const sy = y - h * (0.3 + r() * 0.55)
      push(`<path d="M${f(sx)} ${f(sy)} q${f((r() - 0.5) * 8)} ${f(h * 0.2)} ${f((r() - 0.5) * 14)} ${f(h * (0.25 + r() * 0.2))}" fill="none" stroke="${INK}" stroke-opacity="${0.35 + r() * 0.3}" stroke-width="${f(1.5 + r() * 3)}" stroke-linecap="round"/>`)
    }
    push('</g>')
    for (let i = 0; i < 10; i++) {
      const gx = x - w * 0.7 + r() * w * 1.4
      push(`<path d="M${f(gx)} ${f(y + 2)} q${f((r() - 0.5) * 6)} -8 ${f((r() - 0.5) * 12)} -14" fill="none" stroke="#4d5a3c" stroke-width="0.9" stroke-opacity="0.7"/>`)
    }
  }

  // a hall in the court style: white terrace, red columns, lattice, dark slate roof with lifted eaves
  function hall (x, y, s, o = {}) {
    const w = (o.w || 56) * s; const ph = 5 * s; const ch = (o.ch || 15) * s; const y0 = y - ph - ch
    push(`<g filter="${id('fine')}">`)
    push(`<rect x="${f(x - w / 2 - 6 * s)}" y="${f(y - ph)}" width="${f(w + 12 * s)}" height="${f(ph)}" fill="${C.white}" stroke="${INK}" stroke-width="0.6"/>`)
    if (o.rail) push(`<path d="M${f(x - w / 2 - 6 * s)} ${f(y - ph - 3 * s)} h${f(w + 12 * s)}" stroke="${C.red}" stroke-width="1"/>`)
    push(`<rect x="${f(x - w / 2)}" y="${f(y0)}" width="${f(w)}" height="${f(ch)}" fill="#ebe2cc"/>`)
    let lat = ''
    for (let i = 0; i < 8; i++) lat += `M${f(x - w / 2 + (i + 0.5) * w / 8)} ${f(y0 + 2)} v${f(ch - 3)} `
    push(`<path d="${lat}" stroke="#4a6a66" stroke-width="${f(0.8 * s)}" stroke-opacity="0.8"/>`)
    let cols = ''
    for (let i = 0; i <= 4; i++) cols += `M${f(x - w / 2 + i * w / 4)} ${f(y0)} v${f(ch)} `
    push(`<path d="${cols}" stroke="${C.red}" stroke-width="${f(1.8 * s)}"/>`)
    roof(x, y0, w, s, o.double ? 0.9 : 1)
    if (o.double) {
      const w2 = w * 0.62; const y2 = y0 - 13 * s
      push(`<rect x="${f(x - w2 / 2)}" y="${f(y2)}" width="${f(w2)}" height="${f(8 * s)}" fill="#ebe2cc" stroke="${C.red}" stroke-width="${f(0.8 * s)}"/>`)
      roof(x, y2, w2, s, 0.8)
    }
    push('</g>')
  }

  function roof (x, y0, w, s, k = 1) {
    const ov = 12 * s * k; const rh = 12 * s * k
    const d = `M${f(x - w / 2 - ov)} ${f(y0 - 4 * s)} Q${f(x - w / 2 - ov * 0.4)} ${f(y0 + 1)} ${f(x - w / 2)} ${f(y0)} L${f(x + w / 2)} ${f(y0)} Q${f(x + w / 2 + ov * 0.4)} ${f(y0 + 1)} ${f(x + w / 2 + ov)} ${f(y0 - 4 * s)} Q${f(x + w / 2 - ov * 0.2)} ${f(y0 - rh * 0.5)} ${f(x + w / 2 - 8 * s)} ${f(y0 - rh)} L${f(x - w / 2 + 8 * s)} ${f(y0 - rh)} Q${f(x - w / 2 + ov * 0.2)} ${f(y0 - rh * 0.5)} ${f(x - w / 2 - ov)} ${f(y0 - 4 * s)} Z`
    push(`<path d="${d}" fill="${C.slate}" stroke="${INK}" stroke-width="0.8"/>`)
    let tiles = ''
    for (let i = 1; i < 12; i++) {
      const tx = x - w / 2 + 8 * s + (w - 16 * s) * i / 12
      tiles += `M${f(tx)} ${f(y0 - rh + 1)} L${f(tx + (tx - x) * 0.25)} ${f(y0 - 1)} `
    }
    push(`<path d="${tiles}" stroke="#6b7880" stroke-width="0.6"/>`)
    push(`<path d="M${f(x - w / 2 + 4 * s)} ${f(y0 - rh - 2 * s)} q2 2 4 2 L${f(x + w / 2 - 8 * s)} ${f(y0 - rh)} q2 0 4 -2" fill="none" stroke="${INK}" stroke-width="${f(1.8 * s)}"/>`)
  }

  function pagoda (x, y, s, tiers = 5) {
    push(`<rect x="${f(x - 14 * s)}" y="${f(y - 4 * s)}" width="${f(28 * s)}" height="${f(4 * s)}" fill="${C.white}" stroke="${INK}" stroke-width="0.5"/>`)
    let yy = y - 4 * s
    for (let i = 0; i < tiers; i++) {
      const w = (20 - i * 2.4) * s; const h = (11 - i * 0.8) * s
      push(`<rect x="${f(x - w / 2)}" y="${f(yy - h)}" width="${f(w)}" height="${f(h)}" fill="#ebe2cc" stroke="${C.red}" stroke-width="${f(0.9 * s)}"/>`)
      push(`<path d="M${f(x - w / 2 - 7 * s)} ${f(yy - h - 1)} Q${f(x)} ${f(yy - h - 9 * s)} ${f(x + w / 2 + 7 * s)} ${f(yy - h - 1)} L${f(x + w / 2)} ${f(yy - h - 5 * s)} L${f(x - w / 2)} ${f(yy - h - 5 * s)} Z" fill="${C.slate}" stroke="${INK}" stroke-width="0.6"/>`)
      yy -= h + 5 * s
    }
    push(`<path d="M${f(x)} ${f(yy)} v${f(-14 * s)}" stroke="${INK}" stroke-width="${f(1.4 * s)}"/><circle cx="${f(x)}" cy="${f(yy - 15 * s)}" r="${f(1.6 * s)}" fill="#c9a14a"/>`)
  }

  function cityWall (x0, x1, y, s) {
    push(`<rect x="${f(x0)}" y="${f(y - 14 * s)}" width="${f(x1 - x0)}" height="${f(14 * s)}" fill="#b9ad98" stroke="${INK}" stroke-width="0.7" filter="${id('fine')}"/>`)
    let d = ''
    for (let x = x0; x < x1; x += 7 * s) d += `M${f(x)} ${f(y - 14 * s)} v${f(-3 * s)} h${f(4 * s)} v${f(3 * s)} `
    push(`<path d="${d}" fill="#b9ad98" stroke="${INK}" stroke-width="0.5"/>`)
    const gx = (x0 + x1) / 2
    push(`<path d="M${f(gx - 6 * s)} ${f(y)} v${f(-8 * s)} a${f(6 * s)} ${f(6 * s)} 0 0 1 ${f(12 * s)} 0 v${f(8 * s)} Z" fill="${INK}" fill-opacity="0.75"/>`)
    hall(gx, y - 14 * s, s * 0.55, { w: 50 })
  }

  function redBridge (pts) {
    const d = pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join(' ')
    push(`<path d="${d}" fill="none" stroke="${C.white}" stroke-width="5"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="0.6" transform="translate(0 2.5)"/>`)
    const up = pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1] - 5)).join(' ')
    push(`<path d="${up}" fill="none" stroke="${C.red}" stroke-width="1.3"/>`)
    let posts = ''
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i]; const [bx, by] = pts[i + 1]
      for (let t = 0; t <= 1; t += 0.25) posts += `M${f(ax + (bx - ax) * t)} ${f(ay + (by - ay) * t)} v-5 `
    }
    push(`<path d="${posts}" stroke="${C.red}" stroke-width="1.2"/>`)
  }

  function figure (x, y, s, o = {}) {
    const robe = o.robe || C.white
    push(`<g filter="${id('fine')}"><path d="M${f(x - 5 * s)} ${f(y)} Q${f(x - 6 * s)} ${f(y - 12 * s)} ${f(x - 2.5 * s)} ${f(y - 20 * s)} L${f(x + 2.5 * s)} ${f(y - 20 * s)} Q${f(x + 6 * s)} ${f(y - 12 * s)} ${f(x + 6 * s)} ${f(y)} Z" fill="${robe}" stroke="${INK}" stroke-width="0.7"/>`)
    if (o.sash) push(`<path d="M${f(x - 3.6 * s)} ${f(y - 12 * s)} h${f(7.6 * s)}" stroke="${o.sash}" stroke-width="${f(1.4 * s)}"/>`)
    push(`<circle cx="${f(x)}" cy="${f(y - 23 * s)}" r="${f(3 * s)}" fill="#e6c9a4" stroke="${INK}" stroke-width="0.5"/><circle cx="${f(x + (o.face || 0) * 0.6)}" cy="${f(y - 26.5 * s)}" r="${f(1.6 * s)}" fill="${INK}"/>`)
    if (o.hat) push(`<path d="M${f(x - 6 * s)} ${f(y - 23 * s)} L${f(x)} ${f(y - 29 * s)} L${f(x + 6 * s)} ${f(y - 23 * s)} Z" fill="#a8895a" stroke="${INK}" stroke-width="0.5"/>`)
    if (o.staff) push(`<path d="M${f(x + 6 * s)} ${f(y + 1)} l${f(3 * s)} ${f(-30 * s)}" stroke="${C.trunk}" stroke-width="${f(1 * s)}"/>`)
    if (o.sword) push(`<path d="M${f(x + 4 * s)} ${f(y - 14 * s)} l${f(14 * s)} ${f(-10 * s)}" stroke="#d9d4c4" stroke-width="${f(1.1 * s)}"/>`)
    push('</g>')
  }

  function boat (x, y, s) {
    push(`<g class="bob"><path d="M${f(x - 30 * s)} ${f(y - 4 * s)} Q${f(x)} ${f(y + 6 * s)} ${f(x + 32 * s)} ${f(y - 6 * s)} L${f(x + 24 * s)} ${f(y - 2 * s)} L${f(x - 24 * s)} ${f(y - 1 * s)} Z" fill="#5c4630" stroke="${INK}" stroke-width="0.8"/>`)
    push(`<path d="M${f(x - 8 * s)} ${f(y - 2 * s)} q${f(10 * s)} ${f(-14 * s)} ${f(20 * s)} 0" fill="#a48a5e" stroke="${INK}" stroke-width="0.6"/>`)
    figure(x - 18 * s, y - 2 * s, s * 0.6, { hat: true, robe: '#d9cfb8' })
    push(`<path d="M${f(x - 14 * s)} ${f(y - 12 * s)} l${f(-24 * s)} ${f(20 * s)}" stroke="${INK}" stroke-width="0.8"/></g>`)
  }

  function crane (x, y, s, flip = 1) {
    push(`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">
      <path d="M-14 0 Q0 -3 12 0 Q0 4 -14 0 Z" fill="${C.white}" stroke="${INK}" stroke-width="0.5"/>
      <path d="M12 0 L26 -3" stroke="${INK}" stroke-width="1"/><circle cx="26" cy="-3" r="1.6" fill="${C.red}"/>
      <path d="M-2 -1 Q-6 -16 -24 -20 Q-10 -8 -6 0 Z" fill="${C.white}" stroke="${INK}" stroke-width="0.5"/>
      <path d="M-24 -20 Q-18 -16 -14 -13" stroke="${INK}" stroke-width="2"/>
      <path d="M-14 0 L-26 3" stroke="${INK}" stroke-width="0.8"/></g>`)
  }

  function lanterns (pts, glow) {
    const keep = push; push = s => lights.push(s)
    pts.forEach(([x, y], i) => {
      if (glow) push(`<circle cx="${f(x)}" cy="${f(y + 7)}" r="18" fill="${id('glow')}"/>`)
      push(`<g class="sway" style="animation-delay:${i * 0.37}s"><path d="M${f(x)} ${f(y - 8)} v8" stroke="${INK}" stroke-width="0.6"/>
        <ellipse cx="${f(x)}" cy="${f(y + 7)}" rx="6" ry="7.5" fill="${C.red}" stroke="${INK}" stroke-width="0.4"/>
        <rect x="${f(x - 3)}" y="${f(y - 1)}" width="6" height="2" fill="#c9a14a"/><rect x="${f(x - 3)}" y="${f(y + 13.5)}" width="6" height="2" fill="#c9a14a"/>
        <path d="M${f(x)} ${f(y + 15)} v6" stroke="#c9a14a" stroke-width="1"/></g>`)
    })
    push = keep
  }

  function xiangyun (x, y, s) {
    const d = `M${f(x)} ${f(y)} q${f(8 * s)} ${f(-18 * s)} ${f(26 * s)} ${f(-10 * s)} q${f(10 * s)} ${f(-16 * s)} ${f(28 * s)} ${f(-2 * s)} q${f(18 * s)} ${f(-4 * s)} ${f(18 * s)} ${f(10 * s)} q${f(-8 * s)} ${f(12 * s)} ${f(-24 * s)} ${f(5 * s)} q${f(-10 * s)} ${f(10 * s)} ${f(-24 * s)} ${f(2 * s)} q${f(-16 * s)} ${f(7 * s)} ${f(-24 * s)} ${f(-5 * s)} z`
    push(`<path class="drift" d="${d}" fill="${C.white}" fill-opacity="0.9" stroke="${C.azure}" stroke-width="1" stroke-opacity="0.8"/>`)
  }

  function peachBranch (x, y, s) {
    push(`<path d="M${f(x)} ${f(y)} q${f(-60 * s)} ${f(20 * s)} ${f(-130 * s)} ${f(70 * s)}" fill="none" stroke="${INK}" stroke-width="${f(5 * s)}" stroke-linecap="round" filter="${id('ink')}"/>`)
    const fruit = [[x - 50 * s, y + 22 * s], [x - 90 * s, y + 44 * s], [x - 120 * s, y + 66 * s], [x - 70 * s, y + 46 * s]]
    fruit.forEach(([px, py], i) => {
      for (let k = 0; k < 3; k++) {
        const a = k * 2.1 + i
        push(`<path d="M${f(px)} ${f(py - 6 * s)} q${f(Math.cos(a) * 10 * s)} ${f(-4 * s)} ${f(Math.cos(a) * 16 * s)} ${f(Math.sin(a) * 6 * s - 2)} q${f(-Math.cos(a) * 8 * s)} ${f(4 * s)} ${f(-Math.cos(a) * 16 * s)} ${f(-Math.sin(a) * 6 * s + 2)} Z" fill="#5f8a4f" fill-opacity="0.85"/>`)
      }
      push(`<circle cx="${f(px)}" cy="${f(py)}" r="${f(8 * s)}" fill="${id('peach')}" stroke="${INK}" stroke-width="0.4"/>`)
      push(`<path d="M${f(px)} ${f(py - 8 * s)} q${f(-2 * s)} ${f(8 * s)} 0 ${f(16 * s)}" fill="none" stroke="#c75b4a" stroke-width="0.6" stroke-opacity="0.7"/>`)
    })
  }

  function prayerFlags (x0, y0, x1, y1) {
    push(`<path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 18} ${x1} ${y1}" fill="none" stroke="${INK}" stroke-width="0.6"/>`)
    const cols = ['#b93a2b', '#d9b45a', '#5d8a63', '#6d8ea6', C.white]
    for (let i = 1; i < 14; i++) {
      const t = i / 14; const x = x0 + (x1 - x0) * t
      const y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * (Math.max(y0, y1) + 18) + t * t * y1
      push(`<rect x="${f(x - 3)}" y="${f(y)}" width="6" height="8" fill="${cols[i % 5]}" fill-opacity="0.85" stroke="${INK}" stroke-width="0.3"/>`)
    }
  }

  function path (pts) {
    push(`<path d="${smooth(pts, false)}" fill="none" stroke="${C.ochreL}" stroke-width="3" stroke-opacity="0.85"/><path d="${smooth(pts, false)}" fill="none" stroke="${INK}" stroke-width="0.5" stroke-dasharray="3 4" stroke-opacity="0.5"/>`)
  }

  // ------------------------------------------------------------- compositions
  const sky = () => {
    farRange(150, 60, C.azure, 0.32, 30)
    farRange(170, 45, '#8aa3a0', 0.4, 24)
  }

  switch (motif) {
    case 'lanterns': { // the walled town of Baishui on its river
      sky()
      mountain(640, 205, 330, 150, { peakAt: 0.4 })
      mountain(130, 215, 260, 90)
      mist(400, 200, 380, 22)
      ripples(250, 300, 14)
      cityWall(250, 560, 238, 1)
      hall(330, 252, 0.9, { double: true }); hall(470, 256, 0.8)
      pagoda(205, 246, 1.2, 5)
      redBridge([[520, 280], [560, 290], [610, 284]])
      willow(80, 300, 1.1); willow(720, 306, 0.9)
      bank([[-20, 330], [-20, 290], [90, 284], [210, 296], [260, 330]])
      lanterns([[300, 220], [360, 216], [440, 222], [500, 218]], night)
      if (scene === 'endTiger' || scene === 'blood') push(`<path d="M380 196 q20 -40 -6 -70 q30 20 26 60" fill="${C.red}" fill-opacity="0.35" filter="${id('mist')}"/>`)
      break
    }
    case 'pavilion': { // water pavilion with a zig-zag red bridge, after the Yuanmingyuan albums
      sky()
      mountain(650, 200, 320, 160, { peakAt: 0.35 })
      mountain(170, 190, 300, 90, { far: true })
      mist(330, 192, 300, 18)
      ripples(215, 290, 16)
      hall(430, 236, 1.05, { double: true, rail: true })
      redBridge([[300, 270], [340, 256], [380, 262], [410, 242]])
      leafy(600, 268, 1.2, ['#c9773e', '#d9a548', '#8f9a4a'])
      willow(150, 300, 1.2)
      bank([[-20, 330], [-20, 280], [120, 276], [260, 296], [320, 330]])
      bank([[520, 330], [560, 272], [700, 262], [820, 270], [820, 330]])
      lanterns([[400, 214], [460, 214]], night)
      break
    }
    case 'boat': { // the river valley
      sky()
      mountain(130, 220, 300, 160, { peakAt: 0.6 })
      mountain(680, 215, 280, 130, { peakAt: 0.4 })
      mist(420, 210, 300, 20)
      ripples(225, 300, 20, 160, 640)
      boat(420, 262, 1.3)
      willow(110, 306, 1.1); leafy(690, 300, 1.1)
      bank([[-20, 330], [-20, 292], [130, 288], [250, 312], [280, 330]])
      bank([[560, 330], [600, 298], [720, 290], [820, 296], [820, 330]])
      for (let i = 0; i < 8; i++) push(`<path d="M${255 + i * 4} 318 q2 -14 ${4 + i % 3} -24" fill="none" stroke="#6f7a48" stroke-width="0.8"/>`)
      break
    }
    case 'bamboo': {
      sky()
      mountain(300, 210, 420, 140)
      mist(300, 215, 340, 24)
      bank([[-20, 330], [-20, 270], [200, 262], [460, 280], [820, 270], [820, 330]])
      path([[250, 330], [300, 296], [360, 282], [430, 270]])
      figure(330, 290, 0.9, { robe: '#efe6d2', sash: C.red, staff: true })
      pine(90, 290, 0.8, 0.3, 140)
      ;[[600, 300, 260], [632, 306, 220], [668, 300, 250], [700, 304, 200], [736, 300, 240], [770, 304, 210]].forEach(([x, y, h]) => bamboo(x, y, h, 1))
      break
    }
    case 'pine': { // Ma Yuan: a scholar beneath a leaning pine, the temple across the valley
      farRange(170, 70, C.azure, 0.28, 30)
      mountain(600, 230, 340, 170, { peakAt: 0.55 })
      mist(560, 236, 300, 26)
      hall(610, 214, 0.75, { double: true })
      rock(130, 300, 240, 120)
      bank([[-20, 330], [-20, 300], [200, 296], [380, 312], [420, 330]])
      pine(140, 260, 1.15, 0.9, 150)
      figure(300, 306, 1.2, { robe: '#efe6d2' })
      figure(360, 312, 0.8, { robe: '#d9cfb8' })
      break
    }
    case 'pagoda': {
      sky()
      mountain(420, 230, 520, 170, { peakAt: 0.5 })
      mist(420, 236, 380, 24)
      pagoda(430, 172, 1.5, 7)
      hall(330, 176, 0.65)
      path([[300, 330], [360, 290], [400, 250], [420, 210]])
      pine(110, 320, 1, 0.5, 140); pine(700, 320, 0.9, -0.5, 130)
      bank([[-20, 330], [-20, 296], [180, 300], [300, 330]])
      bank([[560, 330], [640, 298], [820, 292], [820, 330]])
      break
    }
    case 'crane': { // the Jade Pool and its cranes
      sky()
      mountain(600, 200, 380, 150)
      mountain(150, 210, 300, 110)
      mist(400, 205, 360, 22)
      ripples(225, 290, 18)
      hall(560, 236, 0.7, { rail: true })
      crane(250, 110, 1.3); crane(330, 90, 1.0); crane(410, 120, 0.85)
      pine(720, 320, 0.9, -0.6, 120)
      bank([[-20, 330], [-20, 286], [180, 282], [320, 300], [360, 330]])
      break
    }
    case 'clouds': { // peaks above the sea of clouds
      farRange(190, 90, C.azure, 0.3, 26)
      mountain(420, 260, 380, 210, { peakAt: 0.5, lobes: 3 })
      mountain(170, 270, 240, 150)
      mountain(660, 270, 260, 170)
      mist(400, 250, 420, 40, 1); mist(150, 270, 260, 30, 1); mist(650, 280, 300, 30, 1)
      pagoda(422, 92, 0.8, 3)
      xiangyun(120, 120, 1.1); xiangyun(560, 96, 0.9); xiangyun(640, 200, 1.2)
      if (scene === 'endCloud') { crane(250, 80, 1.1); figure(430, 296, 1, { robe: C.white, staff: true }) }
      break
    }
    case 'moon': {
      farRange(180, 60, '#6a7690', 0.4, 26)
      mountain(560, 230, 400, 150, { far: true })
      mist(400, 236, 400, 22)
      bank([[-20, 330], [-20, 282], [260, 276], [520, 296], [820, 286], [820, 330]])
      bareTree(160, 288, 1.4)
      if (scene === 'cell') {
        push(`<rect x="420" y="160" width="160" height="130" fill="#3a3530" fill-opacity="0.85" stroke="${INK}"/><rect x="470" y="185" width="60" height="50" fill="${id('silkc')}"/>`)
        push(`<path d="M480 185 v50 M492 185 v50 M504 185 v50 M516 185 v50" stroke="${INK}" stroke-width="3"/>`)
      } else {
        figure(470, 300, 1, { robe: '#d9cfb8', sash: C.red })
      }
      break
    }
    case 'snow': {
      farRange(170, 70, '#8ea0b8', 0.35, 26)
      mountain(560, 220, 420, 170)
      mountain(160, 230, 320, 130)
      mist(380, 226, 380, 24)
      bank([[-20, 330], [-20, 286], [300, 280], [560, 298], [820, 284], [820, 330]], 'gsb')
      bareTree(90, 300, 1.2); bareTree(720, 296, 1)
      if (scene === 'duel') { figure(360, 296, 1.2, { robe: '#efe6d2', sash: C.red }); figure(450, 296, 1.25, { robe: '#3a3a40', sword: true }) }
      else if (scene === 'bagua') {
        push(`<circle cx="420" cy="292" r="34" fill="none" stroke="${INK}" stroke-opacity="0.4" stroke-dasharray="6 5"/>`)
        figure(420, 300, 1.1, { robe: '#efe6d2', sash: C.red })
      } else if (scene === 'drunken') { hall(520, 214, 0.6); figure(400, 300, 1.1, { robe: '#c9b48a' }) } else if (scene === 'endFall') pine(420, 304, 0.7, 0.2, 90)
      for (let i = 0; i < 40; i++) push(`<circle class="fall" style="animation-delay:${f(-r() * 6)}s" cx="${f(r() * W)}" cy="${f(r() * 120)}" r="${f(0.8 + r() * 1.4)}" fill="#fff" fill-opacity="0.85"/>`)
      break
    }
    case 'peach': { // the orchard of the Queen Mother of the West
      sky()
      mountain(260, 210, 400, 150)
      mist(300, 210, 360, 22)
      ripples(225, 290, 12, 100, 560)
      hall(320, 240, 0.85, { double: true, rail: true })
      xiangyun(120, 110, 1)
      peachBranch(820, 30, 1.3)
      bank([[-20, 330], [-20, 290], [200, 286], [420, 304], [460, 330]])
      break
    }
    case 'plum': { // free-brush rock and plum on clean paper
      farRange(220, 50, '#9fb0b8', 0.3, 30)
      mountain(200, 250, 300, 90, { far: true })
      mist(260, 250, 300, 22)
      rock(560, 310, 220, 230)
      plum(520, 150, 1.25, -1)
      plum(600, 90, 0.9, 1)
      bank([[300, 330], [340, 304], [560, 300], [820, 304], [820, 330]])
      if (scene === 'endJustice') figure(300, 306, 1.1, { robe: '#efe6d2', sash: C.red })
      if (scene === 'endInk') { figure(290, 306, 1.1, { robe: '#efe6d2', sash: C.red }); figure(320, 308, 1.05, { robe: '#e6b8b0' }) }
      break
    }
    case 'flags': { // the pilgrim road winding up to the gate
      sky()
      mountain(520, 230, 520, 200, { peakAt: 0.55 })
      mist(450, 240, 400, 22)
      path([[220, 330], [300, 290], [420, 280], [470, 230], [540, 200], [560, 150]])
      hall(560, 140, 0.6, { double: true })
      prayerFlags(100, 60, 400, 70); prayerFlags(400, 70, 720, 56)
      figure(300, 296, 0.8, { robe: '#d9cfb8', staff: true }); figure(330, 292, 0.7, { robe: '#c9b48a' }); figure(420, 284, 0.75, { robe: '#efe6d2', sash: C.red })
      pine(80, 320, 0.9, 0.4, 120)
      bank([[-20, 330], [-20, 300], [200, 300], [260, 330]])
      break
    }
    default:
      sky(); mountain(400, 220, 500, 160)
  }
  return { base: out.join('\n'), lights: lights.join('\n') }
}
