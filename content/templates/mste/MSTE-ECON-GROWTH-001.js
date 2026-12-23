// MSTE-ECON-GROWTH-001 — present worth of yearly costs that grow by a percentage.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { growingPayments } from '../../../js/models/growingPayments.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-GROWTH-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Present worth of yearly costs that grow by a percentage',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 50000, max: 400000, step: 10000, unit: 'pesos' },
    g: { min: 3, max: 7, step: 1, unit: '%' },
    i: { min: 9, max: 14, step: 1, unit: '%' },
    n: { min: 5, max: 15, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'interest is at least 3 points above the growth', test: (v) => v.i >= v.g + 3 },
  ],

  stem: 'The upkeep of a pumping station will cost ₱{A:comma} at the end of the first year. Prices rise, so each later year costs {g}% more than the year before. Money is worth {i}% a year.',

  figure: null,
  model: growingPayments,
  live: null,

  items: [
    {
      ask: 'Determine the present worth of the upkeep for {n} years.',
      pick: 'P', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'leftOutGrowth', value: (v, r) => (v.A * (1 - (1 + v.i / 100) ** -v.n)) / (v.i / 100) },
        { name: 'usedNetRate', value: (v, r) => (v.A * (1 - (1 + (v.i - v.g) / 100) ** -v.n)) / ((v.i - v.g) / 100) },
        { name: 'usedEndlessYears', value: (v, r) => v.A / ((v.i - v.g) / 100) },
        { name: 'paidAtStartOfYear', value: (v, r) => r.P * (1 + v.i / 100) },
        { name: 'grewBeforeFirstYear', value: (v, r) => r.P * (1 + v.g / 100) },
        { name: 'usedOneYearLess', value: (v, r) => (v.A * (1 - ((1 + v.g / 100) / (1 + v.i / 100)) ** (v.n - 1))) / ((v.i - v.g) / 100) },
        { name: 'leftOutInterest', value: (v, r) => (v.A * ((1 + v.g / 100) ** v.n - 1)) / (v.g / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Each year the cost is multiplied by ${g(1 + v.g / 100)} and discounted by ${g(1 + v.i / 100)}, so the present worths form a geometric series with the ratio ${g((1 + v.g / 100) / (1 + v.i / 100))}.`,
    `P = A[1 − (${g(1 + v.g / 100)}/${g(1 + v.i / 100)})<sup>${v.n}</sup>]/(${v.i / 100} − ${v.g / 100}) = ₱${say(r.P)}.`,
    `The cost in year ${v.n} is ₱${g(r.last)}.`,
  ],

  refs: ['Engineering economy: geometric gradient series'],

  // Hand-solved: 100 000[1 − (1.05/1.10)^10]/0.05 = 744 000.
  reference_instance: { vars: { A: 100000, g: 5, i: 10, n: 10 }, answers: ['744000'] },

  status: 'verified',
  bank_version: null,
};
