// MSTE-ECON-EARLYPAY-001 — discount for early payment: effective yearly rate when it is not taken.
// Single item. Original scenario and wording (ROADMAP §3).
import { earlyPayment } from '../../../js/models/earlyPayment.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-EARLYPAY-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Discount for early payment: effective yearly rate when it is not taken',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 1.5, max: 3, step: 0.5, unit: '%' },
    n1: { min: 5, max: 15, step: 5, unit: 'days' },
    n2: { min: 30, max: 75, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'a rate of 8 to 90% a year', test: (v) => { let r; try { r = earlyPayment(v); } catch { return false; } return r.e >= 8 && r.e <= 90 && r.e >= 1.06 * r.s; } },
  ],

  stem: 'A supplier of steel bars gives a discount of {d}% if the bill is paid by day {n1}. Otherwise the full price is due on day {n2}. A contractor never takes the discount and pays the full price on day {n2}. This is like a loan from day {n1} to day {n2}.',

  figure: null,
  model: earlyPayment,
  live: null,

  items: [
    {
      ask: 'What effective yearly interest rate does the contractor pay for this loan? Use 365 days in a year.',
      pick: 'e', unit: '%', sig: 3,
      distractors: [
        { name: 'simpleRate', value: (v, r) => r.s },
        { name: 'simpleOnFull', value: (v, r) => v.d * r.k },
        { name: 'usedAllDays', value: (v, r) => 100 * ((1 + r.r / 100) ** (365 / v.n2) - 1) },
        { name: 'usedDiscountAsRate', value: (v, r) => 100 * ((1 + v.d / 100) ** r.k - 1) },
        { name: 'usedMonths', value: (v, r) => 100 * ((1 + r.r / 100) ** 12 - 1) },
        { name: 'simpleAllDays', value: (v, r) => (365 * r.r) / v.n2 },
        { name: 'discountBackward', value: (v, r) => 100 * (1 - (1 - v.d / 100) ** r.k) },
        { name: 'addedDays', value: (v, r) => 100 * ((1 + r.r / 100) ** (365 / (v.n2 + v.n1)) - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.04 * r.e,
    },
  ],

  solution: (v, r) => [
    `On day ${v.n1} the contractor could pay ${100 - v.d} pesos for every 100 pesos. Keeping this money until day ${v.n2} costs ${v.d} pesos more: ${v.d}/${100 - v.d} = ${g(r.r)}% for ${v.n2 - v.n1} days.`,
    `A year has 365/${v.n2 - v.n1} = ${g(r.k)} such periods.`,
    `Effective rate: (1 + ${g(r.r / 100)})<sup>${g(r.k)}</sup> − 1 = ${say(r.e)}%. If a bank lends for less, borrow there and take the discount.`,
  ],

  refs: ['Engineering economy: effective interest rate, trade credit'],

  // Hand-solved: 44.6.
  reference_instance: { vars: { d: 2, n1: 10, n2: 30 }, answers: ['44.6'] },

  status: 'verified',
  bank_version: null,
};
