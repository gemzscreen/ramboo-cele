// MSTE-CM-OVERTIME-001 — overtime: rise of the labor cost of a unit of work.
// Single item. Original scenario and wording (ROADMAP §3).
import { overtimeCost } from '../../../js/models/overtimeCost.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-OVERTIME-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Overtime: rise of the labor cost of a unit of work',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x: { min: 2, max: 4, step: 0.5, unit: 'hours' },
    p: { min: 25, max: 35, step: 5, unit: '%' },
    e: { min: 55, max: 90, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A crew lays block walls for 8 hours a day at normal pay. To catch up, it works {x} more hours each day. An hour of overtime is paid {p}% more than a normal hour, but tired workers lay only {e}% of the blocks they lay in a normal hour.',

  figure: null,
  model: overtimeCost,
  live: null,

  items: [
    {
      ask: 'By how many percent does the labor cost of one block rise, taken over the whole day?',
      pick: 'rise', unit: '%', sig: 3,
      distractors: [
        { name: 'onlyExtraPay', value: (v, r) => (100 * v.x * v.p) / 100 / (8 + v.x) },
        { name: 'onlyLostOutput', value: (v, r) => 100 * ((8 + v.x) / r.out - 1) },
        { name: 'gaveOvertimeOnly', value: (v, r) => 100 * ((100 + v.p) / v.e - 1) },
        { name: 'gaveExtraPay', value: (v, r) => v.p },
        { name: 'dividedByPay', value: (v, r) => 100 * (1 - r.out / r.pay) },
        { name: 'gaveRiseOfPay', value: (v, r) => 100 * (r.pay / 8 - 1) },
        { name: 'gaveRiseOfOutput', value: (v, r) => 100 * (r.out / 8 - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.rise) >= 0.05 * Math.abs(r.rise),
    },
  ],

  solution: (v, r) => [
    `Count in normal hours. The pay of a day is 8 + ${v.x}(${1 + v.p / 100}) = ${g(r.pay)} hours.`,
    `The output of a day is 8 + ${v.x}(${v.e / 100}) = ${g(r.out)} hours of normal work.`,
    `Cost of a block against the normal cost: ${g(r.pay)}/${g(r.out)} = ${g(r.pay / r.out)}, a rise of ${g(r.rise)}%.`,
  ],

  refs: ['Construction management: overtime and productivity'],

  // Hand-solved: 11.75/10.4 = 1.1298.
  reference_instance: { vars: { x: 3, p: 25, e: 80 }, answers: ['13.0'] },

  status: 'verified',
  bank_version: null,
};
