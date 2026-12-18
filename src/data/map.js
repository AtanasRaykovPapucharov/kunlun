import { pilgrimPath, heightAt, TOWN } from 'src/three/terrain.js'

// Stations along the pilgrim path. `frac` = position along the path (0 = foot, 1 = summit)
export const STATIONS = [
  { id: 'town', kind: 'town', x: TOWN.x, y: TOWN.y, glyph: '城', color: '#f6a6a0', node: 'start' },
  { id: 'river', kind: 'place', frac: 0, glyph: '渡', color: '#9fd0ef', node: 'river' },
  { id: 'foothills', kind: 'place', frac: 0.12, glyph: '村', color: '#bfe3c9', node: 'foothills' },
  { id: 'stoneRoot', kind: 'temple', frac: 0.3, glyph: '根', color: '#f2b8a2', style: 'shaolin', node: 't1' },
  { id: 'whiteCrane', kind: 'temple', frac: 0.45, glyph: '鹤', color: '#a9d8ee', style: 'crane', node: 't2' },
  { id: 'cloudHand', kind: 'temple', frac: 0.6, glyph: '云', color: '#c9bdf0', style: 'taiji', node: 't3' },
  { id: 'tigerGate', kind: 'temple', frac: 0.72, glyph: '虎', color: '#f6c48f', style: 'tiger', node: 't4' },
  { id: 'drunkenImmortal', kind: 'temple', frac: 0.82, glyph: '醉', color: '#f5df98', style: 'drunken', node: 't5' },
  { id: 'eightDirections', kind: 'temple', frac: 0.9, glyph: '卦', color: '#a8c7f0', style: 'bagua', node: 't6' },
  { id: 'emptySky', kind: 'temple', frac: 1, glyph: '空', color: '#f7d6e4', style: 'wuji', node: 'summit' }
]

let cache = null
export function stations () {
  if (cache) return cache
  const p = pilgrimPath()
  cache = STATIONS.map(s => {
    if (s.frac === undefined) return { ...s, frac: -0.2, alt: Math.round(heightAt(s.x, s.y) / 10) * 10 }
    const q = p[Math.round(s.frac * (p.length - 1))]
    return { ...s, x: q.x, y: q.y, alt: s.frac === 1 ? Math.round(q.h) : Math.round(q.h / 10) * 10 }
  })
  return cache
}

export function stationById (id) {
  return stations().find(s => s.id === id)
}
