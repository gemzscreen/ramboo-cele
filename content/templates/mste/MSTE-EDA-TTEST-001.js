// MSTE-EDA-TTEST-001 — test of a mean strength: value of the t statistic.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { oneSampleT } from '../../../js/models/oneSampleT.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-TTEST-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Test of a mean strength: value of the t statistic',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    mean: { min: 20, max: 30, step: 0.5, unit: 'MPa' },
    s: { min: 1.5, max: 4, step: 0.1, unit: 'MPa' },
    n: { min: 9, max: 25, step: 1, unit: 'cylinders' },
    mu: { min: 21, max: 32, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the mean is below the claim, with a statistic from 1 to 4', test: (v) => { const t = (v.mu - v.mean) / (v.s / Math.sqrt(v.n)); return t >= 1 && t <= 4; } },
  ],

  stem: 'A concrete supplier claims a mean strength of {mu} MPa. The site engineer breaks {n} cylinders and gets a sample mean of {mean} MPa and a sample standard deviation of {s} MPa. The engineer uses a t test to check whether the true mean is below the claim.',

  figure: null,
  model: oneSampleT,
  live: null,

  items: [
    {
      ask: 'Determine the absolute value of the t statistic.',
      pick: 't', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutSampleSize', value: (v, r) => (v.mu - v.mean) / v.s },
        { name: 'usedSampleSizeWithoutRoot', value: (v, r) => ((v.mu - v.mean) * v.n) / v.s },
        { name: 'usedVariance', value: (v, r) => ((v.mu - v.mean) * Math.sqrt(v.n)) / v.s ** 2 },
        { name: 'gaveStandardError', value: (v, r) => r.se },
        { name: 'gaveDifference', value: (v, r) => v.mu - v.mean },
      ],
    },
  ],

  solution: (v, r) => [
    `Standard error of the mean: s/√n = ${v.s}/√${v.n} = ${g(r.se)} MPa.`,
    `t = (${v.mean} − ${v.mu})/${g(r.se)} = −${say(r.t)}, with ${v.n - 1} degrees of freedom. Its absolute value is ${say(r.t)}.`,
  ],

  refs: ['One-sample t test: t = (x̄ − μ₀)/(s/√n)'],

  // Hand-solved: 1.5/(2.5/4) = 2.40.
  reference_instance: { vars: { mean: 26.5, s: 2.5, n: 16, mu: 28 }, answers: ['2.40'] },

  status: 'verified',
  bank_version: null,
};
