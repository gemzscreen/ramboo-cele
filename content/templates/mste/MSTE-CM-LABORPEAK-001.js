// MSTE-CM-LABORPEAK-001 — three phases with different crews: largest number of workers against the mean.
// Single item. Original scenario and wording (ROADMAP §3).
import { crewLevel } from '../../../js/models/crewLevel.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LABORPEAK-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Three phases with different crews: largest number of workers against the mean',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 8, max: 24, step: 2, unit: '' },
    b: { min: 26, max: 60, step: 2, unit: '' },
    c: { min: 10, max: 24, step: 2, unit: '' },
    p: { min: 10, max: 40, step: 5, unit: 'days' },
    q: { min: 10, max: 40, step: 5, unit: 'days' },
    s: { min: 10, max: 40, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'phases of different length', test: (v) => v.p !== v.q || v.q !== v.s },
  ],

  stem: 'A small building is built in three phases, one after the other. The first needs {a} workers for {p} days, the second {b} workers for {q} days and the third {c} workers for {s} days. The labor peak factor is the largest number of workers divided by the mean number over the whole job.',

  figure: null,
  model: crewLevel,
  live: null,

  items: [
    {
      ask: 'Determine the labor peak factor.',
      pick: 'R', unit: '', sig: 3,
      distractors: [
        { name: 'meanOfPhases', value: (v, r) => (3 * v.b) / (v.a + v.b + v.c) },
        { name: 'turned', value: (v, r) => 1 / r.R },
        { name: 'overSmallest', value: (v, r) => v.b / Math.min(v.a, v.c) },
        { name: 'overNext', value: (v, r) => v.b / Math.max(v.a, v.c) },
        { name: 'meanOfOthers', value: (v, r) => (2 * v.b) / (v.a + v.c) },
        { name: 'shareOfWork', value: (v, r) => (v.b * v.q) / r.W },
        { name: 'otherPhases', value: (v, r) => (v.b * (v.p + v.s)) / (v.a * v.p + v.c * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `Work: ${v.a}(${v.p}) + ${v.b}(${v.q}) + ${v.c}(${v.s}) = ${g(r.W)} worker-days in ${r.D} days.`,
    `Mean: ${g(r.W)}/${r.D} = ${g(r.m)} workers.`,
    `Factor: ${v.b}/${g(r.m)} = ${say(r.R)}. Sheds, toilets and hand tools must be enough for the peak, so a job with a factor near 1 costs less. Activities with float can be moved to level the crew.`,
  ],

  refs: ['Construction management: resource leveling'],

  // Hand-solved: 10, 30, 15 workers for 20, 30, 10 days: 30/20.8333 = 1.44.
  reference_instance: { vars: { a: 10, b: 30, c: 15, p: 20, q: 30, s: 10 }, answers: ['1.44'] },

  status: 'verified',
  bank_version: null,
};
