// MSTE-CALC-ROOFPOND-001 — water on a sagged roof: weight by a double integral.
// Single item. Original scenario and wording (ROADMAP §3).
import { sagPond } from '../../../js/models/sagPond.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-ROOFPOND-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Water on a sagged roof: weight by a double integral',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 5, max: 16, step: 0.5, unit: 'm' },
    b: { min: 4, max: 10, step: 0.5, unit: 'm' },
    d: { min: 30, max: 120, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the length is the longer side', test: (v) => v.a > v.b },
  ],

  stem: 'A flat steel roof panel has sagged, and rainwater stands on it. The panel measures {a} m by {b} m, and its edges stay level. The depth of the water is d sin(πx/a) sin(πy/b), with d = {d} mm in the middle and zero along the edges. Water weighs 9.81 kN/m³.',

  figure: null,
  model: sagPond,
  live: null,

  items: [
    {
      ask: 'What is the weight of the water?',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullDepth', value: (v, r) => (9.81 * v.a * v.b * v.d) / 1000 },
        { name: 'quarter', value: (v, r) => (9.81 * v.a * v.b * v.d) / 4000 },
        { name: 'oneDirection', value: (v, r) => (2 * 9.81 * v.a * v.b * v.d) / (1000 * Math.PI) },
        { name: 'paraboloid', value: (v, r) => (9.81 * v.a * v.b * v.d) / 2000 },
        { name: 'missedTwo', value: (v, r) => (2 * 9.81 * v.a * v.b * v.d) / (1000 * Math.PI ** 2) },
        { name: 'pyramid', value: (v, r) => (9.81 * v.a * v.b * v.d) / 3000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `V = ∫₀<sup>b</sup>∫₀<sup>a</sup> d sin(πx/a) sin(πy/b) dx dy. The two integrals can be done one after the other.`,
    `∫₀<sup>a</sup> sin(πx/a) dx = 2a/π, and likewise 2b/π, so V = 4abd/π².`,
    `V = 4(${v.a})(${v.b})(${v.d / 1000})/π² = ${g(r.V)} m³. W = 9.81(${g(r.V)}) = ${say(r.W)} kN. This weight makes the panel sag more, and then it holds even more water.`,
  ],

  refs: ['Calculus: double integrals'],

  // Hand-solved: 4(12)(6)(0.08)/pi^2 = 2.33444 m3; x 9.81 = 22.901.
  reference_instance: { vars: { a: 12, b: 6, d: 80 }, answers: ['22.9'] },

  status: 'verified',
  bank_version: null,
};
