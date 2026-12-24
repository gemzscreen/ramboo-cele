// MSTE-EDA-LOWFENCE-001 — cylinder strengths with one very low value: limit for outliers from the quartiles.
// Single item. Original scenario and wording (ROADMAP §3).
import { lowFence } from '../../../js/models/lowFence.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-LOWFENCE-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Cylinder strengths with one very low value: limit for outliers from the quartiles',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 24, max: 34, step: 0.1, unit: 'MPa' },
    b: { min: 26, max: 40, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common spread', test: (v) => v.b - v.a >= 1.8 && v.b - v.a <= 5 },
  ],

  stem: 'A laboratory lists the strengths of 60 concrete cylinders from the same mix. The first quartile is {a} MPa, and the third quartile is {b} MPa. One cylinder is much weaker than the others. The laboratory checks such a value as an outlier if it is more than 1.5 times the interquartile range below the first quartile.',

  figure: null,
  model: lowFence,
  live: null,

  items: [
    {
      ask: 'Below what strength is a cylinder checked as an outlier?',
      pick: 'lo', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'oneSpread', value: (v, r) => v.a - r.d },
        { name: 'fromThird', value: (v, r) => v.b - 1.5 * r.d },
        { name: 'halfSpread', value: (v, r) => v.a - 0.75 * r.d },
        { name: 'farLimit', value: (v, r) => v.a - 3 * r.d },
        { name: 'threeFromMiddle', value: (v, r) => (v.a + v.b) / 2 - 3 * r.d },
        { name: 'twoSpreads', value: (v, r) => v.a - 2 * r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.lo) >= 0.015 * r.lo,
    },
  ],

  solution: (v, r) => [
    `The interquartile range is ${v.b} − ${v.a} = ${g(r.d)} MPa. The middle half of the cylinders lies in it.`,
    `1.5 times this range is ${g(1.5 * r.d)} MPa.`,
    `The limit is ${v.a} − ${g(1.5 * r.d)} = ${say(r.lo)} MPa. A value below it is not thrown away at once. The laboratory first looks for a reason, such as a badly capped cylinder.`,
  ],

  refs: ['Data analysis: quartiles and outliers'],

  // Hand-solved: 32.2 - 28.6 = 3.6; 28.6 - 5.4 = 23.2.
  reference_instance: { vars: { a: 28.6, b: 32.2 }, answers: ['23.2'] },

  status: 'verified',
  bank_version: null,
};
