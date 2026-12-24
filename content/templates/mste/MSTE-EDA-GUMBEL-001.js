// MSTE-EDA-GUMBEL-001 — flood of a given return period by the Gumbel distribution.
// Single item. Original scenario and wording (ROADMAP §3).
import { gumbelFlood } from '../../../js/models/gumbelFlood.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-GUMBEL-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Flood of a given return period by the Gumbel distribution',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 200, max: 800, step: 10, unit: 'm³/s' },
    s: { min: 60, max: 300, step: 10, unit: 'm³/s' },
    T: { min: 25, max: 100, step: 25, unit: 'years' },
  },
  constraints: [
    { rule: 'the spread is a quarter to a half of the mean', test: (v) => v.s >= 0.25 * v.m && v.s <= 0.5 * v.m },
  ],

  stem: 'A long record of the largest flood of each year has a mean of {m} m³/s and a standard deviation of {s} m³/s. The floods follow the Gumbel distribution, for which the frequency factor is K = −(√6/π)(0.5772 + ln ln[T/(T − 1)]).',

  figure: null,
  model: gumbelFlood,
  live: null,

  items: [
    {
      ask: 'Estimate the flood with a return period of {T} years.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'leftOutConstant', value: (v, r) => v.m - (Math.sqrt(6) / Math.PI) * v.s * Math.log(Math.log(v.T / (v.T - 1))) },
        { name: 'leftOutFactor', value: (v, r) => v.m - v.s * (0.5772 + Math.log(Math.log(v.T / (v.T - 1)))) },
        { name: 'normalCurve', value: (v, r) => v.m + v.s * (v.T === 25 ? 1.751 : v.T === 50 ? 2.054 : v.T === 75 ? 2.216 : 2.326) },
        { name: 'partOnly', value: (v, r) => r.K * v.s },
        { name: 'subtracted', value: (v, r) => Math.abs(v.m - r.K * v.s) },
        { name: 'oneLogarithm', value: (v, r) => v.m + v.s * Math.log(v.T) },
        { name: 'twoDeviations', value: (v, r) => v.m + 2 * v.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.025 * r.Q,
    },
  ],

  solution: (v, r) => [
    `ln[${v.T}/${v.T - 1}] = ${g(Math.log(v.T / (v.T - 1)))}, and its logarithm is ${g(Math.log(Math.log(v.T / (v.T - 1))))}.`,
    `K = −0.7797(0.5772 − ${g(-Math.log(Math.log(v.T / (v.T - 1))))}) = ${g(r.K)}.`,
    `Q = ${v.m} + ${g(r.K)}(${v.s}) = ${say(r.Q)} m³/s. The chance of a larger flood in any one year is ${Number((100 / v.T).toPrecision(3))}%.`,
  ],

  refs: ['Probability distributions: extreme values (Gumbel)'],

  // Hand-solved: 400 + 2.592(100).
  reference_instance: { vars: { m: 400, s: 100, T: 50 }, answers: ['659'] },

  status: 'verified',
  bank_version: null,
};
