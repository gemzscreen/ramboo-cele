// MSTE-ECON-PAYOFF-001 — number of monthly payments that settle a debt.
// Single item. Original scenario and wording (ROADMAP §3).
import { payoffMonths } from '../../../js/models/payoffMonths.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-PAYOFF-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Number of monthly payments that settle a debt',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 150, max: 600, step: 10, unit: 'thousand pesos' },
    A: { min: 8, max: 25, step: 1, unit: 'thousand pesos' },
    j: { min: 9, max: 24, step: 1.5, unit: '%' },
  },
  constraints: [
    { rule: 'the debt takes 1 to 6 years and the last payment is clearly smaller', test: (v) => { let r; try { r = payoffMonths(v); } catch { return false; } return r.x >= 14 && r.x <= 70 && r.n - r.x >= 0.1 && r.n - r.x <= 0.9; } },
    { rule: 'interest makes a clear difference', test: (v) => { let r; try { r = payoffMonths(v); } catch { return false; } return r.n >= 1.12 * (v.P / v.A); } },
  ],

  stem: 'A subcontractor owes a supplier {P} thousand pesos. The debt carries interest at {j}% a year compounded monthly. The subcontractor pays {A} thousand pesos at the end of every month, and the last payment is a smaller one that clears the debt.',

  figure: null,
  model: payoffMonths,
  live: null,

  items: [
    {
      ask: 'How many monthly payments are needed, with the last one counted?',
      pick: 'n', unit: 'payments', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutInterest', value: (v, r) => Math.ceil(v.P / v.A) },
        { name: 'simpleInterestOfAYear', value: (v, r) => Math.ceil((v.P * (1 + v.j / 100)) / v.A) },
        { name: 'usedFutureWorth', value: (v, r) => Math.ceil(Math.log(1 + (v.P * r.i) / v.A) / Math.log(1 + r.i)) },
        { name: 'usedWorthAtTheEnd', value: (v, r) => Math.ceil((v.P * (1 + r.i) ** r.x) / v.A) },
        { name: 'simpleInterestAllYears', value: (v, r) => Math.ceil((v.P * (1 + (v.j / 100) * (r.x / 12))) / v.A) },
        { name: 'doubledTheInterest', value: (v, r) => Math.ceil(2 * r.x - v.P / v.A) },
        { name: 'roundedDown', value: (v, r) => r.n - 1 },
        { name: 'simpleInterestTwoYears', value: (v, r) => Math.ceil((v.P * (1 + v.j / 50)) / v.A) },
      ],
      valid: (x, v, r) => x >= Math.ceil(v.P / v.A) && x !== r.n,
    },
  ],

  solution: (v, r) => [
    `Rate of a month: i = ${v.j}/12 = ${g(100 * r.i)}%.`,
    `The debt is the present worth of the payments: ${v.P} = ${v.A}[1 − (1 + i)<sup>−n</sup>]/i, so (1 + i)<sup>−n</sup> = 1 − ${v.P}(${g(r.i)})/${v.A} = ${g(1 - (v.P * r.i) / v.A)}.`,
    `n = −ln ${g(1 - (v.P * r.i) / v.A)}/ln ${String(Number(formatSig(1 + r.i, 7)))} = ${g(r.x)}. The debt is cleared with payment number ${r.n}, which is smaller than the others.`,
  ],

  refs: ['Engineering economy: ordinary annuity, number of payments'],

  // Hand-solved: 0.356675/0.00995033 = 35.85, so 36.
  reference_instance: { vars: { P: 240, A: 8, j: 12 }, answers: ['36'] },

  status: 'verified',
  bank_version: null,
};
