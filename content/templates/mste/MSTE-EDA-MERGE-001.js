// MSTE-EDA-MERGE-001 — two batches put together: standard deviation of all results.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { mergedSpread } from '../../../js/models/mergedSpread.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-MERGE-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Two batches put together: standard deviation of all results',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n1: { min: 6, max: 20, step: 1, unit: 'cylinders' },
    n2: { min: 6, max: 20, step: 1, unit: 'cylinders' },
    m1: { min: 24, max: 34, step: 0.5, unit: 'MPa' },
    m2: { min: 24, max: 34, step: 0.5, unit: 'MPa' },
    s1: { min: 1.5, max: 4, step: 0.1, unit: 'MPa' },
    s2: { min: 1.5, max: 4, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the means differ by 2 to 6 MPa', test: (v) => Math.abs(v.m1 - v.m2) >= 2 && Math.abs(v.m1 - v.m2) <= 6 },
    { rule: 'the batches differ in size and spread', test: (v) => v.n1 !== v.n2 && Math.abs(v.s1 - v.s2) >= 0.3 },
  ],

  stem: 'A laboratory reports two batches of the same concrete mix. Batch 1 has {n1} cylinders with a mean strength of {m1} MPa and a sample standard deviation of {s1} MPa. Batch 2 has {n2} cylinders with a mean of {m2} MPa and a sample standard deviation of {s2} MPa. The single results are lost.',

  figure: null,
  model: mergedSpread,
  live: null,

  items: [
    {
      ask: 'Determine the sample standard deviation of all the cylinders taken together as one group.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutDifferenceOfMeans', value: (v, r) => Math.sqrt(r.inside / (v.n1 + v.n2 - 2)) },
        { name: 'tookPlainMean', value: (v, r) => (v.s1 + v.s2) / 2 },
        { name: 'tookWeightedMean', value: (v, r) => (v.n1 * v.s1 + v.n2 * v.s2) / (v.n1 + v.n2) },
        { name: 'addedBoth', value: (v, r) => Math.hypot(v.s1, v.s2) },
        { name: 'gaveStandardErrorOfDifference', value: (v, r) => Math.sqrt((v.s1 * v.s1) / v.n1 + (v.s2 * v.s2) / v.n2) },
        { name: 'countedOnlyBetween', value: (v, r) => Math.sqrt(r.between / (v.n1 + v.n2 - 1)) },
        { name: 'addedWholeDifference', value: (v, r) => Math.abs(v.m1 - v.m2) + (v.s1 + v.s2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Mean of all: [${v.n1}(${v.m1}) + ${v.n2}(${v.m2})]/${v.n1 + v.n2} = ${g(r.m)} MPa.`,
    `Squares within the batches: ${v.n1 - 1}(${v.s1})² + ${v.n2 - 1}(${v.s2})² = ${g(r.inside)}.`,
    `Squares from the distance of each batch mean to the mean of all: ${v.n1}(${v.m1} − ${g(r.m)})² + ${v.n2}(${v.m2} − ${g(r.m)})² = ${g(r.between)}.`,
    `s = √[(${g(r.inside)} + ${g(r.between)})/${v.n1 + v.n2 - 1}] = ${say(r.s)} MPa. The pooled value within the batches is only √[${g(r.inside)}/${v.n1 + v.n2 - 2}] = ${g(Math.sqrt(r.inside / (v.n1 + v.n2 - 2)))} MPa. The total is larger because the means differ.`,
  ],

  refs: ['Statistics: standard deviation of combined groups'],

  // Hand-solved: mean 31; 9(4) + 14(9) = 162; 90 + 60 = 150; √(312/24) = 3.61.
  reference_instance: { vars: { n1: 10, n2: 15, m1: 28, m2: 33, s1: 2, s2: 3 }, answers: ['3.61'] },

  status: 'verified',
  bank_version: null,
};
