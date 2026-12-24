// MSTE-QS-SCALE-001 — early estimate: cost of a plant from an older plant of another size.
// Single item. Original scenario and wording (ROADMAP §3).
import { scaledCost } from '../../../js/models/scaledCost.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-SCALE-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Early estimate: cost of a plant from an older plant of another size',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 20, max: 90, step: 1, unit: 'million pesos' },
    Q1: { min: 1000, max: 3000, step: 200, unit: 'm³/day' },
    Q2: { min: 3600, max: 9000, step: 200, unit: 'm³/day' },
    x: { min: 0.55, max: 0.8, step: 0.05, unit: '' },
    I1: { min: 95, max: 120, step: 1, unit: '' },
    I2: { min: 130, max: 180, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the new plant is 1.6 to 5 times as large', test: (v) => v.Q2 >= 1.6 * v.Q1 && v.Q2 <= 5 * v.Q1 },
  ],

  stem: 'A water treatment plant for {Q1} m³ a day cost {C} million pesos when the cost index stood at {I1}. An early estimate is needed for a plant of the same kind for {Q2} m³ a day. The index is now {I2}. For such plants the cost at equal prices grows with the size to the power {x}.',

  figure: null,
  model: scaledCost,
  live: null,

  items: [
    {
      ask: 'Estimate the cost of the new plant at present prices.',
      pick: 'N', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'inProportion', value: (v, r) => (v.C * v.Q2 * r.j) / v.Q1 },
        { name: 'leftOutIndex', value: (v, r) => v.C * r.f },
        { name: 'leftOutSize', value: (v, r) => v.C * r.j },
        { name: 'indexTurned', value: (v, r) => (v.C * r.f) / r.j },
        { name: 'powerOnBoth', value: (v, r) => v.C * r.f * r.j ** v.x },
        { name: 'exponentTimes', value: (v, r) => (v.C * v.x * v.Q2 * r.j) / v.Q1 },
        { name: 'proportionNoIndex', value: (v, r) => (v.C * v.Q2) / v.Q1 },
        { name: 'otherExponent', value: (v, r) => v.C * (v.Q2 / v.Q1) ** (1 - v.x) * r.j },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `Size: (${v.Q2}/${v.Q1})<sup>${v.x}</sup> = ${g(r.f)}. The exponent is below 1, so a larger plant costs less for each cubic metre.`,
    `Prices: ${v.I2}/${v.I1} = ${g(r.j)}.`,
    `New plant: ${v.C}(${g(r.f)})(${g(r.j)}) = ${say(r.N)} million pesos.`,
  ],

  refs: ['Cost estimating: cost-capacity exponent, cost index'],

  // Hand-solved: 40(2)(1.2) = 96.
  reference_instance: { vars: { C: 40, Q1: 1000, Q2: 4000, x: 0.5, I1: 100, I2: 120 }, answers: ['96.0'] },

  status: 'verified',
  bank_version: null,
};
