// MSTE-ECON-RENTAHEAD-001 — rent paid at the start of each month: one payment today instead.
// Single item. Original scenario and wording (ROADMAP §3).
import { rentAhead } from '../../../js/models/rentAhead.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-RENTAHEAD-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Rent paid at the start of each month: one payment today instead',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 15, max: 45, step: 5, unit: 'thousand' },
    i: { min: 12, max: 24, step: 1, unit: '%' },
    n: { min: 12, max: 24, step: 3, unit: 'months' },
  },
  constraints: [
  ],

  stem: 'A contractor rents an office for ₱{R} thousand a month and pays at the start of every month, for {n} months. The first payment is due today. Money costs the contractor {i}% a year, compounded monthly. The owner offers to take one single payment today for the whole time.',

  figure: null,
  model: rentAhead,
  live: null,

  items: [
    {
      ask: 'What single payment today is worth the same as all the rents?',
      pick: 'P', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'paidAtEnd', value: (v, r) => r.E },
        { name: 'sumOfRents', value: (v, r) => v.R * v.n },
        { name: 'yearlyRate', value: (v, r) => (v.R * (1 - (1 + v.i / 100) ** (-v.n / 12))) / (v.i / 1200) * 0.95 },
        { name: 'simpleDiscount', value: (v, r) => (v.R * v.n) / (1 + (v.i * v.n) / 1200) },
        { name: 'futureValue', value: (v, r) => (v.R * ((1 + r.q) ** v.n - 1)) / r.q },
        { name: 'oneRentLess', value: (v, r) => r.P - v.R },
        { name: 'oneRentTwice', value: (v, r) => r.P + v.R },
        { name: 'sumLessYear', value: (v, r) => v.R * v.n * (1 - v.i / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.007 * r.P,
    },
  ],

  solution: (v, r) => [
    `The interest is ${v.i}/12 = ${g(v.i / 12)}% a month.`,
    `The first rent is paid today and is worth its full amount. The other ${v.n - 1} rents are worth ${v.R}[1 − (1 + i)^−${v.n - 1}]/i = ${g(r.P - v.R)} thousand.`,
    `P = ${v.R} + ${g(r.P - v.R)} = ${say(r.P)} thousand pesos. Payments at the end of each month would be worth a little less: ${g(r.E)} thousand.`,
  ],

  refs: ['Engineering economics: annuity with payments at the start'],

  // Hand-solved: 1.990.
  reference_instance: { vars: { R: 40, i: 12, n: 24 }, answers: ['858'] },

  status: 'verified',
  bank_version: null,
};
