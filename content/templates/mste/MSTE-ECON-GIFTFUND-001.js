// MSTE-ECON-GIFTFUND-001 — fund that pays every year without end, first payment after some years: gift needed today.
// Single item. Original scenario and wording (ROADMAP §3).
import { giftFund } from '../../../js/models/giftFund.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-GIFTFUND-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Fund that pays every year without end, first payment after some years: gift needed today',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 100, max: 900, step: 20, unit: 'thousand pesos' },
    k: { min: 3, max: 8, step: 1, unit: 'years' },
    i: { min: 4, max: 9, step: 0.5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'An engineer wants to give money today for scholarships. The fund shall pay out {A} thousand pesos every year without end. The first payment is made {k} years from today. The money earns {i}% a year, compounded yearly.',

  figure: null,
  model: giftFund,
  live: null,

  items: [
    {
      ask: 'How large must the gift be?',
      pick: 'P', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'atOnce', value: (v, r) => r.F },
        { name: 'fullYears', value: (v, r) => r.F / (1 + v.i / 100) ** v.k },
        { name: 'firstToday', value: (v, r) => r.F + v.A },
        { name: 'simple', value: (v, r) => r.F / (1 + ((v.k - 1) * v.i) / 100) },
        { name: 'twoYearsLess', value: (v, r) => r.F / (1 + v.i / 100) ** (v.k - 2) },
        { name: 'grown', value: (v, r) => r.F * (1 + v.i / 100) ** (v.k - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.012 * r.P,
    },
  ],

  solution: (v, r) => [
    `For payments without end the interest of one year must equal the payment. One year before the first payment the fund must hold ${v.A}/${v.i / 100} = ${g(r.F)} thousand pesos.`,
    `That is ${v.k - 1} years from today: ${g(r.F)}/(1 + ${v.i / 100})<sup>${v.k - 1}</sup> = ${say(r.P)} thousand pesos.`,
    `The formula A/i gives the value one year before the first payment, not at the time of the first payment. This year is easy to miss.`,
  ],

  refs: ['Engineering economics: perpetuity that starts later'],

  // Hand-solved: 240, 4 years, 6%: 3358.5.
  reference_instance: { vars: { A: 240, k: 4, i: 6 }, answers: ['3360'] },

  status: 'verified',
  bank_version: null,
};
