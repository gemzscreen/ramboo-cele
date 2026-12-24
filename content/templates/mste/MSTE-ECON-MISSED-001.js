// MSTE-ECON-MISSED-001 — yearly savings with two missed years: fund at the end.
// Single item. Original scenario and wording (ROADMAP §3).
import { missedDeposits } from '../../../js/models/missedDeposits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-MISSED-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Yearly savings with two missed years: fund at the end',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 100, max: 400, step: 10, unit: 'thousand pesos' },
    i: { min: 4, max: 10, step: 0.5, unit: '%' },
    n: { min: 10, max: 18, step: 1, unit: 'years' },
    k: { min: 3, max: 7, step: 1, unit: '' },
    k2: { min: 4, max: 8, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the missed years follow each other', test: (v) => v.k2 === v.k + 1 },
  ],

  stem: 'A contractor plans to put {A} thousand pesos into a fund at the end of each year for {n} years, to replace a crane. The fund earns {i}% a year. In years {k} and {k2} business is slow, and no deposit is made. All the other deposits are made as planned.',

  figure: null,
  model: missedDeposits,
  live: null,

  items: [
    {
      ask: 'How much is in the fund right after the last deposit?',
      pick: 'F', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'noneMissed', value: (v, r) => r.F0 },
        { name: 'noInterestOnMissed', value: (v, r) => r.F0 - 2 * v.A },
        { name: 'oneMissed', value: (v, r) => r.F0 - v.A * (1 + v.i / 100) ** (v.n - v.k) },
        { name: 'fewerYears', value: (v, r) => (v.A * ((1 + v.i / 100) ** (v.n - 2) - 1)) / (v.i / 100) },
        { name: 'noInterest', value: (v, r) => v.A * (v.n - 2) },
        { name: 'missedAtStart', value: (v, r) => r.F0 - v.A * ((1 + v.i / 100) ** (v.n - 1) + (1 + v.i / 100) ** (v.n - 2)) },
        { name: 'subtractedTwice', value: (v, r) => r.F0 - 2 * r.lost },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.015 * r.F,
    },
  ],

  solution: (v, r) => [
    `With all ${v.n} deposits: ${v.A}[(1 + ${g(v.i / 100)})<sup>${v.n}</sup> − 1]/${g(v.i / 100)} = ${g(r.F0)} thousand pesos.`,
    `The two missed deposits would have grown for ${v.n - v.k} and ${v.n - v.k2} years: ${v.A}(${g(1 + v.i / 100)}<sup>${v.n - v.k}</sup> + ${g(1 + v.i / 100)}<sup>${v.n - v.k2}</sup>) = ${g(r.lost)} thousand pesos.`,
    `Fund: ${g(r.F0)} − ${g(r.lost)} = ${say(r.F)} thousand pesos.`,
  ],

  refs: ['Engineering economy: annuities'],

  // Hand-solved: year by year.
  reference_instance: { vars: { A: 150, i: 8, n: 12, k: 5, k2: 6 }, answers: ['2350'] },

  status: 'verified',
  bank_version: null,
};
