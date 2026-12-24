// MSTE-EDA-LOGFLOOD-001 — yearly floods with a log-normal distribution: flood of a given risk.
// Single item. Original scenario and wording (ROADMAP §3).
import { logFlood } from '../../../js/models/logFlood.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-LOGFLOOD-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Yearly floods with a log-normal distribution: flood of a given risk',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1.8, max: 2.9, step: 0.05, unit: '' },
    s: { min: 0.15, max: 0.3, step: 0.01, unit: '' },
    z: { min: 2.054, max: 2.326, step: 0.272, unit: '' },
  },
  constraints: [
  ],

  stem: 'The largest flow of each year in a river was measured for many years, in m³/s. The base-10 logarithms of these flows follow a normal distribution with a mean of {a} and a standard deviation of {s}. A bridge is designed for a flood that has only a small chance of being exceeded in a year. For this chance, the normal table gives z = {z}.',

  figure: null,
  model: logFlood,
  live: null,

  items: [
    {
      ask: 'How large is this flood?',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'median', value: (v, r) => r.m },
        { name: 'naturalBase', value: (v, r) => Math.exp(v.a + v.z * v.s) },
        { name: 'addedAfter', value: (v, r) => r.m * (1 + v.z * v.s) },
        { name: 'otherTail', value: (v, r) => 10 ** (v.a - v.z * v.s) },
        { name: 'oneDeviation', value: (v, r) => 10 ** (v.a + v.s) },
        { name: 'separatePowers', value: (v, r) => r.m + 10 ** (v.z * v.s) },
        { name: 'naturalDeviation', value: (v, r) => r.m * Math.exp(v.z * v.s) },
        { name: 'threeDeviations', value: (v, r) => 10 ** (v.a + 3 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `log Q = mean + z(standard deviation) = ${v.a} + ${v.z}(${v.s}) = ${String(+(v.a + v.z * v.s).toFixed(6))}.`,
    `Q = 10^${String(+(v.a + v.z * v.s).toFixed(6))} = ${say(r.Q)} m³/s.`,
    `The middle value of the yearly floods is 10^${v.a} = ${g(r.m)} m³/s. The deviation must be added to the logarithm, not to the flow.`,
  ],

  refs: ['Statistics: log-normal distribution, flood frequency'],

  // Hand-solved: 2.5 + 0.4652 = 2.9652: 923.0.
  reference_instance: { vars: { a: 2.5, s: 0.2, z: 2.326 }, answers: ['923'] },

  status: 'verified',
  bank_version: null,
};
