// PSAD-EM-ROPELIFT-001 — truck that lifts a load by a rope over a pulley: height, speed, pull in the rope.
// Situation. Original scenario and wording (ROADMAP §3).
import { ropeLift } from '../../../js/models/ropeLift.js';
import { figRopeLift } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ROPELIFT-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Truck that lifts a load by a rope over a pulley: height, speed, pull in the rope',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 4, max: 10, step: 0.5, unit: 'm' },
    x: { min: 2.5, max: 12, step: 0.5, unit: 'm' },
    v: { min: 1, max: 3.5, step: 0.25, unit: 'm/s' },
    m: { min: 200, max: 1200, step: 50, unit: 'kg' },
  },
  constraints: [
    { rule: 'the angle of the rope is ordinary', test: (v) => v.x >= 0.4 * v.h && v.x <= 1.6 * v.h },
    { rule: 'the acceleration shows', test: (v) => { let r; try { r = ropeLift(v); } catch { return false; } return r.a >= 0.35; } },
  ],

  stem: 'A load of {m:comma} kg is raised by a rope that passes over a small pulley and down to the hook of a truck. The pulley is {h} m above the hook. At the start the rope between the pulley and the hook is upright and tight. The truck then drives away on level ground at a steady {v} m/s. Consider the moment when it has gone {x} m. The rope does not stretch. Take g = 9.81 m/s². Neglect its weight and the friction of the pulley.',

  figure: figRopeLift,
  model: ropeLift,
  live: null,

  items: [
    {
      ask: 'How far has the load risen?',
      pick: 'up', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveDistanceDriven', value: (v, r) => v.x },
        { name: 'gaveRopeLength', value: (v, r) => r.r },
        { name: 'subtractedDistance', value: (v, r) => r.r - v.x },
        { name: 'usedDifferenceOfSquares', value: (v, r) => Math.sqrt(Math.abs(v.x ** 2 - v.h ** 2)) },
        { name: 'tookHalf', value: (v, r) => v.x / 2 },
        { name: 'usedShortArcRule', value: (v, r) => v.x ** 2 / (2 * v.h) },
        { name: 'usedPartAlongRope', value: (v, r) => v.x ** 2 / r.r },
        { name: 'subtractedHeightFromDistance', value: (v, r) => Math.abs(v.x - v.h) },
      ],
      valid: (x, v) => x > 0.1 && x <= v.x,
    },
    {
      ask: 'Determine the speed of the load.',
      pick: 's', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'gaveTruckSpeed', value: (v, r) => v.v },
        { name: 'usedHeight', value: (v, r) => (v.v * v.h) / r.r },
        { name: 'dividedByCosine', value: (v, r) => (v.v * r.r) / v.x },
        { name: 'usedTangent', value: (v, r) => (v.v * v.x) / v.h },
        { name: 'usedRatioOfRise', value: (v, r) => (v.v * r.up) / v.x },
        { name: 'tookHalf', value: (v, r) => v.v / 2 },
        { name: 'usedSquareOfRatio', value: (v, r) => (v.v * v.x ** 2) / r.r ** 2 },
      ],
      valid: (x, v) => x < v.v,
    },
    {
      ask: 'Determine the pull in the rope.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutAcceleration', value: (v, r) => (9.81 * v.m) / 1000 },
        { name: 'subtractedAcceleration', value: (v, r) => (v.m * (9.81 - r.a)) / 1000 },
        { name: 'usedCurvedPath', value: (v, r) => (v.m * (9.81 + v.v ** 2 / r.r)) / 1000 },
        { name: 'usedSpeedSquaredOverHeight', value: (v, r) => (v.m * (9.81 + v.v ** 2 / v.h)) / 1000 },
        { name: 'dividedByCosine', value: (v, r) => (0.00981 * v.m * r.r) / v.x },
        { name: 'usedAcrossPart', value: (v, r) => (0.00981 * v.m * v.x) / r.r },
      ],
    },
  ],

  solution: (v, r) => [
    `Rope from the pulley to the truck: r = √(${v.h}² + ${v.x}²) = ${g(r.r)} m. The load rises by the added length, ${g(r.r)} − ${v.h} = ${say(r.up)} m.`,
    `From r² = h² + x²: r(dr/dt) = x(dx/dt), so the load moves at ${v.v}(${v.x})/${g(r.r)} = ${say(r.s)} m/s.`,
    `Once more: a = v²h²/r³ = ${v.v}²(${v.h})²/${g(r.r)}³ = ${g(r.a)} m/s², upward, although the truck does not speed up.`,
    `Pull: ${v.m}(9.81 + ${g(r.a)})/1000 = ${say(r.T)} kN.`,
  ],

  refs: ['Engineering mechanics: dependent motion, Newton’s second law'],

  // Hand-solved: √(36 + 64) − 6 = 4.00; 4(8)/10 = 3.20 with v = 4; a = 16(36)/1000 = 0.576, 0.5(10.386) = 5.19.
  reference_instance: { vars: { h: 6, x: 8, v: 4, m: 500 }, answers: ['4.00', '3.20', '5.19'] },

  status: 'verified',
  bank_version: null,
};
