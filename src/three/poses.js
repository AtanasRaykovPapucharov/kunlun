// Pose library for the procedural hero. All joints use Euler order 'YXZ':
// rx = swing forward(-)/back(+), rz = spread sideways, ry = twist around vertical.
// Arms: shL rz>0 raises the left arm sideways; shR rz<0 raises the right arm.
// Legs: hip rx<0 lifts the leg forward, knee rx>0 bends the shin back.

export const JOINTS = ['spine', 'chest', 'neck', 'head', 'shL', 'elL', 'wrL', 'shR', 'elR', 'wrR', 'hipL', 'knL', 'anL', 'hipR', 'knR', 'anR']

const Z = [0, 0, 0]
export const REST = {
  hipsY: 0, hipsX: 0, hipsZ: 0, rootRy: 0, hipsRx: 0, hipsRz: 0,
  spine: Z, chest: Z, neck: Z, head: Z,
  shL: [0, 0, 0.12], elL: [-0.15, 0, 0], wrL: Z,
  shR: [0, 0, -0.12], elR: [-0.15, 0, 0], wrR: Z,
  hipL: [0, 0, 0.04], knL: [0.04, 0, 0], anL: Z,
  hipR: [0, 0, -0.04], knR: [0.04, 0, 0], anR: Z
}

const P = (o) => ({ ...REST, ...o })

export const POSES = {
  rest: REST,
  // fighting stance from the reference art: left leg forward, fists up
  stance: P({
    hipsY: -0.17, rootRy: 0.45, hipsRx: 0.04,
    hipL: [-0.75, 0.2, 0.12], knL: [0.95, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.55, -0.25, -0.2], knR: [0.35, 0, 0], anR: [-0.15, 0, 0],
    spine: [0.08, -0.3, 0], chest: [0, -0.1, 0], neck: [0, 0.15, 0], head: [-0.05, 0.12, 0],
    shL: [-1.35, -0.35, 0.25], elL: [-1.55, 0, 0], wrL: [0.2, 0, 0],
    shR: [-0.75, 0.55, -0.45], elR: [-2.1, 0, 0], wrR: [0.2, 0, 0]
  }),
  // bao quan: right fist pressed into the open left palm (angles solved with IK, no overlap)
  salute: P({
    shL: [-0.301, -0.386, -0.197], elL: [-1.811, 0, 0], wrL: [-0.916, -0.697, 0.401],
    shR: [-0.241, 0.895, -0.719], elR: [-1.892, 0, 0], wrR: [0.457, -0.774, 0.443],
    hipL: [0, 0, 0.02], hipR: [0, 0, -0.02]
  }),
  bow: P({
    spine: [0.35, 0, 0], head: [0.15, 0, 0],
    shL: [-0.301, -0.386, -0.197], elL: [-1.811, 0, 0], wrL: [-0.916, -0.697, 0.401],
    shR: [-0.241, 0.895, -0.719], elR: [-1.892, 0, 0], wrR: [0.457, -0.774, 0.443]
  }),
  horse: P({
    hipsY: -0.3,
    hipL: [-1.25, 0.55, 0], knL: [1.3, 0, 0], anL: [0, 0, 0],
    hipR: [-1.25, -0.55, 0], knR: [1.3, 0, 0], anR: [0, 0, 0],
    spine: [-0.05, 0, 0],
    shL: [0.45, 0, 0.12], elL: [-1.9, 0, 0],
    shR: [0.45, 0, -0.12], elR: [-1.9, 0, 0]
  }),
  horsePunchR: P({
    hipsY: -0.3,
    hipL: [-1.25, 0.55, 0], knL: [1.3, 0, 0],
    hipR: [-1.25, -0.55, 0], knR: [1.3, 0, 0],
    spine: [0, -0.15, 0],
    shL: [0.45, 0, 0.12], elL: [-1.9, 0, 0],
    shR: [-1.55, 0.2, 0], elR: [-0.05, 0, 0]
  }),
  horsePunchL: P({
    hipsY: -0.3,
    hipL: [-1.25, 0.55, 0], knL: [1.3, 0, 0],
    hipR: [-1.25, -0.55, 0], knR: [1.3, 0, 0],
    spine: [0, 0.15, 0],
    shR: [0.45, 0, -0.12], elR: [-1.9, 0, 0],
    shL: [-1.55, -0.2, 0], elL: [-0.05, 0, 0]
  }),
  // bow stance (gong bu) with right punch
  bowPunch: P({
    hipsY: -0.22, rootRy: 0.15,
    hipL: [-0.95, 0.15, 0.1], knL: [1.05, 0, 0], anL: [-0.1, 0, 0],
    hipR: [0.6, -0.2, -0.15], knR: [0.05, 0, 0], anR: [-0.35, 0, 0],
    spine: [0.12, -0.3, 0],
    shL: [0.4, 0, 0.15], elL: [-1.9, 0, 0],
    shR: [-1.55, 0.3, 0], elR: [-0.05, 0, 0]
  }),
  punchChamber: P({
    hipsY: -0.17, rootRy: 0.45,
    hipL: [-0.75, 0.2, 0.12], knL: [0.95, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.55, -0.25, -0.2], knR: [0.35, 0, 0], anR: [-0.15, 0, 0],
    spine: [0.05, 0.1, 0], head: [0, -0.35, 0],
    shL: [-1.35, -0.35, 0.25], elL: [-1.55, 0, 0],
    shR: [0.5, 0, -0.15], elR: [-1.9, 0, 0]
  }),
  punch: P({
    hipsY: -0.17, rootRy: 0.45,
    hipL: [-0.75, 0.2, 0.12], knL: [0.95, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.55, -0.25, -0.2], knR: [0.2, 0, 0], anR: [-0.25, 0, 0],
    spine: [0.12, -0.55, 0], head: [0, 0.2, 0],
    shL: [0.3, 0, 0.2], elL: [-1.9, 0, 0],
    shR: [-1.55, 0.35, 0], elR: [-0.05, 0, 0]
  }),
  kickChamber: P({
    hipsY: 0, rootRy: 0.3,
    hipL: [0, 0, 0.03], knL: [0.15, 0, 0],
    hipR: [-1.6, 0, -0.05], knR: [2.2, 0, 0], anR: [0.4, 0, 0],
    spine: [0.05, 0, 0],
    shL: [-1.3, -0.3, 0.3], elL: [-1.6, 0, 0],
    shR: [0.35, 0.1, -0.42], elR: [-1.85, 0, 0]
  }),
  kick: P({
    hipsY: 0.02, rootRy: 0.3,
    hipL: [0.1, 0, 0.03], knL: [0.1, 0, 0],
    hipR: [-2.0, 0, -0.05], knR: [0.05, 0, 0], anR: [0.6, 0, 0],
    spine: [0.3, 0, 0], head: [-0.25, 0, 0],
    shL: [-1.2, -0.3, 0.4], elL: [-1.7, 0, 0],
    shR: [0.45, 0.1, -0.45], elR: [-1.85, 0, 0]
  }),
  crane: P({
    hipsY: -0.04,
    hipL: [-1.5, 0.1, 0.05], knL: [2.1, 0, 0], anL: [0.5, 0, 0],
    hipR: [0, 0, -0.02], knR: [0.12, 0, 0],
    shL: [0.1, 0, 1.55], elL: [-0.15, 0, 0.1], wrL: [0, 0, -0.8],
    shR: [0.1, 0, -1.55], elR: [-0.15, 0, -0.1], wrR: [0, 0, 0.8]
  }),
  craneWingsDown: P({
    hipsY: -0.06,
    hipL: [-1.5, 0.1, 0.05], knL: [2.1, 0, 0], anL: [0.5, 0, 0],
    hipR: [0, 0, -0.02], knR: [0.18, 0, 0],
    shL: [0.25, 0, 0.75], elL: [-0.2, 0, 0], wrL: [0, 0, 0.6],
    shR: [0.25, 0, -0.75], elR: [-0.2, 0, 0], wrR: [0, 0, -0.6]
  }),
  beak: P({
    hipsY: -0.1, rootRy: 0.3,
    hipL: [-0.55, 0.1, 0.05], knL: [0.7, 0, 0], anL: [-0.1, 0, 0],
    hipR: [0.35, -0.1, -0.1], knR: [0.4, 0, 0],
    spine: [0.15, -0.3, 0],
    shL: [0.2, 0, 1.2], elL: [-0.3, 0, 0], wrL: [0, 0, -1.0],
    shR: [-1.5, 0.3, 0], elR: [-0.1, 0, 0], wrR: [1.2, 0, 0]
  }),
  taijiA: P({
    hipsY: -0.14,
    hipL: [-0.55, 0.4, 0], knL: [0.75, 0, 0], anL: [-0.15, 0, 0],
    hipR: [-0.55, -0.4, 0], knR: [0.75, 0, 0], anR: [-0.15, 0, 0],
    spine: [0, 0.35, 0],
    shL: [-1.3, -0.2, 0.1], elL: [-0.55, 0, 0], wrL: [0.3, 0, 0],
    shR: [-0.6, 0.3, -0.1], elR: [-0.6, 0, 0], wrR: [0.3, 0, 0]
  }),
  taijiB: P({
    hipsY: -0.14,
    hipL: [-0.55, 0.4, 0], knL: [0.75, 0, 0], anL: [-0.15, 0, 0],
    hipR: [-0.55, -0.4, 0], knR: [0.75, 0, 0], anR: [-0.15, 0, 0],
    spine: [0, -0.35, 0],
    shR: [-1.3, 0.2, -0.1], elR: [-0.55, 0, 0], wrR: [0.3, 0, 0],
    shL: [-0.6, -0.3, 0.1], elL: [-0.6, 0, 0], wrL: [0.3, 0, 0]
  }),
  pushHands: P({
    hipsY: -0.16, rootRy: 0.2,
    hipL: [-0.7, 0.15, 0.08], knL: [0.85, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.4, -0.2, -0.12], knR: [0.4, 0, 0], anR: [-0.1, 0, 0],
    spine: [0.08, -0.1, 0],
    shL: [-1.1, -0.15, 0.1], elL: [-0.8, 0, 0], wrL: [0.5, 0, 0],
    shR: [-1.0, 0.15, -0.1], elR: [-0.9, 0, 0], wrR: [0.5, 0, 0]
  }),
  liftLow: P({
    hipsY: -0.08,
    hipL: [-0.3, 0.3, 0], knL: [0.4, 0, 0], anL: [-0.1, 0, 0],
    hipR: [-0.3, -0.3, 0], knR: [0.4, 0, 0], anR: [-0.1, 0, 0],
    shL: [-0.35, -0.2, 0.05], elL: [-0.6, 0, 0], wrL: [0.8, 0, 0],
    shR: [-0.35, 0.2, -0.05], elR: [-0.6, 0, 0], wrR: [0.8, 0, 0]
  }),
  liftHigh: P({
    hipsY: 0.01,
    hipL: [0, 0.2, 0.03], knL: [0.04, 0, 0],
    hipR: [0, -0.2, -0.03], knR: [0.04, 0, 0],
    head: [-0.35, 0, 0],
    shL: [-3.0, 0, 0.15], elL: [-0.1, 0, 0], wrL: [-1.2, 0, 0],
    shR: [-3.0, 0, -0.15], elR: [-0.1, 0, 0], wrR: [-1.2, 0, 0]
  }),
  breathIn: P({
    hipsY: -0.04,
    hipL: [-0.15, 0.3, 0.05], knL: [0.2, 0, 0],
    hipR: [-0.15, -0.3, -0.05], knR: [0.2, 0, 0],
    shL: [-0.9, -0.35, 0.25], elL: [-0.9, 0, 0], wrL: [0.4, 0, 0],
    shR: [-0.9, 0.35, -0.25], elR: [-0.9, 0, 0], wrR: [0.4, 0, 0]
  }),
  breathOut: P({
    hipsY: -0.06,
    hipL: [-0.15, 0.3, 0.05], knL: [0.22, 0, 0],
    hipR: [-0.15, -0.3, -0.05], knR: [0.22, 0, 0],
    shL: [-0.35, -0.3, 0.2], elL: [-1.2, 0, 0], wrL: [-0.2, 0, 0],
    shR: [-0.35, 0.3, -0.2], elR: [-1.2, 0, 0], wrR: [-0.2, 0, 0]
  }),
  wuji: P({
    hipsY: -0.03,
    hipL: [-0.1, 0.25, 0.04], knL: [0.14, 0, 0],
    hipR: [-0.1, -0.25, -0.04], knR: [0.14, 0, 0],
    shL: [-1.0, -0.6, 0.35], elL: [-0.7, 0, 0], wrL: [0.2, 0, 0],
    shR: [-1.0, 0.6, -0.35], elR: [-0.7, 0, 0], wrR: [0.2, 0, 0]
  }),
  tiger: P({
    hipsY: -0.24, rootRy: 0.35,
    hipL: [-0.9, 0.2, 0.15], knL: [1.1, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.5, -0.3, -0.25], knR: [0.55, 0, 0], anR: [-0.1, 0, 0],
    spine: [0.2, -0.35, 0], head: [-0.2, 0.25, 0],
    shL: [-1.9, -0.2, 0.2], elL: [-0.5, 0, 0], wrL: [-0.9, 0, 0],
    shR: [-0.9, 0.4, -0.2], elR: [-0.6, 0, 0], wrR: [-0.9, 0, 0]
  }),
  tigerStrike: P({
    hipsY: -0.24, rootRy: 0.35,
    hipL: [-0.9, 0.2, 0.15], knL: [1.1, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.6, -0.3, -0.25], knR: [0.2, 0, 0], anR: [-0.3, 0, 0],
    spine: [0.25, -0.6, 0], head: [-0.2, 0.4, 0],
    shL: [-0.6, -0.2, 0.3], elL: [-1.5, 0, 0], wrL: [-0.9, 0, 0],
    shR: [-1.6, 0.4, -0.05], elR: [-0.1, 0, 0], wrR: [-1.0, 0, 0]
  }),
  cat: P({
    hipsY: -0.2,
    hipL: [-0.4, 0.25, 0.05], knL: [0.35, 0, 0], anL: [0.55, 0, 0],
    hipR: [-0.85, -0.35, -0.05], knR: [1.3, 0, 0], anR: [-0.35, 0, 0],
    spine: [0.12, 0, 0],
    shL: [-1.5, -0.2, 0.15], elL: [-0.6, 0, 0], wrL: [-0.9, 0, 0],
    shR: [-0.8, 0.3, -0.15], elR: [-1.3, 0, 0], wrR: [-0.9, 0, 0]
  }),
  drunkA: P({
    hipsY: -0.12, rootRy: 0.3, hipsRz: 0.12,
    hipL: [-0.6, 0.35, 0.25], knL: [0.8, 0, 0], anL: [-0.2, 0, -0.2],
    hipR: [0.3, -0.3, -0.1], knR: [0.5, 0, 0],
    spine: [0.1, 0.2, -0.28], head: [0.1, 0.2, 0.3],
    shL: [-0.5, 0, 0.9], elL: [-0.7, 0, 0],
    shR: [-1.7, 0.6, -0.2], elR: [-1.9, 0, 0], wrR: [0.6, 0, 0]
  }),
  drunkB: P({
    hipsY: -0.16, rootRy: -0.2, hipsRz: -0.12,
    hipR: [-0.6, -0.35, -0.25], knR: [0.8, 0, 0], anR: [-0.2, 0, 0.2],
    hipL: [0.3, 0.3, 0.1], knL: [0.5, 0, 0],
    spine: [0.15, -0.2, 0.3], head: [0.05, -0.2, -0.3],
    shR: [-0.4, 0, -1.0], elR: [-0.8, 0, 0],
    shL: [-1.6, -0.6, 0.2], elL: [-1.9, 0, 0], wrL: [0.6, 0, 0]
  }),
  drunkLow: P({
    hipsY: -0.5, rootRy: 0.2, hipsRz: 0.1,
    hipL: [-1.5, 0.5, 0.1], knL: [2.2, 0, 0], anL: [-0.4, 0, 0],
    hipR: [-0.2, -0.6, -0.6], knR: [0.4, 0, 0],
    spine: [0.4, 0.3, -0.3], head: [-0.3, 0.2, 0.3],
    shL: [0.2, 0, 1.2], elL: [-0.4, 0, 0],
    shR: [-1.8, 0.4, -0.2], elR: [-1.8, 0, 0]
  }),
  baguaA: P({
    hipsY: -0.12,
    hipL: [-0.55, 0.1, 0.05], knL: [0.7, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.15, -0.1, -0.05], knR: [0.5, 0, 0], anR: [-0.1, 0, 0],
    spine: [0.05, -0.7, 0], head: [0, -0.3, 0],
    shL: [-1.45, -0.6, 0.1], elL: [-0.35, 0, 0], wrL: [-0.6, 0, 0],
    shR: [-0.8, 0.9, -0.1], elR: [-1.2, 0, 0], wrR: [-0.4, 0, 0]
  }),
  baguaB: P({
    hipsY: -0.12,
    hipL: [0.15, 0.1, 0.05], knL: [0.5, 0, 0], anL: [-0.1, 0, 0],
    hipR: [-0.55, -0.1, -0.05], knR: [0.7, 0, 0], anR: [-0.15, 0, 0],
    spine: [0.05, -0.7, 0], head: [0, -0.3, 0],
    shL: [-1.45, -0.6, 0.1], elL: [-0.35, 0, 0], wrL: [-0.6, 0, 0],
    shR: [-0.8, 0.9, -0.1], elR: [-1.2, 0, 0], wrR: [-0.4, 0, 0]
  }),
  palmChange: P({
    hipsY: -0.2, rootRy: 1.2,
    hipL: [-0.9, 0.5, 0.05], knL: [1.2, 0, 0], anL: [-0.2, 0, 0],
    hipR: [-0.6, -0.9, -0.05], knR: [1.3, 0, 0], anR: [-0.15, 0, 0],
    spine: [0.1, 0.6, 0],
    shR: [-2.4, 0.3, -0.1], elR: [-0.4, 0, 0], wrR: [-0.6, 0, 0],
    shL: [-0.5, -0.7, 0.1], elL: [-1.6, 0, 0]
  }),
  // ---- side kick (ce chuai): chamber, then the heel drives out sideways
  sideChamber: P({
    hipsY: -0.04, rootRy: 0.9,
    hipL: [-0.1, 0.1, 0.12], knL: [0.35, 0, 0], anL: [-0.1, 0, 0],
    hipR: [-1.1, 0.2, -0.85], knR: [2.2, 0, 0], anR: [0.3, 0, 0],
    spine: [0.05, 0, 0.18], head: [0, -0.35, 0],
    shL: [-1.25, -0.3, 0.3], elL: [-1.6, 0, 0],
    shR: [-1.15, 0.45, -0.3], elR: [-2.05, 0, 0]
  }),
  sideKick: P({
    hipsY: -0.02, rootRy: 0.9,
    hipL: [0.05, 0.1, 0.16], knL: [0.12, 0, 0], anL: [-0.05, 0, 0],
    hipR: [-0.12, 0, -1.42], knR: [0.04, 0, 0], anR: [0, 0, 0.25],
    spine: [0, 0, 0.42], head: [0, -0.45, -0.2],
    shL: [-1.2, -0.3, 0.35], elL: [-1.7, 0, 0],
    shR: [-1.25, 0.5, -0.25], elR: [-2.1, 0, 0]
  }),
  // ---- drop stance (pu bu): deep squat on one leg, the other straight along the floor
  dropL: P({
    hipsY: -0.52, rootRy: 0.35,
    hipL: [-1.7, 0.55, 0.12], knL: [2.45, 0, 0], anL: [-0.6, 0, 0],
    hipR: [-0.2, -0.1, -1.3], knR: [0.02, 0, 0], anR: [0, 0, 0.3],
    spine: [0.32, -0.35, -0.12], head: [-0.15, -0.4, 0],
    shR: [-0.15, 0, -1.25], elR: [-0.1, 0, 0], wrR: [0, -1.5, 0],
    shL: [-2.7, 0.2, 0.45], elL: [-0.35, 0, 0], wrL: [1.1, 0, 0]
  }),
  // ---- elbow strike (ding zhou)
  elbowChamber: P({
    hipsY: -0.2, rootRy: 0.35,
    hipL: [-0.85, 0.2, 0.12], knL: [1.0, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.5, -0.25, -0.2], knR: [0.35, 0, 0], anR: [-0.15, 0, 0],
    spine: [0.05, 0.3, 0], head: [0, -0.4, 0],
    shL: [-1.3, -0.4, 0.3], elL: [-1.6, 0, 0],
    shR: [0.35, 0.2, -0.45], elR: [-2.3, 0, 0]
  }),
  elbow: P({
    hipsY: -0.24, rootRy: 0.35,
    hipL: [-0.95, 0.2, 0.12], knL: [1.1, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.6, -0.25, -0.2], knR: [0.2, 0, 0], anR: [-0.3, 0, 0],
    spine: [0.1, -0.65, 0], head: [0, 0.35, 0],
    shL: [-0.4, -0.2, 0.25], elL: [-2.1, 0, 0],
    shR: [-1.5, 1.05, -0.25], elR: [-2.45, 0, 0]
  }),
  // ---- double palm push (shuang tui zhang), standing palms facing forward
  palmsIn: P({
    hipsY: -0.16,
    hipL: [-0.6, 0.2, 0.1], knL: [0.75, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.4, -0.2, -0.15], knR: [0.4, 0, 0], anR: [-0.1, 0, 0],
    spine: [-0.05, 0, 0],
    shL: [-0.5, -0.25, 0.25], elL: [-2.0, 0, 0], wrL: [0, -1.4, 1.4],
    shR: [-0.5, 0.25, -0.25], elR: [-2.0, 0, 0], wrR: [0, 1.4, -1.4]
  }),
  palmsOut: P({
    hipsY: -0.2,
    hipL: [-0.85, 0.2, 0.1], knL: [1.0, 0, 0], anL: [-0.15, 0, 0],
    hipR: [0.55, -0.2, -0.15], knR: [0.1, 0, 0], anR: [-0.3, 0, 0],
    spine: [0.12, 0, 0],
    shL: [-1.45, -0.18, 0.05], elL: [-0.12, 0, 0], wrL: [0, -1.57, 1.57],
    shR: [-1.45, 0.18, -0.05], elR: [-0.12, 0, 0], wrR: [0, 1.57, -1.57]
  }),
  // ---- praying mantis: hooked hands, cat stance, snapping strikes
  mantis: P({
    hipsY: -0.2, rootRy: 0.3,
    hipL: [-0.4, 0.2, 0.05], knL: [0.4, 0, 0], anL: [0.5, 0, 0],
    hipR: [-0.85, -0.35, -0.05], knR: [1.3, 0, 0], anR: [-0.35, 0, 0],
    spine: [0.15, -0.15, 0], head: [-0.1, 0.15, 0],
    shL: [-1.35, -0.25, 0.2], elL: [-1.0, 0, 0], wrL: [1.15, 0, 0],
    shR: [-0.95, 0.35, -0.2], elR: [-1.55, 0, 0], wrR: [1.15, 0, 0]
  }),
  mantisStrike: P({
    hipsY: -0.22, rootRy: 0.3,
    hipL: [-0.7, 0.2, 0.05], knL: [0.8, 0, 0], anL: [-0.1, 0, 0],
    hipR: [0.3, -0.3, -0.05], knR: [0.5, 0, 0], anR: [-0.2, 0, 0],
    spine: [0.2, -0.4, 0], head: [-0.1, 0.35, 0],
    shL: [-1.6, -0.2, 0.15], elL: [-0.15, 0, 0], wrL: [1.25, 0, 0],
    shR: [-0.7, 0.4, -0.2], elR: [-1.8, 0, 0], wrR: [1.15, 0, 0]
  }),
  // ---- snake: low coiling stance, spear hands darting at throat height
  snakeA: P({
    hipsY: -0.3, rootRy: 0.4,
    hipL: [-1.0, 0.3, 0.1], knL: [1.25, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.35, -0.3, -0.25], knR: [0.7, 0, 0], anR: [-0.1, 0, 0],
    spine: [0.28, -0.45, 0.1], head: [-0.3, 0.4, 0],
    shL: [-1.55, -0.15, 0.1], elL: [-0.1, 0, 0], wrL: [0, -1.5, 0],
    shR: [-0.7, 0.75, -0.1], elR: [-1.7, 0, 0], wrR: [0, 1.5, 0]
  }),
  snakeB: P({
    hipsY: -0.3, rootRy: 0.4,
    hipL: [-1.0, 0.3, 0.1], knL: [1.25, 0, 0], anL: [-0.2, 0, 0],
    hipR: [0.35, -0.3, -0.25], knR: [0.7, 0, 0], anR: [-0.1, 0, 0],
    spine: [0.28, -0.05, -0.1], head: [-0.3, 0.05, 0],
    shR: [-1.6, 0.35, -0.05], elR: [-0.1, 0, 0], wrR: [0, 1.5, 0],
    shL: [-0.75, -0.6, 0.1], elL: [-1.7, 0, 0], wrL: [0, -1.5, 0]
  })
}

// Animations: either keyframe lists [pose, holdSeconds, blendRate] or loops.
// rate = how fast the pose is approached (higher = snappier)
export const ANIMS = {
  idle: { loop: true, frames: [['stance', 1.6, 4]] },
  stance: { loop: true, frames: [['stance', 1.6, 4]] },
  salute: { frames: [['rest', 0.4, 6], ['salute', 1.2, 5], ['bow', 1.0, 3], ['salute', 0.6, 4]], next: 'idle' },
  punch: { frames: [['punchChamber', 0.25, 9], ['punch', 0.35, 22], ['punchChamber', 0.25, 10], ['punch', 0.35, 22], ['stance', 0.6, 6]], next: 'idle' },
  kick: { frames: [['kickChamber', 0.35, 10], ['kick', 0.6, 16], ['kickChamber', 0.3, 9], ['stance', 0.6, 6]], next: 'idle' },
  horse: { loop: true, frames: [['horse', 1.1, 5], ['horsePunchR', 0.45, 18], ['horse', 0.6, 9], ['horsePunchL', 0.45, 18], ['horse', 0.9, 9]] },
  bowPunch: { loop: true, frames: [['stance', 0.7, 7], ['bowPunch', 0.9, 12]] },
  crane: { loop: true, frames: [['crane', 1.4, 3], ['craneWingsDown', 1.2, 3]] },
  wings: { loop: true, frames: [['crane', 0.7, 6], ['craneWingsDown', 0.7, 6]] },
  beak: { loop: true, frames: [['crane', 0.8, 5], ['beak', 0.6, 14]] },
  taiji: { loop: true, frames: [['taijiA', 2.2, 1.6], ['taijiB', 2.2, 1.6]] },
  pushHands: { loop: true, frames: [['pushHands', 1.8, 1.5], ['taijiA', 1.8, 1.5]] },
  liftSky: { loop: true, frames: [['liftLow', 2.0, 1.8], ['liftHigh', 2.4, 1.4]] },
  breath: { loop: true, frames: [['breathIn', 2.8, 1.2], ['breathOut', 2.8, 1.2]] },
  wuji: { loop: true, frames: [['wuji', 3, 1.5]] },
  tiger: { loop: true, frames: [['tiger', 0.9, 6], ['tigerStrike', 0.5, 16], ['tiger', 0.5, 8]] },
  tigerRoar: { loop: true, frames: [['cat', 0.9, 5], ['tigerStrike', 0.8, 14]] },
  cat: { loop: true, frames: [['cat', 2, 3]] },
  drunken: { loop: true, frames: [['drunkA', 1.0, 3], ['drunkB', 1.0, 3]] },
  cup: { loop: true, frames: [['drunkA', 1.0, 4], ['drunkB', 0.9, 4]] },
  drunkFall: { loop: true, frames: [['drunkA', 0.9, 4], ['drunkLow', 1.2, 4], ['drunkB', 0.9, 4]] },
  bagua: { loop: true, walkCircle: true, frames: [['baguaA', 0.55, 5], ['baguaB', 0.55, 5]] },
  palmChange: { loop: true, frames: [['baguaA', 1.0, 4], ['palmChange', 1.0, 4]] },
  sideKick: { frames: [['stance', 0.4, 6], ['sideChamber', 0.35, 10], ['sideKick', 0.55, 17], ['sideChamber', 0.3, 10], ['stance', 0.6, 6]], next: 'idle' },
  dropStance: { loop: true, frames: [['stance', 0.7, 5], ['dropL', 1.8, 3.2], ['stance', 0.6, 4]] },
  elbow: { loop: true, frames: [['elbowChamber', 0.6, 8], ['elbow', 0.5, 18], ['stance', 0.6, 7]] },
  doublePalm: { loop: true, frames: [['palmsIn', 0.9, 4], ['palmsOut', 0.8, 9]] },
  mantis: { loop: true, frames: [['mantis', 0.9, 6], ['mantisStrike', 0.35, 20], ['mantis', 0.7, 9]] },
  snake: { loop: true, frames: [['snakeA', 0.5, 11], ['snakeB', 0.5, 11]] },
  kata: {
    loop: true,
    frames: [['salute', 1.0, 4], ['stance', 0.8, 5], ['punch', 0.4, 18], ['kickChamber', 0.3, 9], ['kick', 0.5, 14], ['crane', 1.4, 6], ['taijiA', 1.2, 2.5], ['tigerStrike', 0.5, 14], ['horse', 0.8, 6], ['horsePunchR', 0.4, 18], ['wuji', 1.2, 3]]
  }
}
