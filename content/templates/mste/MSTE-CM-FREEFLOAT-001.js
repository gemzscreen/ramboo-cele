// MSTE-CM-FREEFLOAT-001 — five activities: free float of one of them, not its total float.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { freeFloat } from '../../../js/models/freeFloat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-FREEFLOAT-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Five activities: free float of one of them, not its total float',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 9, step: 1, unit: 'days' },
    b: { min: 4, max: 12, step: 1, unit: 'days' },
    c: { min: 7, max: 18, step: 1, unit: 'days' },
    d: { min: 4, max: 12, step: 1, unit: 'days' },
    e: { min: 7, max: 18, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'B has free float, and D has float too', test: (v) => { let r; try { r = freeFloat(v); } catch { return false; } return r.FF >= 2 && r.slackD >= 2 && r.FF !== r.slackD; } },
  ],

  stem: 'Work on a pumping station starts with activity A, which takes {a} days. Activities B ({b} days) and C ({c} days) can start when A ends. Activity D ({d} days) can start only when both B and C have ended. Activity E ({e} days) follows C alone. The work is complete when D and E have both ended.',

  figure: null,
  model: freeFloat,
  live: null,

  items: [
    {
      ask: 'Determine the free float of activity B.',
      pick: 'FF', unit: 'days', sig: 3, decimals: 0,
      distractors: [
        { name: 'gaveTotalFloat', value: (v, r) => r.TF },
        { name: 'gaveFloatOfD', value: (v, r) => r.slackD },
        { name: 'tookNoFloat', value: (v, r) => 0 },
        { name: 'gaveStartOfD', value: (v, r) => r.startD },
        { name: 'addedDayToFloat', value: (v, r) => r.FF + 1 },
        { name: 'leftOutActivityA', value: (v, r) => v.c - v.b + v.a },
        { name: 'comparedBWithD', value: (v, r) => Math.abs(v.d - v.b) },
      ],
    },
  ],

  solution: (v, r) => [
    `B can start on day ${v.a} and end on day ${v.a} + ${v.b} = ${v.a + v.b}. C ends on day ${v.a} + ${v.c} = ${v.a + v.c}.`,
    `D must wait for both, so it can start on day ${r.startD}.`,
    `Free float of B: ${r.startD} − ${v.a + v.b} = ${r.FF} days. B can be late by this much without moving any other activity.`,
    `Its total float is larger. The work ends on day ${r.T} through A, C and E, and D itself has ${r.slackD} days to spare, so the total float of B is ${r.FF} + ${r.slackD} = ${r.TF} days.`,
  ],

  refs: ['Construction management: critical path method, free and total float'],

  // Hand-solved: D starts at 4 + 8 = 12, B ends at 9: free float 3; total float 3 + (22 − 18) = 7.
  reference_instance: { vars: { a: 4, b: 5, c: 8, d: 6, e: 10 }, answers: ['3'] },

  status: 'verified',
  bank_version: null,
};
