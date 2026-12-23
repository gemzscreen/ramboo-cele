// MSTE-EDA-SIZE-001 — number of tests for a wanted confidence interval of a mean.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sampleSize } from '../../../js/models/sampleSize.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-SIZE-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Number of tests for a wanted confidence interval of a mean',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    s: { min: 2, max: 6, step: 0.1, unit: 'MPa' },
    E: { min: 0.8, max: 2, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'from 12 to 90 tests', test: (v) => { const x = sampleSize(v).exact; return x >= 12 && x <= 90 && x % 1 >= 0.1 && x % 1 <= 0.9; } },
  ],

  stem: 'From long records, the strength of concrete from a plant has a standard deviation of {s} MPa. The same standard deviation applies to a new lot. An engineer wants the average of the tests to be within ±{E} MPa of the true mean strength of the lot, with 95% confidence. Use z = 1.96.',

  figure: null,
  model: sampleSize,
  live: null,

  items: [
    {
      ask: 'Determine the least number of tests needed.',
      pick: 'count', unit: 'tests', sig: 3, decimals: 0,
      distractors: [
        { name: 'used90Percent', value: (v, r) => Math.ceil(((1.645 * v.s) / v.E) ** 2) },
        { name: 'leftOutZ', value: (v, r) => Math.ceil((v.s / v.E) ** 2) },
        { name: 'leftOutSquare', value: (v, r) => Math.ceil((1.96 * v.s) / v.E) },
        { name: 'used99Percent', value: (v, r) => Math.ceil(((2.576 * v.s) / v.E) ** 2) },
        { name: 'usedFullWidth', value: (v, r) => Math.ceil(((1.96 * v.s) / v.E) ** 2 / 4) },
      ],
    },
  ],

  solution: (v, r) => [
    `The half-width is 1.96σ/√n, so n = (1.96σ/E)².`,
    `n = (1.96 × ${v.s}/${v.E})² = ${g(r.exact)}. Round up: ${r.count} tests.`,
  ],

  refs: ['Sample size for a mean with a known standard deviation'],

  // Hand-solved: (1.96 × 4/1.5)² = 27.32, 28 tests.
  reference_instance: { vars: { s: 4, E: 1.5 }, answers: ['28'] },

  status: 'verified',
  bank_version: null,
};
