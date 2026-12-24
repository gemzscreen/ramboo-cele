// MSTE-NM-THREEEIGHTHS-001 — simpson’s three-eighths rule: area of a river section.
// Single item. Original scenario and wording (ROADMAP §3).
import { threeEighths } from '../../../js/models/threeEighths.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-THREEEIGHTHS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Simpson’s three-eighths rule: area of a river section',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 9, max: 36, step: 3, unit: 'm' },
    y0: { min: 0.4, max: 1.6, step: 0.1, unit: 'm' },
    y1: { min: 2, max: 4.5, step: 0.1, unit: 'm' },
    y2: { min: 2, max: 4.5, step: 0.1, unit: 'm' },
    y3: { min: 0.4, max: 1.6, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the four depths differ', test: (v) => new Set([v.y0, v.y1, v.y2, v.y3]).size === 4 },
  ],

  stem: 'Between two walls a river is {L} m wide. Its depth was measured at four points at equal spaces, from one wall to the other: {y0}, {y1}, {y2} and {y3} m.',

  figure: null,
  model: threeEighths,
  live: null,

  items: [
    {
      ask: 'Find the area of the section by Simpson’s three-eighths rule.',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'trapezoids', value: (v, r) => r.trap },
        { name: 'wrongSpacing', value: (v, r) => (3 * r.A) / 4 },
        { name: 'oneThirdFactors', value: (v, r) => (v.L * (v.y0 + 4 * v.y1 + 2 * v.y2 + v.y3)) / 9 },
        { name: 'plainMean', value: (v, r) => (v.L * (v.y0 + v.y1 + v.y2 + v.y3)) / 4 },
        { name: 'leftOutThree', value: (v, r) => (v.L * (v.y0 + v.y1 + v.y2 + v.y3)) / 8 },
        { name: 'spacingAsLength', value: (v, r) => r.A / 3 },
        { name: 'middleOnly', value: (v, r) => (v.L * (v.y1 + v.y2)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.015 * r.A,
    },
  ],

  solution: (v, r) => [
    `The spacing is h = ${v.L}/3 = ${g(v.L / 3)} m.`,
    `A = (3h/8)(y₀ + 3y₁ + 3y₂ + y₃) = (3(${g(v.L / 3)})/8)[${v.y0} + 3(${v.y1}) + 3(${v.y2}) + ${v.y3}] = ${say(r.A)} m². The one-third rule cannot be used here, because it needs an even number of strips.`,
  ],

  refs: ['Numerical methods: Simpson’s three-eighths rule'],

  // Hand-solved: 12(1 + 9.9 + 12 + 0.5)/8.
  reference_instance: { vars: { L: 12, y0: 1, y1: 3.3, y2: 4, y3: 0.5 }, answers: ['35.1'] },

  status: 'verified',
  bank_version: null,
};
