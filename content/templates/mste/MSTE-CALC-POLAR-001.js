// MSTE-CALC-POLAR-001 — pond with a polar outline: its area.
// Single item. Original scenario and wording (ROADMAP §3).
import { polarPond } from '../../../js/models/polarPond.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-POLAR-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Pond with a polar outline: its area',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 8, max: 25, step: 0.5, unit: 'm' },
    b: { min: 4, max: 20, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the outline is clearly not a circle', test: (v) => v.b >= 0.4 * v.a && v.b <= 0.9 * v.a },
  ],

  stem: 'The edge of a park pond is set out from a stake inside it. In the direction θ, measured from a fixed line, the edge is r = {a} + {b} cos θ meters from the stake.',

  figure: null,
  model: polarPond,
  live: null,

  items: [
    {
      ask: 'Determine the area of the pond.',
      pick: 'S', unit: 'm²', sig: 3,
      distractors: [
        { name: 'circleOnly', value: (v, r) => Math.PI * v.a * v.a },
        { name: 'leftOutHalf', value: (v, r) => Math.PI * (v.a * v.a + v.b * v.b) },
        { name: 'noHalfInFront', value: (v, r) => 2 * r.S },
        { name: 'subtracted', value: (v, r) => Math.PI * (v.a * v.a - (v.b * v.b) / 2) },
        { name: 'farthestPoint', value: (v, r) => Math.PI * (v.a + v.b) ** 2 },
        { name: 'halfTurn', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `Area = ½∫r² dθ from 0 to 2π = ½∫(${v.a}² + 2(${v.a})(${v.b}) cos θ + ${v.b}² cos² θ) dθ.`,
    `Over a full turn, cos θ adds up to zero and cos² θ gives π.`,
    `Area = ½[2π(${v.a})² + π(${v.b})²] = π(${v.a}² + ${v.b}²/2) = ${say(r.S)} m².`,
  ],

  refs: ['Calculus: area in polar coordinates'],

  // Hand-solved: pi(100 + 18).
  reference_instance: { vars: { a: 10, b: 6 }, answers: ['371'] },

  status: 'verified',
  bank_version: null,
};
