// MSTE-EDA-CONF-001 — lower limit of a 95% confidence interval for a mean.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { meanLowerLimit } from '../../../js/models/meanLowerLimit.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => meanLowerLimit({ ...v, z: 1.96 });

export default {
  id: 'MSTE-EDA-CONF-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: '95% confidence interval for a mean with a large sample: lower limit',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 40, max: 90, step: 2, unit: 'km/h' },
    s: { min: 8, max: 20, step: 1, unit: 'km/h' },
    n: { min: 36, max: 100, step: 4, unit: '' },
  },
  constraints: [
    { rule: 'half-width at least 5% of the mean', test: (v) => { const h = model(v).half; return h >= 0.05 * v.m; } },
  ],

  stem: 'Spot speeds of {n} vehicles picked at random on a provincial road have a mean of {m} km/h and a standard deviation of {s} km/h. The sample is large enough for the normal distribution to be used, and 95% of a normal distribution lies within 1.96 standard deviations of its mean.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the lower limit of the 95% confidence interval for the mean speed of all vehicles.',
      pick: 'lower', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveUpperLimit', value: (v, r) => r.upper },
        { name: 'forgotSampleSize', value: (v, r) => v.m - 1.96 * v.s },
        { name: 'usedOneStandardError', value: (v, r) => v.m - r.se },
        { name: 'gaveTheMean', value: (v, r) => v.m },
        { name: 'subtractedStandardDeviation', value: (v, r) => v.m - v.s },
        { name: 'usedThreeStandardErrors', value: (v, r) => v.m - 3 * r.se },
      ],
    },
  ],

  solution: (v, r) => [
    `The mean of ${v.n} readings varies less than single readings do. Its standard error is s/√n = ${v.s}/√${v.n} = ${g(r.se)} km/h.`,
    `Half-width of the interval: 1.96(${g(r.se)}) = ${g(r.half)} km/h.`,
    `Lower limit: ${v.m} − ${g(r.half)} = ${f(r.lower)} km/h. The upper limit is ${f(r.upper)} km/h.`,
  ],

  refs: ['Statistics: confidence interval for a mean, x̄ ± z s/√n'],

  // Hand-solved: se = 15/6 = 2.5; 1.96(2.5) = 4.9; 60 - 4.9 = 55.1.
  reference_instance: { vars: { m: 60, s: 15, n: 36 }, answers: ['55.1'] },

  status: 'verified',
  bank_version: null,
};
