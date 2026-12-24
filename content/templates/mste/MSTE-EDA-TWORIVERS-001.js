// MSTE-EDA-TWORIVERS-001 — road between two rivers: chance that a flood cuts it within some years.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoRivers } from '../../../js/models/twoRivers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-TWORIVERS-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Road between two rivers: chance that a flood cuts it within some years',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T1: { min: 5, max: 25, step: 1, unit: 'years' },
    T2: { min: 5, max: 25, step: 1, unit: 'years' },
    c: { min: 20, max: 70, step: 5, unit: '%' },
    n: { min: 3, max: 10, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the rivers often flood in the same year', test: (v) => v.c / 100 / v.T1 <= 0.75 / v.T2 && v.c / 100 >= 2 / v.T2 && v.T1 !== v.T2 },
  ],

  stem: 'The only road to a town crosses two rivers. In any year, the chance of a flood that closes the first bridge is 1 in {T1}, and for the second bridge it is 1 in {T2}. One storm can fill both rivers: in a year when the first bridge is closed, the chance that the second is closed too is {c}%. The years do not depend on each other.',

  figure: null,
  model: twoRivers,
  live: null,

  items: [
    {
      ask: 'What is the chance that the road is cut in at least one of the next {n} years?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'overlapLeftOut', value: (v, r) => 100 * (1 - (1 - 1 / v.T1 - 1 / v.T2) ** v.n) },
        { name: 'oneYear', value: (v, r) => 100 * r.p },
        { name: 'bothClosed', value: (v, r) => 100 * (1 - (1 - r.both) ** v.n) },
        { name: 'firstOnly', value: (v, r) => 100 * (1 - (1 - 1 / v.T1) ** v.n) },
        { name: 'secondOnly', value: (v, r) => 100 * (1 - (1 - 1 / v.T2) ** v.n) },
        { name: 'neverCut', value: (v, r) => 100 - r.P },
        { name: 'overlapTwice', value: (v, r) => 100 * (1 - (1 - r.p + r.both) ** v.n) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.015 * r.P,
    },
  ],

  solution: (v, r) => [
    `Both bridges are closed in the same year with a chance of (1/${v.T1})(${v.c / 100}) = ${g(r.both)}. The road is cut when at least one is closed: 1/${v.T1} + 1/${v.T2} − ${g(r.both)} = ${g(r.p)}. It stays open for all ${v.n} years with a chance of (1 − ${g(r.p)})<sup>${v.n}</sup> = ${g((1 - r.p) ** v.n)}. So the chance of at least one cut is 1 − ${g((1 - r.p) ** v.n)} = ${g(r.P / 100)}. In percent this is ${say(r.P)}.`,
  ],

  refs: ['Probability: addition rule and repeated trials'],

  // Hand-solved: 1/8 + 1/12 - 0.4/8 = 0.1583333; 1 - 0.8416667^5 = 0.57762.
  reference_instance: { vars: { T1: 8, T2: 12, c: 40, n: 5 }, answers: ['57.8'] },

  status: 'verified',
  bank_version: null,
};
