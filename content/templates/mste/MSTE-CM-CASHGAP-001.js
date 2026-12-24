// MSTE-CM-CASHGAP-001 — contractor who is paid a month late: own money tied up in the job.
// Single item. Original scenario and wording (ROADMAP §3).
import { cashGap } from '../../../js/models/cashGap.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-CASHGAP-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Contractor who is paid a month late: own money tied up in the job',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    C: { min: 3, max: 20, step: 1, unit: 'million' },
    m: { min: 8, max: 18, step: 1, unit: '%' },
    h: { min: 10, max: 10, step: 1, unit: '%' },
    n: { min: 3, max: 7, step: 1, unit: 'months' },
  },
  constraints: [
  ],

  stem: 'A job costs a contractor ₱{C} million every month, all paid by the end of that month. At the end of each month the contractor sends a bill for this cost with a markup of {m}%. The owner holds back {h}% of every bill and pays the rest exactly one month later. There is no advance payment.',

  figure: null,
  model: cashGap,
  live: null,

  items: [
    {
      ask: 'How much of its own money has the contractor put into the job at the end of month {n}, just before the payment that is due on that day?',
      pick: 'G', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'afterPayment', value: (v, r) => r.G1 },
        { name: 'noHoldBack', value: (v, r) => v.n * v.C - (v.n - 2) * r.b },
        { name: 'noMarkup', value: (v, r) => v.n * v.C - (v.n - 2) * v.C * (1 - v.h / 100) },
        { name: 'allCosts', value: (v, r) => v.n * v.C },
        { name: 'costOnly', value: (v, r) => 2 * v.C },
        { name: 'onePaymentLess', value: (v, r) => v.n * v.C - (v.n - 3) * r.r },
        { name: 'oneMonth', value: (v, r) => v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.03 * r.G,
    },
  ],

  solution: (v, r) => [
    `Each bill is ${v.C}(${g(1 + v.m / 100)}) = ${g(r.b)} million, and the owner pays ${g(r.b)}(${g(1 - v.h / 100)}) = ${g(r.r)} million of it one month later.`,
    `By the end of month ${v.n} the contractor has spent ${v.n}(${v.C}) = ${v.n * v.C} million. The first payment came at the end of month 2. Before the payment of this day, ${v.n - 2} ${v.n === 3 ? 'payment has' : 'payments have'} arrived: ${g((v.n - 2) * r.r)} million.`,
    `${v.n * v.C} − ${g((v.n - 2) * r.r)} = ${say(r.G)} million pesos. The payment then brings it down to ${g(r.G1)} million. Contractors go broke on good jobs when they cannot bridge this gap.`,
  ],

  refs: ['Construction management: cash flow, retention'],

  // Hand-solved: 4(10) - 2(10.35) = 19.3.
  reference_instance: { vars: { C: 10, m: 15, h: 10, n: 4 }, answers: ['19.3'] },

  status: 'verified',
  bank_version: null,
};
