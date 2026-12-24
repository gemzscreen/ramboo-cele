// MSTE-EDA-PROPORTION-001 — survey of drivers: upper limit of the share with 95% confidence.
// Single item. Original scenario and wording (ROADMAP §3).
import { shareInterval } from '../../../js/models/shareInterval.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-PROPORTION-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Survey of drivers: upper limit of the share with 95% confidence',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 200, max: 900, step: 50, unit: 'drivers' },
    k: { min: 40, max: 300, step: 5, unit: 'drivers' },
    z: { min: 1.96, max: 1.96, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the share is 10 to 40%', test: (v) => v.k >= 0.1 * v.n && v.k <= 0.4 * v.n },
  ],

  stem: 'In a road survey, {n} drivers were picked at random, and {k} of them did not wear a seat belt. Use the normal distribution with z = {z} for a two-sided confidence of 95%.',

  figure: null,
  model: shareInterval,
  live: null,

  items: [
    {
      ask: 'What is the upper limit of the 95% confidence interval for the percentage of all drivers who do not wear a seat belt?',
      pick: 'hi', unit: '%', sig: 3,
      distractors: [
        { name: 'share', value: (v, r) => r.p },
        { name: 'lowerLimit', value: (v, r) => r.lo },
        { name: 'oneError', value: (v, r) => r.p + r.m / 1.96 },
        { name: 'leftOutRoot', value: (v, r) => r.p + 196 * (r.p / 100) * (1 - r.p / 100) },
        { name: 'doubleMargin', value: (v, r) => r.p + 2 * r.m },
        { name: 'oneSided', value: (v, r) => r.p + (1.645 * r.m) / 1.96 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.hi) >= 0.02 * r.hi,
    },
  ],

  solution: (v, r) => [
    `The share in the sample is ${v.k}/${v.n} = ${g(r.p / 100)}.`,
    `Standard error: √[${g(r.p / 100)}(1 − ${g(r.p / 100)})/${v.n}] = ${g(r.m / 196)}. Margin: ${v.z}(${g(r.m / 196)}) = ${g(r.m / 100)}.`,
    `Upper limit: ${g(r.p / 100)} + ${g(r.m / 100)} = ${g(r.hi / 100)}. That is ${say(r.hi)}%. The lower limit is ${g(r.lo)}%. Four times as many drivers would halve the margin.`,
  ],

  refs: ['Statistics: confidence interval of a proportion'],

  // Hand-solved: 0.2 + 1.96 sqrt(0.16/400) = 0.2392.
  reference_instance: { vars: { n: 400, k: 80, z: 1.96 }, answers: ['23.9'] },

  status: 'verified',
  bank_version: null,
};
