// MSTE-ECON-FLATRATE-001 — loan with flat interest on the first amount: true monthly rate.
// Single item. Original scenario and wording (ROADMAP §3).
import { flatRate } from '../../../js/models/flatRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-FLATRATE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Loan with flat interest on the first amount: true monthly rate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    f: { min: 0.5, max: 2, step: 0.1, unit: '%' },
    n: { min: 6, max: 36, step: 6, unit: 'months' },
  },
  constraints: [
  ],

  stem: 'A dealer offers a loan for a motorcycle at a “flat rate” of {f}% a month. The interest of every month is counted on the full first amount, although the loan is paid back in {n} equal monthly payments. The payments start one month after the loan.',

  figure: null,
  model: flatRate,
  live: null,

  items: [
    {
      ask: 'What is the true interest rate for a month, on the money that is still owed?',
      pick: 'R', unit: '%', sig: 3,
      distractors: [
        { name: 'flat', value: (v, r) => v.f },
        { name: 'double', value: (v, r) => 2 * v.f },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * v.f },
        { name: 'compounded', value: (v, r) => 100 * ((1 + (v.f * v.n) / 100) ** (1 / v.n) - 1) },
        { name: 'discount', value: (v, r) => (100 * v.f) / (100 - v.f * v.n / 2) },
        { name: 'mean', value: (v, r) => (v.f + r.R) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.025 * r.R,
    },
  ],

  solution: (v, r) => [
    `For each peso of the loan the monthly payment is (1 + ${v.n} × ${g(v.f / 100)})/${v.n} = ${g(r.a)} peso.`,
    `The true rate i makes these payments worth one peso today: i/[1 − (1 + i)<sup>−${v.n}</sup>] = ${g(r.a)}. Trying values gives i = ${say(r.R)}% a month.`,
    `On the average only a little more than half of the loan is still owed. So the true rate is far above the flat rate, here ${g(Math.round((100 * r.R) / v.f) / 100)} times as high.`,
  ],

  refs: ['Engineering economics: true rate of a loan'],

  // Hand-solved: 1%, 12 months: 1.788.
  reference_instance: { vars: { f: 1, n: 12 }, answers: ['1.79'] },

  status: 'verified',
  bank_version: null,
};
