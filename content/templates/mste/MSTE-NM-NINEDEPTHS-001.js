// MSTE-NM-NINEDEPTHS-001 — pit with nine measured depths: volume by Simpson’s rule in both directions.
// Single item. Original scenario and wording (ROADMAP §3).
import { nineDepths } from '../../../js/models/nineDepths.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-NINEDEPTHS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Pit with nine measured depths: volume by Simpson’s rule in both directions',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 20, max: 60, step: 2, unit: 'm' },
    B: { min: 12, max: 40, step: 2, unit: 'm' },
    a: { min: 0.8, max: 2.5, step: 0.1, unit: 'm' },
    b: { min: 1.2, max: 3.5, step: 0.1, unit: 'm' },
    c: { min: 1.6, max: 4.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a pit that is deepest at its center', test: (v) => v.b >= v.a + 0.2 && v.c >= v.b + 0.2 && v.c <= 3 * v.a },
    { rule: 'longer than wide', test: (v) => v.L >= v.B },
  ],

  stem: 'A rectangular pit is {L} m long and {B} m wide. Its depth is {a} m at all four corners, {b} m at the middle of all four sides and {c} m at the center.',

  figure: null,
  model: nineDepths,
  live: null,

  items: [
    {
      ask: 'Estimate the volume of the pit with Simpson’s one-third rule in both directions.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'meanOfNine', value: (v, r) => (v.L * v.B * (4 * v.a + 4 * v.b + v.c)) / 9 },
        { name: 'trapezoids', value: (v, r) => (v.L * v.B * (v.a + 2 * v.b + v.c)) / 4 },
        { name: 'meanOfThree', value: (v, r) => (v.L * v.B * (v.a + v.b + v.c)) / 3 },
        { name: 'ruleOnce', value: (v, r) => (v.L * v.B * (v.a + 4 * v.b + v.c)) / 6 },
        { name: 'deepestEverywhere', value: (v, r) => v.L * v.B * v.c },
        { name: 'sixthForNinth', value: (v, r) => 1.5 * r.V },
        { name: 'eighthForNinth', value: (v, r) => 1.125 * r.V },
        { name: 'sidesOnly', value: (v, r) => v.L * v.B * v.b },
        { name: 'cornersOnly', value: (v, r) => v.L * v.B * v.a },
        { name: 'centerWeightTwo', value: (v, r) => (v.L * v.B * (v.a + 4 * v.b + 2 * v.c)) / 7 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Across the pit the rule has the weights 1, 4, 1, and along the pit again 1, 4, 1. So a corner counts 1, the middle of a side counts 4 and the center counts 16. The sum of the weights is 36.`,
    `Mean depth: [4(1)(${v.a}) + 4(4)(${v.b}) + 16(${v.c})]/36 = ${g((v.a + 4 * v.b + 4 * v.c) / 9)} m.`,
    `V = ${v.L}(${v.B})(${g((v.a + 4 * v.b + 4 * v.c) / 9)}) = ${say(r.V)} m³.`,
  ],

  refs: ['Numerical methods: Simpson’s rule for a double integral'],

  // Hand-solved: 720(1.5 + 9.6 + 12)/9 = 1848.
  reference_instance: { vars: { L: 30, B: 24, a: 1.5, b: 2.4, c: 3 }, answers: ['1850'] },

  status: 'verified',
  bank_version: null,
};
