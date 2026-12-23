// MSTE-ECON-BALANCE-001 — unpaid balance of a loan after some years of equal payments.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { loanBalance } from '../../../js/models/loanBalance.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-BALANCE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Unpaid balance of a loan after some years of equal payments',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 400, max: 3000, step: 50, unit: 'thousand pesos' },
    r: { min: 6, max: 15, step: 0.5, unit: '%' },
    n: { min: 4, max: 7, step: 1, unit: 'years' },
    t: { min: 1, max: 5, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: '25 to 70% of the term is over', test: (v) => v.t >= 0.25 * v.n && v.t <= 0.75 * v.n && 2 * v.t !== v.n },
  ],

  stem: 'A contractor buys a truck with a loan of ₱{P:pesos}, to be paid in equal amounts at the end of every month for {n} years. The interest rate is {r}% per year, compounded monthly. After {t} full years of payments the contractor wants to pay the rest at once.',

  figure: null,
  model: loanBalance,
  live: null,

  items: [
    {
      ask: 'How much is still owed, in thousand pesos, right after the last payment of year {t}?',
      pick: 'left', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'tookShareOfTerm', value: (v, r) => (v.P * (v.n - v.t)) / v.n },
        { name: 'addedPaymentsLeft', value: (v, r) => r.A * 12 * (v.n - v.t) },
        { name: 'usedPaymentsMade', value: (v, r) => (r.A * (1 - (1 + r.i) ** (-12 * v.t))) / r.i },
        { name: 'subtractedAllPaid', value: (v, r) => v.P - 12 * v.t * r.A },
        { name: 'gaveFutureValue', value: (v, r) => v.P * (1 + r.i) ** (12 * v.t) },
        { name: 'gavePrincipalPaid', value: (v, r) => r.principal },
        { name: 'leftOutInterestOnPayments', value: (v, r) => v.P * (1 + r.i) ** (12 * v.t) - 12 * v.t * r.A },
      ],
      valid: (x) => x > 5,
    },
  ],

  solution: (v, r) => [
    `Monthly rate: ${v.r}%/12 = ${g(100 * r.i)}%. Number of payments: ${r.N}.`,
    `Payment: A = Pi/[1 − (1 + i)<sup>−${r.N}</sup>] = ${g(r.A)} thousand pesos per month.`,
    `The balance is the present value of the ${r.N - 12 * v.t} payments that remain: ${g(r.A)}[1 − (1 + i)<sup>−${r.N - 12 * v.t}</sup>]/i = ${say(r.left)} thousand pesos.`,
    `So far ${g(12 * v.t * r.A)} thousand has been paid, but only ${g(r.principal)} thousand of it reduced the loan.`,
  ],

  refs: ['Engineering economy: outstanding balance of an amortized loan'],

  // Hand-solved: i = 0.01, N = 60: A = 1000(0.01)/(1 − 1.01⁻⁶⁰) = 22.244; 22.244(1 − 1.01⁻³⁶)/0.01 = 670.
  reference_instance: { vars: { P: 1000, r: 12, n: 5, t: 2 }, answers: ['670'] },

  status: 'verified',
  bank_version: null,
};
