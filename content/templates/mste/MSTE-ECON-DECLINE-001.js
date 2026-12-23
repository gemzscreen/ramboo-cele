// MSTE-ECON-DECLINE-001 — declining-balance depreciation with a constant percentage: book value.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { mathesonBook } from '../../../js/models/mathesonBook.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-ECON-DECLINE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.depreciation',
  archetype: 'Declining-balance depreciation with a constant percentage: book value',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 300000, max: 900000, step: 50000, unit: 'pesos' },
    S: { min: 30000, max: 120000, step: 10000, unit: 'pesos' },
    n: { min: 6, max: 12, step: 1, unit: 'years' },
    m: { min: 2, max: 6, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'salvage is 6% to 25% of the cost', test: (v) => v.S / v.C >= 0.06 && v.S / v.C <= 0.25 },
    { rule: 'the age is at least two years short of the life', test: (v) => v.m <= v.n - 2 },
  ],

  stem: 'A diesel generator set costs ₱{C:comma}. After {n} years it can be sold for ₱{S:comma}. Its owner uses the declining-balance method with one constant percentage, chosen so that the book value at the end of its life equals the salvage value. The set is now {m} years old.',

  figure: null,
  model: mathesonBook,
  live: null,

  items: [
    {
      ask: 'What is its book value now?',
      pick: 'book', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => v.C - ((v.C - v.S) * v.m) / v.n },
        { name: 'usedDoubleDeclining', value: (v, r) => v.C * (1 - 2 / v.n) ** v.m },
        { name: 'gaveTotalDepreciation', value: (v, r) => v.C - r.book },
        { name: 'usedOneYearLess', value: (v, r) => r.book / (1 - r.k) },
        { name: 'usedOneYearMore', value: (v, r) => r.book * (1 - r.k) },
      ],
    },
  ],

  solution: (v, r) => [
    `The value that stays each year is (${c(v.S)}/${c(v.C)})<sup>1/${v.n}</sup> = ${g(1 - r.k)} of the value before it, so the rate is ${g(100 * r.k)}%.`,
    `After ${v.m} years: ${c(v.C)}(${g(1 - r.k)})<sup>${v.m}</sup> = ${f(r.book)} pesos.`,
  ],

  refs: ['Declining-balance method (Matheson’s formula): k = 1 − (S/C)^(1/n)'],

  // Hand-solved: 500 000(0.1)^(3/8) = 210 848.
  reference_instance: { vars: { C: 500000, S: 50000, n: 8, m: 3 }, answers: ['211000'] },

  status: 'verified',
  bank_version: null,
};
