// MSTE-ECON-FUND-001 — sinking-fund depreciation: book value after some years.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sinkingFundBook } from '../../../js/models/sinkingFundBook.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-FUND-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.depreciation',
  archetype: 'Sinking-fund depreciation: book value after some years',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 300, max: 1500, step: 50, unit: 'thousand pesos' },
    S: { min: 30, max: 150, step: 10, unit: 'thousand pesos' },
    n: { min: 8, max: 15, step: 1, unit: 'years' },
    k: { min: 3, max: 7, step: 1, unit: 'years' },
    i: { min: 5, max: 12, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the salvage value is 5 to 15% of the cost', test: (v) => v.S >= 0.05 * v.C && v.S <= 0.15 * v.C },
    { rule: 'the years so far are 30 to 70% of the life', test: (v) => v.k >= 0.3 * v.n && v.k <= 0.7 * v.n },
  ],

  stem: 'A concrete batching plant costs ₱{C:pesos}. It is expected to last {n} years and then sell for ₱{S:pesos}. Its depreciation is worked out by the sinking-fund method at {i}% interest.',

  figure: null,
  model: sinkingFundBook,
  live: null,

  items: [
    {
      ask: 'Determine its book value after {k} years.',
      pick: 'B', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => v.C - ((v.C - v.S) * v.k) / v.n },
        { name: 'leftOutInterestOfFund', value: (v, r) => v.C - v.k * r.d },
        { name: 'leftOutSalvage', value: (v, r) => v.C - (r.D * v.C) / (v.C - v.S) },
        { name: 'gaveDepreciation', value: (v, r) => r.D },
        { name: 'usedYearsLeft', value: (v, r) => v.C - (r.d * ((1 + v.i / 100) ** (v.n - v.k) - 1)) / (v.i / 100) },
        { name: 'subtractedOneDeposit', value: (v, r) => v.C - r.d },
        { name: 'subtractedSalvageAgain', value: (v, r) => r.B - v.S },
      ],
      valid: (x, v) => x > v.S && x < v.C,
    },
  ],

  solution: (v, r) => [
    `The fund must reach ${v.C} − ${v.S} = ${v.C - v.S} thousand pesos in ${v.n} years.`,
    `Yearly deposit: ${v.C - v.S}(${v.i / 100})/[(1 + ${v.i / 100})<sup>${v.n}</sup> − 1] = ${g(r.d)}.`,
    `In the fund after ${v.k} years: ${g(r.d)}[(1 + ${v.i / 100})<sup>${v.k}</sup> − 1]/${v.i / 100} = ${g(r.D)}. This is the depreciation so far.`,
    `Book value: ${v.C} − ${g(r.D)} = ${say(r.B)} thousand pesos.`,
  ],

  refs: ['Engineering economy: sinking-fund depreciation'],

  // Hand-solved: 450(0.08)/1.158925 = 31.063; × 4.50611 = 139.97; 500 − 139.97 = 360.
  reference_instance: { vars: { C: 500, S: 50, n: 10, k: 4, i: 8 }, answers: ['360'] },

  status: 'verified',
  bank_version: null,
};
