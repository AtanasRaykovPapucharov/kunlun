// Base texts + the mythology/return-to-Baishui layer (inserted paragraphs, new and rewritten scenes)
export function merge (base, x) {
  const nodes = {}
  for (const [id, n] of Object.entries(base.nodes)) nodes[id] = { ...n, text: [...n.text], choices: [...n.choices] }
  for (const [id, ins] of Object.entries(x.insert || {})) {
    const t = nodes[id].text
    for (const [at, para] of ins) t.splice(at < 0 ? t.length + at : at, 0, para)
  }
  for (const [id, n] of Object.entries(x.nodes || {})) {
    nodes[id] = { ...(nodes[id] || { title: '', text: [], choices: [] }), ...n }
    if (!nodes[id].choices) nodes[id].choices = []
  }
  return {
    ...base,
    chapters: [...base.chapters, x.chapter8],
    nodes,
    scrolls: { ...base.scrolls, ...(x.scrolls || {}) }
  }
}

