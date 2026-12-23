// MSTE-EDA-POOLED-001 — two means with equal spread: value of t.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pooledT } from '../../../js/models/pooledT.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-POOLED-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Two means with equal spread: value of t',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n1: { min: 5, max: 16, step: 1, unit: 'tests' },
    n2: { min: 5, max: 16, step: 1, unit: 'tests' },
    m1: { min: 28, max: 36, step: 0.2, unit: 'MPa' },
    m2: { min: 24, max: 34, step: 0.2, unit: 'MPa' },
    s1: { min: 1.5, max: 4, step: 0.1, unit: 'MPa' },
    s2: { min: 1.5, max: 4, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'A is stronger, and the counts and spreads differ', test: (v) => v.m1 >= v.m2 + 1 && Math.abs(v.n1 - v.n2) >= 2 && Math.abs(v.s1 - v.s2) >= 0.4 && Math.max(v.s1, v.s2) <= 1.8 * Math.min(v.s1, v.s2) },
    { rule: 't is 1 to 5', test: (v) => { let r; try { r = pooledT(v); } catch { return false; } return r.t >= 1 && r.t <= 5; } },
  ],

  stem: 'Concrete from two suppliers is compared. For supplier A, {n1} cylinders have a mean strength of {m1} MPa and a sample standard deviation of {s1} MPa. For supplier B, {n2} cylinders have a mean of {m2} MPa and a sample standard deviation of {s2} MPa. Assume that the two populations are normal and have the same standard deviation.',

  figure: null,
  model: pooledT,
  live: null,

  items: [
    {
      ask: 'Determine the value of t for the test that the two mean strengths are equal.',
      pick: 't', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutCounts', value: (v, r) => Math.abs(v.m1 - v.m2) / r.sp },
        { name: 'usedAllTestsAsOneSample', value: (v, r) => (Math.abs(v.m1 - v.m2) * Math.sqrt(v.n1 + v.n2)) / r.sp },
        { name: 'usedOnlyFirstCount', value: (v, r) => (Math.abs(v.m1 - v.m2) * Math.sqrt(v.n1)) / r.sp },
        { name: 'leftOutRootOfCounts', value: (v, r) => Math.abs(v.m1 - v.m2) / (r.sp * (1 / v.n1 + 1 / v.n2)) },
        { name: 'addedDeviations', value: (v, r) => (Math.abs(v.m1 - v.m2)) / ((v.s1 + v.s2) * Math.sqrt(1 / v.n1 + 1 / v.n2)) },
        { name: 'addedStandardErrors', value: (v, r) => Math.abs(v.m1 - v.m2) / (v.s1 / Math.sqrt(v.n1) + v.s2 / Math.sqrt(v.n2)) },
        { name: 'usedOnlySecondCount', value: (v, r) => (Math.abs(v.m1 - v.m2) * Math.sqrt(v.n2)) / r.sp },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.05 * r.t,
    },
  ],

  solution: (v, r) => [
    `Pooled variance: s<sub>p</sub>² = [${v.n1 - 1}(${v.s1})² + ${v.n2 - 1}(${v.s2})²]/${r.df} = ${g(r.sp * r.sp)}, so s<sub>p</sub> = ${g(r.sp)} MPa.`,
    `Standard error of the difference: ${g(r.sp)}√(1/${v.n1} + 1/${v.n2}) = ${g(r.se)} MPa.`,
    `t = (${v.m1} − ${v.m2})/${g(r.se)} = ${say(r.t)}, with ${v.n1} + ${v.n2} − 2 = ${r.df} degrees of freedom.`,
  ],

  refs: ['Statistics: t test of two means, equal variances'],

  // Hand-solved: √(162/23) = 2.654; 2.654√(1/10 + 1/15) = 1.0835; 3/1.0835 = 2.77.
  reference_instance: { vars: { n1: 10, n2: 15, m1: 31, m2: 28, s1: 2, s2: 3 }, answers: ['2.77'] },

  status: 'verified',
  bank_version: null,
};
