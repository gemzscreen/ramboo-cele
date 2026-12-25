// MSTE-EDA-TWOSHARES-001 — weak blocks from two plants: test value for the difference of two shares.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoShares } from '../../../js/models/twoShares.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-TWOSHARES-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Weak blocks from two plants: test value for the difference of two shares',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    n: { min: 80, max: 300, step: 10, unit: 'blocks' },
    a: { min: 10, max: 40, step: 1, unit: 'blocks' },
    m: { min: 80, max: 300, step: 10, unit: 'blocks' },
    b: { min: 2, max: 25, step: 1, unit: 'blocks' },
  },
  constraints: [
    { rule: 'shares of a poor and a fair plant', test: (v) => v.a / v.n <= 0.25 && v.b / v.m >= 0.02 },
    { rule: 'enough weak blocks for the test', test: (v) => (Math.min(v.n, v.m) * (v.a + v.b)) / (v.n + v.m) >= 5 },
    { rule: 'a difference worth a test', test: (v) => { let r; try { r = twoShares(v); } catch { return false; } return r.z >= 1 && r.z <= 3.6; } },
  ],

  stem: 'In a load test, {a} of {n} hollow blocks from plant A were too weak, and {b} of {m} blocks from plant B.',

  figure: null,
  model: twoShares,
  live: null,

  items: [
    {
      ask: 'What is the test value z for the share of plant A minus the share of plant B? Use one pooled share of weak blocks for both plants.',
      pick: 'z', unit: '', sig: 3,
      distractors: [
        { name: 'firstSampleOnly', value: (v, r) => r.d / Math.sqrt((r.p * (1 - r.p)) / v.n) },
        { name: 'sumOfErrors', value: (v, r) => r.d / (Math.sqrt((r.p * (1 - r.p)) / v.n) + Math.sqrt((r.p * (1 - r.p)) / v.m)) },
        { name: 'allBlocksTogether', value: (v, r) => r.d / Math.sqrt((r.p * (1 - r.p)) / (v.n + v.m)) },
        { name: 'goodShareLeftOut', value: (v, r) => r.d / Math.sqrt(r.p * (1 / v.n + 1 / v.m)) },
        { name: 'squared', value: (v, r) => r.z * r.z },
        { name: 'half', value: (v, r) => r.z / 2 },
        { name: 'largestSpread', value: (v, r) => r.d / Math.sqrt(0.25 * (1 / v.n + 1 / v.m)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.03 * r.z,
    },
  ],

  solution: (v, r) => [
    `Shares: ${v.a}/${v.n} = ${g(v.a / v.n)} and ${v.b}/${v.m} = ${g(v.b / v.m)}. Difference: ${g(r.d)}.`,
    `Pooled share: p = (${v.a} + ${v.b})/(${v.n} + ${v.m}) = ${g(r.p)}. Standard error: √[${g(r.p)}(${g(1 - r.p)})(1/${v.n} + 1/${v.m})] = ${g(r.d / r.z)}.`,
    `z = ${g(r.d)}/${g(r.d / r.z)} = ${say(r.z)}. If both plants were equally good, chance alone would give a z above 1.96 or below −1.96 only about 5% of the time. This z is ${r.z > 1.96 ? 'above 1.96, so the difference is significant at the 5% level' : 'below 1.96, so the difference is not significant at the 5% level'}.`,
  ],

  refs: ['Statistics: test of two proportions'],

  // Hand-solved: p = 0.115; 0.07/root(0.101775 x 0.01) = 2.19421.
  reference_instance: { vars: { n: 200, a: 30, m: 200, b: 16 }, answers: ['2.19'] },

  status: 'verified',
  bank_version: null,
};
