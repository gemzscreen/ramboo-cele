// MSTE-CM-LINKEDWORK-001 — three crews that overlap with start and finish lags: length of the job.
// Single item. Original scenario and wording (ROADMAP §3).
import { linkedWork } from '../../../js/models/linkedWork.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LINKEDWORK-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Three crews that overlap with start and finish lags: length of the job',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 24, max: 50, step: 1, unit: 'days' },
    b: { min: 12, max: 34, step: 1, unit: 'days' },
    c: { min: 20, max: 48, step: 1, unit: 'days' },
    S: { min: 3, max: 8, step: 1, unit: 'days' },
    F: { min: 2, max: 7, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'the pipe crew is faster than the trench crew, and the backfill crew slower than the pipe crew', test: (v) => v.a + v.F >= v.S + v.b + 3 && v.c - v.b >= 3 && v.c - v.b + v.S >= v.F + 2 },
    { rule: 'the two lags differ', test: (v) => v.S !== v.F },
  ],

  stem: 'Three crews work along the same water main. The trench takes {a} days, the pipe {b} days and the backfill {c} days. Each crew may start {S} days or more after the crew ahead of it has started. Each crew must also end {F} days or more after the crew ahead of it has ended. No crew may stop once it has started.',

  figure: null,
  model: linkedWork,
  live: null,

  items: [
    {
      ask: 'What is the shortest time for the whole job?',
      pick: 'T', unit: 'days', sig: 3, decimals: 0,
      distractors: [
        { name: 'startLagsOnly', value: (v, r) => 2 * v.S + v.c },
        { name: 'endLagsOnly', value: (v, r) => v.a + 2 * v.F },
        { name: 'oneAfterAnother', value: (v, r) => v.a + v.b + v.c },
        { name: 'pipeStopsAndGoes', value: (v, r) => Math.max(2 * v.S + v.c, v.a + 2 * v.F) },
        { name: 'noLastLag', value: (v, r) => r.s2 + v.c },
        { name: 'endLagAdded', value: (v, r) => r.T + v.F },
        { name: 'pipeEndPlus', value: (v, r) => r.e2 + v.S + v.F },
        { name: 'trenchAndBackfill', value: (v, r) => v.a + v.F + v.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 1,
    },
  ],

  solution: (v, r) => [
    `The pipe crew is the faster one. If it started on day ${v.S}, it would end on day ${v.S + v.b}, too early: it must not end before day ${v.a} + ${v.F} = ${r.e2}. So it ends on day ${r.e2} and starts on day ${r.e2} − ${v.b} = ${r.s2}.`,
    `The backfill may start on day ${r.s2} + ${v.S} = ${r.s2 + v.S} and then ends on day ${r.s2 + v.S + v.c}. The other limit, ${r.e2} + ${v.F} = ${r.e2 + v.F}, is earlier. The job takes ${r.T} days. All days are counted as full days after the start.`,
  ],

  refs: ['Construction management: precedence diagram, start-to-start and finish-to-finish lags'],

  // Hand-solved: 36, 20, 30 days, 5 and 3: second ends 39, starts 19; third 19 + 5 + 30 = 54.
  reference_instance: { vars: { a: 36, b: 20, c: 30, S: 5, F: 3 }, answers: ['54'] },

  status: 'verified',
  bank_version: null,
};
