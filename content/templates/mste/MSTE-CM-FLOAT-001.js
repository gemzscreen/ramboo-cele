// MSTE-CM-FLOAT-001 — total float of a non-critical activity.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { networkFloat } from '../../../js/models/networkFloat.js';
import { formatSig } from '../../../js/engine/format.js';


export default {
  id: 'MSTE-CM-FLOAT-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'CPM network of six activities: total float of a non-critical activity',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 2, max: 6, step: 1, unit: 'days' },
    b: { min: 5, max: 10, step: 1, unit: 'days' },
    c: { min: 2, max: 7, step: 1, unit: 'days' },
    d: { min: 6, max: 12, step: 1, unit: 'days' },
    e: { min: 3, max: 8, step: 1, unit: 'days' },
    f: { min: 2, max: 5, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'path A-B-D-F is critical by at least 2 days', test: (v) => v.d >= v.e + 2 },
    { rule: 'C finishes before B, so its free float is not zero', test: (v) => v.b >= v.c + 2 },
  ],

  stem: 'A pump house has six activities, with durations in working days: A, clearing ({a}); B, foundation ({b}); C, pipe trench ({c}); D, walls and roof ({d}); E, pipe laying ({e}); and F, '
    + 'testing ({f}). B and C can both start when A is finished. D follows B. E needs both B and C finished. F needs both D and E finished.',

  figure: null,
  model: networkFloat,
  live: null,

  items: [
    {
      ask: 'Determine the total float of activity C, the pipe trench.',
      pick: 'tfC', unit: 'days', sig: 2,
      distractors: [
        { name: 'gaveFreeFloat', value: (v, r) => r.ffC },
        { name: 'gaveFloatOfE', value: (v, r) => r.esF - r.efE },
        { name: 'forgotThatEFollowsC', value: (v, r) => r.esF - r.efC },
        { name: 'gaveLatestFinish', value: (v, r) => r.lfC },
        { name: 'measuredFromProjectEnd', value: (v, r) => r.project - r.efC - v.e },
      ],
    },
  ],

  solution: (v, r) => [
    `Forward pass (earliest finish): A ${r.efA}; B ${r.efA} + ${v.b} = ${r.efB}; C ${r.efA} + ${v.c} = ${r.efC}; D ${r.efB} + ${v.d} = ${r.efD}.`,
    `E waits for the later of B and C, day ${r.esE}, and finishes on day ${r.efE}. F waits for the later of D and E, day ${r.esF}. The project takes ${r.project} days and A–B–D–F is critical.`,
    `Backward pass: E must finish by day ${r.esF}, so it must start by day ${r.esF} − ${v.e} = ${r.lsE}. That is the latest finish of C.`,
    `Total float of C = latest finish − earliest finish = ${r.lfC} − ${r.efC} = ${r.tfC} days.`,
    `Of these, ${r.ffC} days are free float: C can slip that much without delaying the earliest start of E.`,
  ],

  refs: ['Construction management: critical path method, total float = LF − EF'],

  // Hand-solved: EF: A 4, B 10, C 7, D 18; E starts 10, ends 15; F starts 18. LS of E = 18 - 5 = 13; float of C = 13 - 7 = 6.
  reference_instance: { vars: { a: 4, b: 6, c: 3, d: 8, e: 5, f: 3 }, answers: ['6.0'] },

  status: 'verified',
  bank_version: null,
};
