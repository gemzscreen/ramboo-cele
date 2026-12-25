// MSTE-ECON-EQUALPARTS-001 — loan paid back in equal parts of the principal, with interest on the rest: payment of one month.
// Single item. Original scenario and wording (ROADMAP §3).
import { equalParts } from '../../../js/models/equalParts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-EQUALPARTS-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Loan paid back in equal parts of the principal, with interest on the rest: payment of one month',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 200, max: 2000, step: 50, unit: 'thousand pesos' },
    n: { min: 12, max: 48, step: 6, unit: 'months' },
    i: { min: 0.8, max: 2.5, step: 0.1, unit: '%' },
    k: { min: 3, max: 40, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a month inside the term', test: (v) => v.k <= v.n - 4 },
    { rule: 'interest that matters', test: (v) => v.i * v.n >= 18 },
  ],

  stem: 'A contractor borrows {P} thousand pesos for a mixer. The principal is paid back in {n} equal monthly parts. Each month, interest at {i}% per month is added on the principal that was still unpaid at the start of that month.',

  figure: null,
  model: equalParts,
  live: null,

  items: [
    {
      ask: 'How much is due in month {k}?',
      pick: 'y', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'interestOnAll', value: (v, r) => v.P / v.n + (v.P * v.i) / 100 },
        { name: 'restAfterPayment', value: (v, r) => v.P / v.n + (v.P * v.i * (v.n - v.k)) / (100 * v.n) },
        { name: 'principalOnly', value: (v, r) => v.P / v.n },
        { name: 'levelPayment', value: (v, r) => (v.P * v.i) / 100 / (1 - (1 + v.i / 100) ** -v.n) },
        { name: 'interestOnPaidPart', value: (v, r) => v.P / v.n + (v.P * v.i * v.k) / (100 * v.n) },
        { name: 'interestOnly', value: (v, r) => r.y - v.P / v.n },
        { name: 'allInterestShared', value: (v, r) => v.P / v.n + (v.P * v.i * (v.n + 1)) / (200 * v.n) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `Each month ${v.P}/${v.n} = ${g(v.P / v.n)} thousand pesos of the principal is paid.`,
    `At the start of month ${v.k}, ${v.k - 1} parts have been paid and ${v.n - v.k + 1} are left: ${g((v.P * (v.n - v.k + 1)) / v.n)}. Interest: ${g(v.i / 100)} of this is ${g(r.y - v.P / v.n)}.`,
    `Due: ${g(v.P / v.n)} + ${g(r.y - v.P / v.n)} = ${say(r.y)} thousand pesos. The payment gets smaller each month, because the interest falls.`,
  ],

  refs: ['Engineering economy: loan with equal principal payments'],

  // Hand-solved: 25 + 0.01(450) = 29.5.
  reference_instance: { vars: { P: 600, n: 24, i: 1, k: 7 }, answers: ['29.5'] },

  status: 'verified',
  bank_version: null,
};
