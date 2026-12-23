// MSTE-EDA-TWOBATCH-001 — two batches of tests put together: standard deviation of all results.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoBatches } from '../../../js/models/twoBatches.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-TWOBATCH-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Two batches of tests put together: standard deviation of all results',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    n1: { min: 6, max: 15, step: 1, unit: 'tests' },
    m1: { min: 24, max: 32, step: 0.5, unit: 'MPa' },
    s1: { min: 1.5, max: 3, step: 0.1, unit: 'MPa' },
    n2: { min: 6, max: 15, step: 1, unit: 'tests' },
    m2: { min: 24, max: 34, step: 0.5, unit: 'MPa' },
    s2: { min: 1.5, max: 3.5, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the means differ by 3 to 7 MPa', test: (v) => Math.abs(v.m1 - v.m2) >= 3 && Math.abs(v.m1 - v.m2) <= 7 },
    { rule: 'the standard deviations differ', test: (v) => Math.abs(v.s1 - v.s2) >= 0.3 },
  ],

  stem: 'Concrete for one floor came from two plants. The {n1} cylinders from the first plant have a mean strength of {m1} MPa and a sample standard deviation of {s1} MPa. The {n2} cylinders from the second plant have a mean of {m2} MPa and a sample standard deviation of {s2} MPa.',

  figure: null,
  model: twoBatches,
  live: null,

  items: [
    {
      ask: 'Determine the sample standard deviation of all the cylinders taken together as one set.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutMeans', value: (v, r) => r.sp },
        { name: 'tookMean', value: (v, r) => (v.s1 + v.s2) / 2 },
        { name: 'addedThem', value: (v, r) => v.s1 + v.s2 },
        { name: 'usedRootOfSquares', value: (v, r) => Math.hypot(v.s1, v.s2) },
        { name: 'usedHalfDifference', value: (v, r) => Math.abs(v.m1 - v.m2) / 2 },
        { name: 'addedHalfDifference', value: (v, r) => r.sp + Math.abs(v.m1 - v.m2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Mean of all: [${v.n1}(${v.m1}) + ${v.n2}(${v.m2})]/${v.n1 + v.n2} = ${g(r.m)} MPa.`,
    `Scatter within the batches: ${v.n1 - 1}(${v.s1})² + ${v.n2 - 1}(${v.s2})² = ${g(r.sp ** 2 * (v.n1 + v.n2 - 2))}.`,
    `Scatter between the batches: ${v.n1}(${g(v.m1 - r.m)})² + ${v.n2}(${g(v.m2 - r.m)})² = ${g(r.s ** 2 * (v.n1 + v.n2 - 1) - r.sp ** 2 * (v.n1 + v.n2 - 2))}.`,
    `s = √[(${g(r.sp ** 2 * (v.n1 + v.n2 - 2))} + ${g(r.s ** 2 * (v.n1 + v.n2 - 1) - r.sp ** 2 * (v.n1 + v.n2 - 2))})/(${v.n1 + v.n2} − 1)] = ${say(r.s)} MPa. The different means add to the scatter, so this is larger than the pooled value of ${g(r.sp)} MPa.`,
  ],

  refs: ['Statistics: combining samples, sums of squares within and between'],

  // Hand-solved: mean 31; 162 + 150 = 312; √(312/24) = 3.606.
  reference_instance: { vars: { n1: 10, m1: 28, s1: 2, n2: 15, m2: 33, s2: 3 }, answers: ['3.61'] },

  status: 'verified',
  bank_version: null,
};
