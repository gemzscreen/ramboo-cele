// MSTE-CALC-TWOLAMPS-001 — darkest point between two lamps of different strength.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoLamps } from '../../../js/models/twoLamps.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-TWOLAMPS-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Darkest point between two lamps of different strength',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    I1: { min: 500, max: 2000, step: 50, unit: 'cd' },
    I2: { min: 100, max: 900, step: 50, unit: 'cd' },
    d: { min: 12, max: 50, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'one lamp is clearly stronger', test: (v) => v.I1 >= 1.8 * v.I2 && v.I1 <= 8 * v.I2 },
  ],

  stem: 'Two small lamps stand {d} m apart in a dark tunnel. Their strengths are {I1} cd and {I2} cd. At a distance x from a lamp of strength I, the light is I/x². At a point on the straight line between the lamps, add the light of both.',

  figure: null,
  model: twoLamps,
  live: null,

  items: [
    {
      ask: 'How far from the stronger lamp is the darkest point of this line?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'equalLight', value: (v, r) => (v.d * Math.sqrt(v.I1)) / (Math.sqrt(v.I1) + Math.sqrt(v.I2)) },
        { name: 'byStrength', value: (v, r) => (v.d * v.I1) / (v.I1 + v.I2) },
        { name: 'fromWeaker', value: (v, r) => v.d - r.x },
        { name: 'middle', value: (v, r) => v.d / 2 },
        { name: 'fourthRoot', value: (v, r) => (v.d * v.I1 ** 0.25) / (v.I1 ** 0.25 + v.I2 ** 0.25) },
        { name: 'squares', value: (v, r) => (v.d * v.I1 ** 2) / (v.I1 ** 2 + v.I2 ** 2) },
        { name: 'rootWeaker', value: (v, r) => (v.d * Math.sqrt(v.I2)) / (Math.sqrt(v.I1) + Math.sqrt(v.I2)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `E = ${v.I1}/x² + ${v.I2}/(${v.d} − x)². At the lowest value dE/dx = −2(${v.I1})/x³ + 2(${v.I2})/(${v.d} − x)³ = 0. So x/(${v.d} − x) = ∛(${v.I1}/${v.I2}) = ${g(r.a / r.b)}, and x = ${v.d}(${g(r.a / r.b)})/(1 + ${g(r.a / r.b)}) = ${say(r.x)} m. The light there is ${g(r.E)} lx. The square root of the ratio would give the point where both lamps give the same light, which is not the darkest one.`,
  ],

  refs: ['Differential calculus: minima'],

  // Hand-solved: 1600 and 200 cd, 27 m: cube roots 2 to 1: 27(2/3) = 18.
  reference_instance: { vars: { I1: 1600, I2: 200, d: 27 }, answers: ['18.0'] },

  status: 'verified',
  bank_version: null,
};
