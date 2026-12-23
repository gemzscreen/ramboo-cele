// HGE-REL-TANK-001 — open tank with a horizontal acceleration: surface slope, depth at the rear wall, largest acceleration without spilling.
// Situation. Original scenario and wording (ROADMAP §3).
import { tankAcceleration } from '../../../js/models/tankAcceleration.js';
import { figTankAcceleration } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-REL-TANK-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.linear-acceleration',
  archetype: 'Open tank with a horizontal acceleration: surface slope, depth at the rear wall, largest acceleration without spilling',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 3, max: 7, step: 0.25, unit: 'm' },
    H: { min: 1.5, max: 2.5, step: 0.1, unit: 'm' },
    d: { min: 0.9, max: 2, step: 0.1, unit: 'm' },
    a: { min: 0.5, max: 1.8, step: 0.1, unit: 'm/s²' },
  },
  constraints: [
    { rule: 'depth at rest between 55% and 80% of the wall height', test: (v) => v.d / v.H >= 0.55 && v.d / v.H <= 0.8 },
    { rule: 'rise at the rear wall between 25% and 85% of the free height', test: (v) => { const k = (v.a * v.L) / 19.62 / (v.H - v.d); return k >= 0.25 && k <= 0.85; } },
  ],

  stem: 'A water truck carries an open rectangular tank {L} m long with walls {H} m high. The tank holds water {d} m deep at rest. On a level road the truck speeds up at a constant {a} m/s² along the length of the tank. Use g = 9.81 m/s².',

  figure: figTankAcceleration,
  model: tankAcceleration,
  live: null,

  items: [
    {
      ask: 'What angle does the water surface make with the horizontal?',
      pick: 'angle', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveSlopeInPercent', value: (v, r) => (100 * v.a) / 9.81 },
        { name: 'gaveAngleWithVertical', value: (v, r) => 90 - r.angle },
        { name: 'usedFreeHeightOverHalfLength', value: (v, r) => (Math.atan((v.H - v.d) / (v.L / 2)) * 180) / Math.PI },
        { name: 'doubledTheAngle', value: (v, r) => 2 * r.angle },
        { name: 'usedHalfTheSlope', value: (v, r) => (Math.atan(v.a / 19.62) * 180) / Math.PI },
      ],
    },
    {
      ask: 'Determine the depth of the water at the rear wall.',
      pick: 'rear', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveFrontDepth', value: (v, r) => r.front },
        { name: 'usedFullLength', value: (v, r) => v.d + 2 * r.rise },
        { name: 'gaveRiseOnly', value: (v, r) => r.rise },
        { name: 'usedQuarterLength', value: (v, r) => v.d + r.rise / 2 },
        { name: 'gaveWallHeight', value: (v, r) => v.H },
      ],
      valid: (x, v) => x <= v.H,
    },
    {
      ask: 'What is the largest constant acceleration at which no water spills?',
      pick: 'amax', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'usedFullLength', value: (v, r) => r.amax / 2 },
        { name: 'usedWallHeight', value: (v, r) => (2 * 9.81 * v.H) / v.L },
        { name: 'usedDepthAtRest', value: (v, r) => (2 * 9.81 * v.d) / v.L },
        { name: 'tookFreeHeightAfterTheRise', value: (v, r) => (2 * 9.81 * (v.H - r.rear)) / v.L },
        { name: 'usedQuarterLength', value: (v, r) => 2 * r.amax },
      ],
      valid: (x) => x < 9,
    },
  ],

  solution: (v, r) => [
    `The surface stands at right angles to the resultant of gravity and the reversed acceleration: tan θ = a/g = ${v.a}/9.81 = ${g(v.a / 9.81)}, so θ = ${f(r.angle)}°.`,
    `The surface turns about the middle of the tank, since no water is lost. The rise at the rear is (L/2) tan θ = ${g(v.L / 2)}(${g(v.a / 9.81)}) = ${g(r.rise)} m, so the depth there is ${v.d} + ${g(r.rise)} = ${f(r.rear)} m.`,
    `Water is about to spill when the rise equals the free height ${v.H} − ${v.d} = ${g(v.H - v.d)} m: a = 2g(${g(v.H - v.d)})/L = 2(9.81)(${g(v.H - v.d)})/${v.L} = ${f(r.amax)} m/s². The front depth is then ${g(2 * v.d - v.H)} m, so the bottom stays covered.`,
  ],

  refs: ['Relative equilibrium, horizontal acceleration: tan θ = a/g, volume unchanged'],

  // Hand-solved: tan θ = 0.152905, θ = 8.694°; rear 1.4 + 0.3823 = 1.782; amax = 19.62(0.6)/5 = 2.354.
  reference_instance: { vars: { L: 5, H: 2, d: 1.4, a: 1.5 }, answers: ['8.69', '1.78', '2.35'] },

  status: 'verified',
  bank_version: null,
};
