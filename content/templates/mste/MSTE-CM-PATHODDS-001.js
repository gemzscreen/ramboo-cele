// MSTE-CM-PATHODDS-001 — pERT: chance that the critical path ends by a target day.
// Single item. Original scenario and wording (ROADMAP §3).
import { pathOdds } from '../../../js/models/pathOdds.js';
import { phi } from '../../../js/models/normalProbability.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PATHODDS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'PERT: chance that the critical path ends by a target day',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 50, max: 90, step: 1, unit: 'days' },
    D: { min: 51, max: 98, step: 1, unit: 'days' },
    a: { min: 4, max: 16, step: 2, unit: 'days' },
    b: { min: 4, max: 16, step: 2, unit: 'days' },
    c: { min: 4, max: 16, step: 2, unit: 'days' },
  },
  constraints: [
    { rule: 'three different ranges', test: (v) => v.a !== v.b && v.b !== v.c && v.a !== v.c },
    { rule: 'the target is a little later than expected', test: (v) => { let r; try { r = pathOdds(v); } catch { return false; } return v.D > v.M && r.z >= 0.6 && r.z <= 1.9; } },
  ],

  stem: 'A planner finds that the critical path of a small bridge job has an expected length of {M} days. Only three activities on the path have uncertain times. The pessimistic time of the first is {a} days longer than its optimistic time, of the second {b} days longer, and of the third {c} days longer. The three do not depend on each other. Take the standard deviation of one activity as one sixth of this range, and use the normal distribution for the length of the path.',

  figure: null,
  model: pathOdds,
  live: null,

  items: [
    {
      ask: 'What is the chance that the path is done within {D} days?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'addedDeviations', value: (v, r) => 100 * phi((6 * (v.D - v.M)) / (v.a + v.b + v.c)) },
        { name: 'varianceUsed', value: (v, r) => 100 * phi((v.D - v.M) / (r.s * r.s)) },
        { name: 'lateInstead', value: (v, r) => 100 - r.P },
        { name: 'largestOnly', value: (v, r) => 100 * phi((6 * (v.D - v.M)) / Math.max(v.a, v.b, v.c)) },
        { name: 'meanVariance', value: (v, r) => 100 * phi(r.z * Math.sqrt(3)) },
        { name: 'fromTheMean', value: (v, r) => 2 * r.P - 100 },
        { name: 'halfRange', value: (v, r) => 100 * phi(r.z / 2) },
      ],
      valid: (x, v, r) => x > 1 && x < 99.7 && Math.abs(x - r.P) >= 1.2,
    },
  ],

  solution: (v, r) => [
    `Variances add, standard deviations do not. s = √(${v.a}² + ${v.b}² + ${v.c}²)/6 = ${g(r.s)} days.`,
    `z = (${v.D} − ${v.M})/${g(r.s)} = ${g(r.z)}. The area under the normal curve to the left of z is ${g(r.P / 100)}, so the chance is ${say(r.P)}%. It holds for this path only: if another path is almost as long, the chance for the whole project is smaller.`,
  ],

  refs: ['Construction management: PERT, probability of completion'],

  // Hand-solved: 70 and 74 days, ranges 8, 16 and 4: sqrt 336/6 = 3.05505; z = 1.30931: 90.479%.
  reference_instance: { vars: { M: 70, D: 74, a: 8, b: 16, c: 4 }, answers: ['90.5'] },

  status: 'verified',
  bank_version: null,
};
