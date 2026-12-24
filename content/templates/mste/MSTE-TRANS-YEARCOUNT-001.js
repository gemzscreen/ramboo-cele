// MSTE-TRANS-YEARCOUNT-001 — short traffic count: average daily traffic of the year.
// Single item. Original scenario and wording (ROADMAP §3).
import { yearCount } from '../../../js/models/yearCount.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-YEARCOUNT-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Short traffic count: average daily traffic of the year',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 3000, max: 14000, step: 100, unit: '' },
    s: { min: 72, max: 90, step: 1, unit: '%' },
    w: { min: 88, max: 114, step: 1, unit: '%' },
    m: { min: 88, max: 114, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the weekday and the month matter', test: (v) => Math.abs(v.w - 100) >= 3 && Math.abs(v.m - 100) >= 3 && Math.abs(v.w * v.m - 10000) >= 500 && v.w !== v.m },
  ],

  stem: 'Observers count {C} vehicles on a national road between 6 a.m. and 8 p.m. on a Friday in May. A permanent counter on the same road shows that these hours carry {s}% of the traffic of a day. A Friday carries {w}% of the traffic of an average day of the week, and an average day in May carries {m}% of the traffic of an average day of the year.',

  figure: null,
  model: yearCount,
  live: null,

  items: [
    {
      ask: 'Estimate the average daily traffic of the year.',
      pick: 'A', unit: 'vehicles', sig: 3,
      distractors: [
        { name: 'dayOnly', value: (v, r) => r.D },
        { name: 'multiplied', value: (v, r) => (r.D * v.w * v.m) / 1e4 },
        { name: 'noHours', value: (v, r) => (1e4 * v.C) / (v.w * v.m) },
        { name: 'noMonth', value: (v, r) => (100 * r.D) / v.w },
        { name: 'noWeekday', value: (v, r) => (100 * r.D) / v.m },
        { name: 'monthTurned', value: (v, r) => (r.D * v.m) / v.w },
        { name: 'weekdayTurned', value: (v, r) => (r.D * v.w) / v.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.02 * r.A,
    },
  ],

  solution: (v, r) => [
    `The whole Friday has ${v.C}/${v.s / 100} = ${g(r.D)} vehicles.`,
    `An average day in May has ${g(r.D)}/${v.w / 100} = ${g((100 * r.D) / v.w)} vehicles.`,
    `An average day of the year has ${g((100 * r.D) / v.w)}/${v.m / 100} = ${say(r.A)} vehicles. A factor above 100% lowers the estimate, because the count was made at a busy time. A factor below 100% raises it.`,
  ],

  refs: ['Transportation engineering: expansion of short counts'],

  // Hand-solved: 7200/0.75 = 9600; /(1.10 x 1.06) = 8233.3.
  reference_instance: { vars: { C: 7200, s: 75, w: 110, m: 106 }, answers: ['8230'] },

  status: 'verified',
  bank_version: null,
};
