// Kung fu lessons — language-neutral data. Texts live in ./bg.js, ./en.js, ./es.js, ./zh.js
// technique.type: 'hold' (timer, target in seconds) | 'reps' (counter, target repetitions)
// anim: animation name of the 3D hero (see src/three/poses.js)

export const LESSONS = [
  {
    id: 'qigong', hanzi: '气功', pinyin: 'Qìgōng', color: '#9fd0ef', station: 'river', anim: 'breath',
    techniques: [
      { id: 'dantian', type: 'hold', target: 180, anim: 'breath' },
      { id: 'liftSky', type: 'reps', target: 8, anim: 'liftSky' },
      { id: 'zhanZhuang', type: 'hold', target: 120, anim: 'wuji' }
    ]
  },
  {
    id: 'shaolin', hanzi: '少林拳', pinyin: 'Shàolín Quán', color: '#f2b8a2', station: 'stoneRoot', anim: 'horse',
    techniques: [
      { id: 'mabu', type: 'hold', target: 60, anim: 'horse' },
      { id: 'gongbu', type: 'reps', target: 20, anim: 'bowPunch' },
      { id: 'chongquan', type: 'reps', target: 30, anim: 'punch' }
    ]
  },
  {
    id: 'crane', hanzi: '白鹤拳', pinyin: 'Báihè Quán', color: '#a9d8ee', station: 'whiteCrane', anim: 'crane',
    techniques: [
      { id: 'duli', type: 'hold', target: 45, anim: 'crane' },
      { id: 'wings', type: 'reps', target: 16, anim: 'wings' },
      { id: 'beak', type: 'reps', target: 20, anim: 'beak' }
    ]
  },
  {
    id: 'taiji', hanzi: '太极拳', pinyin: 'Tàijí Quán', color: '#c9bdf0', station: 'cloudHand', anim: 'taiji',
    techniques: [
      { id: 'qishi', type: 'reps', target: 6, anim: 'liftSky' },
      { id: 'yunshou', type: 'reps', target: 12, anim: 'taiji' },
      { id: 'tuishou', type: 'hold', target: 180, anim: 'pushHands' }
    ]
  },
  {
    id: 'tiger', hanzi: '虎拳', pinyin: 'Hǔ Quán', color: '#f6c48f', station: 'tigerGate', anim: 'tiger',
    techniques: [
      { id: 'claw', type: 'reps', target: 30, anim: 'tiger' },
      { id: 'catStance', type: 'hold', target: 40, anim: 'cat' },
      { id: 'roar', type: 'reps', target: 10, anim: 'tigerRoar' }
    ]
  },
  {
    id: 'drunken', hanzi: '醉拳', pinyin: 'Zuì Quán', color: '#f5df98', station: 'drunkenImmortal', anim: 'drunken',
    techniques: [
      { id: 'stagger', type: 'reps', target: 20, anim: 'drunken' },
      { id: 'cup', type: 'reps', target: 16, anim: 'cup' },
      { id: 'fall', type: 'reps', target: 8, anim: 'drunkFall' }
    ]
  },
  {
    id: 'bagua', hanzi: '八卦掌', pinyin: 'Bāguà Zhǎng', color: '#a8c7f0', station: 'eightDirections', anim: 'bagua',
    techniques: [
      { id: 'circle', type: 'hold', target: 300, anim: 'bagua' },
      { id: 'mudStep', type: 'reps', target: 40, anim: 'bagua' },
      { id: 'palmChange', type: 'reps', target: 16, anim: 'palmChange' }
    ]
  },
  {
    id: 'wuji', hanzi: '无极', pinyin: 'Wújí', color: '#f7d6e4', station: 'emptySky', anim: 'wuji',
    techniques: [
      { id: 'stillness', type: 'hold', target: 300, anim: 'wuji' },
      { id: 'freeForm', type: 'hold', target: 180, anim: 'kata' },
      { id: 'salute', type: 'reps', target: 3, anim: 'salute' }
    ]
  }
]

export const lessonById = (id) => LESSONS.find(l => l.id === id)
