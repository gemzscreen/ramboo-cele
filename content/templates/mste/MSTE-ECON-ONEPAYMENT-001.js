// MSTE-ECON-ONEPAYMENT-001 — two debts settled with one payment at a date between them.
// Single item. Original scenario and wording (ROADMAP §3).
import { onePayment } from '../../../js/models/onePayment.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-ONEPAYMENT-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Two debts settled with one payment at a date between them',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 100, max: 500, step: 20, unit: 'thousand pesos' },
    B: { min: 100, max: 600, step: 20, unit: 'thousand pesos' },
    n1: { min: 2, max: 3, step: 1, unit: 'years' },
    n: { min: 4, max: 5, step: 1, unit: 'years' },
    n2: { min: 6, max: 9, step: 1, unit: 'years' },
    i: { min: 6, max: 16, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A contractor owes two sums to a supplier. The first, {A} thousand pesos, is due {n1} years from now. The second, {B} thousand pesos, is due {n2} years from now. Any interest is already in these sums. The supplier agrees to take one payment instead, {n} years from now. Money is worth {i}% a year, compounded yearly.',

  figure: null,
  model: onePayment,
  live: null,

  items: [
    {
      ask: 'How large must this payment be?',
      pick: 'X', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'sumOnly', value: (v, r) => v.A + v.B },
        { name: 'bothForward', value: (v, r) => r.X1 + v.B * r.q ** (v.n2 - v.n) },
        { name: 'secondLeft', value: (v, r) => r.X1 + v.B },
        { name: 'firstLeft', value: (v, r) => v.A + r.X2 },
        { name: 'datesExchanged', value: (v, r) => v.A / r.q ** (v.n - v.n1) + v.B * r.q ** (v.n2 - v.n) },
        { name: 'valueToday', value: (v, r) => v.A / r.q ** v.n1 + v.B / r.q ** v.n2 },
        { name: 'valueAtTheEnd', value: (v, r) => v.A * r.q ** (v.n2 - v.n1) + v.B },
        { name: 'fromToday', value: (v, r) => v.A * r.q ** v.n + v.B / r.q ** v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.X) >= 0.03 * r.X,
    },
  ],

  solution: (v, r) => [
    `Compare all sums at the date of the one payment, ${v.n} years from now.`,
    `The first debt is paid ${v.n - v.n1} ${v.n - v.n1 === 1 ? 'year' : 'years'} late, so it grows: ${v.A}(${g(r.q)})${v.n - v.n1 === 1 ? '' : `<sup>${v.n - v.n1}</sup>`} = ${g(r.X1)}.`,
    `The second debt is paid ${v.n2 - v.n} ${v.n2 - v.n === 1 ? 'year' : 'years'} early, so it shrinks: ${v.B}/${g(r.q)}${v.n2 - v.n === 1 ? '' : `<sup>${v.n2 - v.n}</sup>`} = ${g(r.X2)}.`,
    `Payment: ${g(r.X1)} + ${g(r.X2)} = ${say(r.X)} thousand pesos.`,
  ],

  refs: ['Engineering economy: equation of value'],

  // Hand-solved: 200(1.21) = 242; 300/1.21 = 247.934; 489.934.
  reference_instance: { vars: { A: 200, B: 300, n1: 2, n: 4, n2: 6, i: 10 }, answers: ['490'] },

  status: 'verified',
  bank_version: null,
};
