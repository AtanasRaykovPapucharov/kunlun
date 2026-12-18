// Language-neutral logic of the gamebook.
// enter: effects applied when the node is reached
// choice.req: { styles: [], flag, notFlag, wisdom, chi }   choice.effect: { chi, wisdom, flag }
// choice.toIf: [{ flag, to }] — conditional targets, first match wins, otherwise `to`
// Effects keys: chi, wisdom, learn (style id), scroll (scroll id), flag, station (map station id)

export const START_NODE = 'start'
export const MAX_CHI = 10
export const START_CHI = 7

export const CHAPTERS = [
  { id: 0, glyph: '灯', station: 'river' },
  { id: 1, glyph: '根', station: 'stoneRoot' },
  { id: 2, glyph: '鹤', station: 'whiteCrane' },
  { id: 3, glyph: '云', station: 'cloudHand' },
  { id: 4, glyph: '虎', station: 'tigerGate' },
  { id: 5, glyph: '醉', station: 'drunkenImmortal' },
  { id: 6, glyph: '卦', station: 'eightDirections' },
  { id: 7, glyph: '空', station: 'emptySky' },
  { id: 8, glyph: '归', station: 'town' }
]

export const NODES = {
  start: { chapter: 0, scene: 'town', enter: { station: 'town' }, choices: [{ to: 'ask', effect: { wisdom: 1 } }, { to: 'murder' }] },
  ask: { chapter: 0, scene: 'town', choices: [{ to: 'murder' }] },
  murder: { chapter: 0, scene: 'blood', choices: [{ to: 'fight' }, { to: 'roofs' }, { to: 'cell' }] },
  fight: { chapter: 0, scene: 'blood', enter: { chi: -3 }, choices: [{ to: 'river' }] },
  roofs: { chapter: 0, scene: 'town', enter: { chi: -1 }, choices: [{ to: 'river' }] },
  cell: { chapter: 0, scene: 'cell', enter: { flag: 'metBaiInCell' }, choices: [{ to: 'river' }] },
  river: {
    chapter: 0, scene: 'river', checkpoint: true,
    enter: { learn: 'qigong', scroll: 'water', station: 'river' },
    choices: [{ to: 'foothills', effect: { wisdom: 1 } }, { to: 'foothills', effect: { chi: 2 } }]
  },
  foothills: { chapter: 0, scene: 'forest', enter: { station: 'foothills' }, choices: [{ to: 'pilgrims' }, { to: 'forest' }] },
  pilgrims: { chapter: 0, scene: 'pilgrims', enter: { wisdom: 1, flag: 'helpedOldWoman' }, choices: [{ to: 't1' }] },
  forest: { chapter: 0, scene: 'forest', enter: { chi: -1 }, choices: [{ to: 't1' }] },

  t1: { chapter: 1, scene: 'stoneRoot', checkpoint: true, enter: { station: 'stoneRoot' }, choices: [{ to: 't1_trial', effect: { wisdom: 1 } }, { to: 't1_proud' }] },
  t1_proud: { chapter: 1, scene: 'stoneRoot', enter: { chi: -1 }, choices: [{ to: 't1_trial' }] },
  t1_trial: { chapter: 1, scene: 'stoneRoot', choices: [{ to: 't1_learn', effect: { wisdom: 1 } }, { to: 't1_cheat' }] },
  t1_cheat: { chapter: 1, scene: 'stoneRoot', choices: [{ to: 't1_learn', effect: { chi: -1, wisdom: 1 } }] },
  t1_learn: { chapter: 1, scene: 'stoneRoot', enter: { learn: 'shaolin', scroll: 'emptycup', chi: 2 }, choices: [{ to: 't2' }] },

  t2: {
    chapter: 2, scene: 'whiteCrane', checkpoint: true, enter: { station: 'whiteCrane' },
    choices: [{ to: 't2_fall' }, { to: 't2_learn', req: { styles: ['qigong'] }, effect: { wisdom: 1 } }]
  },
  t2_fall: { chapter: 2, scene: 'whiteCrane', enter: { chi: -2 }, choices: [{ to: 't2_learn' }] },
  t2_learn: { chapter: 2, scene: 'whiteCrane', enter: { learn: 'crane', scroll: 'butterfly', chi: 1 }, choices: [{ to: 't3' }] },

  t3: {
    chapter: 3, scene: 'cloudHand', checkpoint: true, enter: { station: 'cloudHand' },
    choices: [{ to: 't3_push' }, { to: 't3_learn', req: { styles: ['crane'] }, effect: { wisdom: 1 } }]
  },
  t3_push: { chapter: 3, scene: 'cloudHand', enter: { chi: -1, wisdom: 1 }, choices: [{ to: 't3_learn' }] },
  t3_learn: { chapter: 3, scene: 'cloudHand', enter: { learn: 'taiji', scroll: 'soft', chi: 1 }, choices: [{ to: 'ambush' }] },
  ambush: { chapter: 3, scene: 'night', choices: [{ to: 'spare', effect: { wisdom: 1 } }, { to: 'letgo' }] },
  spare: { chapter: 3, scene: 'night', enter: { flag: 'sparedYan' }, choices: [{ to: 't4' }] },
  letgo: { chapter: 3, scene: 'night', enter: { flag: 'lostYan', chi: -1 }, choices: [{ to: 't4' }] },

  t4: { chapter: 4, scene: 'tigerGate', checkpoint: true, enter: { station: 'tigerGate' }, choices: [{ to: 't4_rage' }, { to: 't4_learn', effect: { wisdom: 1 } }] },
  t4_rage: { chapter: 4, scene: 'tigerGate', enter: { chi: -2 }, choices: [{ to: 't4_learn' }] },
  t4_learn: { chapter: 4, scene: 'tigerGate', enter: { learn: 'tiger', scroll: 'justice', chi: 1 }, choices: [{ to: 't5' }] },

  t5: { chapter: 5, scene: 'drunken', checkpoint: true, enter: { station: 'drunkenImmortal' }, choices: [{ to: 't5_stiff' }, { to: 't5_learn', effect: { wisdom: 1 } }] },
  t5_stiff: { chapter: 5, scene: 'drunken', enter: { wisdom: 1 }, choices: [{ to: 't5_learn' }] },
  t5_learn: {
    chapter: 5, scene: 'drunken', enter: { learn: 'drunken', scroll: 'cookding' },
    choices: [{ to: 't6', effect: { chi: 2 } }, { to: 't6', effect: { chi: -4, flag: 'stormClimb' } }]
  },

  t6: { chapter: 6, scene: 'bagua', checkpoint: true, enter: { station: 'eightDirections' }, choices: [{ to: 't6_learn' }] },
  t6_learn: { chapter: 6, scene: 'bagua', enter: { learn: 'bagua', scroll: 'change', chi: 1 }, choices: [{ to: 'duel' }] },
  duel: {
    chapter: 6, scene: 'duel',
    choices: [
      { to: 'duel_win', req: { styles: ['shaolin', 'tiger'] } },
      { to: 'duel_win', req: { styles: ['taiji', 'bagua'] }, effect: { wisdom: 1 } },
      { to: 'duel_yan', req: { flag: 'sparedYan' }, effect: { wisdom: 1 } },
      { to: 'duel_dark', effect: { wisdom: -2, flag: 'killedNiu' } }
    ]
  },
  duel_win: { chapter: 6, scene: 'duel', enter: { flag: 'niuConfessed' }, choices: [{ to: 'summit' }] },
  duel_yan: { chapter: 6, scene: 'duel', enter: { flag: 'allyYan' }, choices: [{ to: 'summit' }] },
  duel_dark: { chapter: 6, scene: 'duel', choices: [{ to: 'summit' }] },

  summit: {
    chapter: 7, scene: 'summit', checkpoint: true,
    enter: { station: 'emptySky', learn: 'wuji', scroll: 'wuwei' },
    choices: [{ to: 'peach' }]
  },
  // the Queen Mother of the West offers the peach of immortality
  peach: {
    chapter: 7, scene: 'peach', enter: { scroll: 'kunlun' },
    choices: [{ to: 'descent', effect: { wisdom: 1 } }, { to: 'end_cloud' }]
  },

  // ---- chapter 8: back to Baishui to settle the conflict
  descent: { chapter: 8, scene: 'returnRiver', checkpoint: true, enter: { station: 'town', chi: 3 }, choices: [{ to: 'town_night' }] },
  town_night: {
    chapter: 8, scene: 'town',
    choices: [
      { to: 'end_tiger', effect: { wisdom: -2 } },
      { to: 'censor_alone', toIf: [{ flag: 'niuConfessed', to: 'censor' }, { flag: 'allyYan', to: 'censor' }], effect: { wisdom: 1 } }
    ]
  },
  censor: { chapter: 8, scene: 'teahouse', choices: [{ to: 'pavilion' }] },
  censor_alone: { chapter: 8, scene: 'teahouse', choices: [{ to: 'pavilion' }] },
  pavilion: {
    chapter: 8, scene: 'pavilion',
    choices: [
      { to: 'end_justice', toIf: [{ flag: 'allyYan', to: 'end_ink' }], effect: { wisdom: 1 } },
      { to: 'end_tiger', effect: { wisdom: -2 } }
    ]
  },

  end_ink: { chapter: 8, scene: 'endInk', ending: 'ink', choices: [] },
  end_justice: { chapter: 8, scene: 'endJustice', ending: 'justice', choices: [] },
  end_tiger: { chapter: 8, scene: 'endTiger', ending: 'tiger', choices: [] },
  end_cloud: { chapter: 7, scene: 'endCloud', ending: 'cloud', choices: [] },
  end_fall: { chapter: 7, scene: 'endFall', ending: 'fall', choices: [] }
}

export const ENDINGS = [
  { id: 'ink', glyph: '墨', tone: 'best' },
  { id: 'justice', glyph: '义', tone: 'good' },
  { id: 'cloud', glyph: '云', tone: 'bittersweet' },
  { id: 'tiger', glyph: '虎', tone: 'dark' },
  { id: 'fall', glyph: '雪', tone: 'fail' }
]

export const SCROLLS = ['water', 'emptycup', 'butterfly', 'soft', 'justice', 'cookding', 'change', 'wuwei', 'kunlun']

// Visual palette for every scene: ink-wash landscape tints, a motif and a four-character inscription
export const SCENES = {
  town: { glyph: '灯', poem: '灯火万家', sky: ['#2d2a4a', '#f3a6a0'], hills: ['#5b4a6e', '#8a5c7a', '#c27a86'], sun: '#ffd7a8', motif: 'lanterns' },
  blood: { glyph: '墨', poem: '墨染深宵', sky: ['#1f1c2c', '#7d4a5c'], hills: ['#2b2333', '#45334a', '#6a4458'], sun: '#f08a7e', motif: 'lanterns' },
  cell: { glyph: '锁', poem: '铁窗孤月', sky: ['#2a2838', '#6d6a86'], hills: ['#2e2c3d', '#454256', '#5f5b75'], sun: '#cfc8e8', motif: 'moon' },
  river: { glyph: '河', poem: '逆水行舟', sky: ['#bfe6f0', '#fbe3d0'], hills: ['#7fb7b0', '#9ccdc3', '#c4e3da'], sun: '#ffe2b8', motif: 'boat' },
  forest: { glyph: '林', poem: '松风明月', sky: ['#a9d6c2', '#f2ead0'], hills: ['#4f7f6a', '#6f9f86', '#95c0a6'], sun: '#fff1c4', motif: 'bamboo' },
  pilgrims: { glyph: '香', poem: '香火千年', sky: ['#f6d9c6', '#fff3df'], hills: ['#a88aa8', '#c6a8bf', '#e3c8d3'], sun: '#ffd1a1', motif: 'flags' },
  stoneRoot: { glyph: '根', poem: '面壁九年', sky: ['#f7cdbd', '#fff0e2'], hills: ['#a6787a', '#c89a95', '#e7bcb0'], sun: '#ffb49b', motif: 'pine' },
  whiteCrane: { glyph: '鹤', poem: '瑶池鹤影', sky: ['#c4e5f5', '#f3f7fb'], hills: ['#7aa7c4', '#9cc3da', '#c4dceb'], sun: '#ffffff', motif: 'crane' },
  cloudHand: { glyph: '云', poem: '云卷云舒', sky: ['#d8cdf5', '#fbf7ff'], hills: ['#9d8fc6', '#b9addb', '#ddd5f0'], sun: '#fff6e6', motif: 'clouds' },
  night: { glyph: '夜', poem: '月黑风高', sky: ['#1d2140', '#4b4f7d'], hills: ['#262a4c', '#353a63', '#4a4f7f'], sun: '#f4f1de', motif: 'moon' },
  tigerGate: { glyph: '虎', poem: '白虎守西', sky: ['#fbd3a5', '#fff2dc'], hills: ['#b9805a', '#d6a273', '#f0c79b'], sun: '#ff9f6b', motif: 'pagoda' },
  drunken: { glyph: '醉', poem: '醉里乾坤', sky: ['#f9e4a8', '#fff8e4'], hills: ['#b7a06a', '#d2bd86', '#ecdcae'], sun: '#ffcf7a', motif: 'snow' },
  bagua: { glyph: '卦', poem: '八卦周流', sky: ['#bcd2f4', '#f2f6ff'], hills: ['#6f86b5', '#91a6cf', '#bccbe8'], sun: '#ffffff', motif: 'snow' },
  duel: { glyph: '斗', poem: '雪原对决', sky: ['#9fb2dc', '#f6e1e6'], hills: ['#59628f', '#7a82ad', '#a9aed0'], sun: '#ffe6e0', motif: 'snow' },
  summit: { glyph: '空', poem: '天柱昆仑', sky: ['#fbe3ee', '#fffaf2'], hills: ['#c9b6d9', '#e1d3ea', '#f5eef7'], sun: '#ffe9b8', motif: 'clouds' },
  peach: { glyph: '桃', poem: '蟠桃三千', sky: ['#3b2f5c', '#f3b6c6'], hills: ['#5d4a7a', '#8a6a9a', '#c79ab8'], sun: '#fff0d6', motif: 'peach' },
  returnRiver: { glyph: '归', poem: '归舟顺流', sky: ['#f8d7c4', '#fff4e4'], hills: ['#8aa6a0', '#a9c4bc', '#d3e4dd'], sun: '#ffcf9e', motif: 'boat' },
  teahouse: { glyph: '茶', poem: '茶烟夜话', sky: ['#2f2a46', '#a8738a'], hills: ['#3d3552', '#5a4a6a', '#7e6584'], sun: '#ffd9a6', motif: 'lanterns' },
  pavilion: { glyph: '亭', poem: '水阁灯宴', sky: ['#2a2240', '#c26b72'], hills: ['#3a2b45', '#5c3c52', '#8a5464'], sun: '#ffb38a', motif: 'pavilion' },
  endInk: { glyph: '墨', poem: '墨香传家', sky: ['#ffd9c9', '#fff6ea'], hills: ['#e29b8b', '#efbca8', '#f8dccd'], sun: '#ffb38a', motif: 'plum' },
  endJustice: { glyph: '义', poem: '以直报怨', sky: ['#d6e7d8', '#fbf6ea'], hills: ['#7ea490', '#a3c3ae', '#cde0d0'], sun: '#ffe7b0', motif: 'plum' },
  endTiger: { glyph: '虎', poem: '冤冤相报', sky: ['#3a2430', '#b0505a'], hills: ['#2a1c25', '#46293a', '#6b3a4c'], sun: '#ff7a6b', motif: 'lanterns' },
  endCloud: { glyph: '云', poem: '闲云野鹤', sky: ['#e3ddf6', '#ffffff'], hills: ['#b2aad6', '#cec8e6', '#ebe7f6'], sun: '#ffffff', motif: 'clouds' },
  endFall: { glyph: '雪', poem: '雪落无声', sky: ['#dfe8f2', '#ffffff'], hills: ['#a9b9cc', '#c8d4e2', '#e8eef5'], sun: '#ffffff', motif: 'snow' }
}
