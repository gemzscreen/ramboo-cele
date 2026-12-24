// MSTE-ECON-DISCOUNTNOTE-001 — loan with the interest taken off in advance: true simple rate.
// Single item. Original scenario and wording (ROADMAP §3).
import { discountNote } from '../../../js/models/discountNote.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-DISCOUNTNOTE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Loan with the interest taken off in advance: true simple rate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 100000, max: 900000, step: 50000, unit: '₱' },
    d: { min: 12, max: 24, step: 1, unit: '%' },
    n: { min: 8, max: 18, step: 1, unit: 'months' },
  },
  constraints: [
    { rule: 'the discount matters', test: (v) => v.d * v.n >= 140 && v.n !== 12 },
  ],

  stem: 'A small contractor signs a promissory note to repay {F} pesos after {n} months. The lender takes a discount of {d}% a year, simple, off this amount in advance and hands over the rest.',

  figure: null,
  model: discountNote,
  live: null,

  items: [
    {
      ask: 'What simple interest rate per year does the contractor really pay on the money received?',
      pick: 'i', unit: '%', sig: 3,
      distractors: [
        { name: 'discountRate', value: (v, r) => v.d },
        { name: 'addedOnce', value: (v, r) => v.d * (1 + (v.d * v.n) / 1200) },
        { name: 'perTerm', value: (v, r) => (100 * r.D) / r.P },
        { name: 'ofRepaid', value: (v, r) => (100 * r.D) / v.F },
        { name: 'oneYear', value: (v, r) => v.d / (1 - v.d / 100) },
        { name: 'subtracted', value: (v, r) => v.d * (1 - (v.d * v.n) / 1200) },
        { name: 'twice', value: (v, r) => r.i * (1 + (v.d * v.n) / 1200) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.i) >= 0.03 * r.i,
    },
  ],

  solution: (v, r) => [
    `The discount is ${v.F}(${v.d / 100})(${v.n}/12) = ${g(r.D)} pesos, so the contractor receives ${v.F} − ${g(r.D)} = ${g(r.P)} pesos.`,
    `The interest in pesos is the same ${g(r.D)}, but it must be compared with the money that was received: ${g(r.D)}/${g(r.P)} = ${g(r.D / r.P)} for ${v.n} months.`,
    `i = ${g(r.D / r.P)}(12/${v.n}) = ${g(r.i / 100)}, or ${say(r.i)}% per year.`,
  ],

  refs: ['Engineering economics: bank discount'],

  // Hand-solved: 200 000 at 16 percent for 9 months: 24 000 and 176 000; 0.136364(12/9) = 18.182 percent.
  reference_instance: { vars: { F: 200000, d: 16, n: 9 }, answers: ['18.2'] },

  status: 'verified',
  bank_version: null,
};
