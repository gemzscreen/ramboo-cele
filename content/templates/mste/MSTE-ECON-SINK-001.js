// MSTE-ECON-SINK-001 — sinking fund with quarterly deposits to replace a machine.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sinkingDeposit } from '../../../js/models/sinkingDeposit.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-ECON-SINK-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Sinking fund with quarterly deposits to replace a machine',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 800, max: 4000, step: 100, unit: 'thousand pesos' },
    S: { min: 50, max: 400, step: 50, unit: 'thousand pesos' },
    r: { min: 4, max: 12, step: 1, unit: '%' },
    n: { min: 4, max: 10, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'salvage is 5 to 20% of the cost', test: (v) => v.S >= 0.05 * v.C && v.S <= 0.2 * v.C },
  ],

  stem: 'A contractor will replace a concrete mixer truck after {n} years at a cost of ₱{C:pesos}. The old truck can then be sold for ₱{S:pesos}. To raise the rest, the contractor makes equal deposits at the end of every quarter into a fund that pays {r}% a year, compounded quarterly.',

  figure: null,
  model: sinkingDeposit,
  live: null,

  items: [
    {
      ask: 'Determine the amount of each deposit.',
      pick: 'dep', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'leftOutSalvage', value: (v, r) => (1000 * v.C) / r.factor },
        { name: 'leftOutInterest', value: (v, r) => r.need / r.N },
        { name: 'usedYearlyDeposits', value: (v, r) => (r.need * (v.r / 100)) / ((1 + v.r / 100) ** v.n - 1) },
        { name: 'usedYearlyRateEachQuarter', value: (v, r) => (r.need * (v.r / 100)) / ((1 + v.r / 100) ** r.N - 1) },
        { name: 'usedPresentWorthFactor', value: (v, r) => (r.need * r.i) / (1 - (1 + r.i) ** -r.N) },
      ],
    },
  ],

  solution: (v, r) => [
    `Amount needed: ₱${c(1000 * v.C)} − ₱${c(1000 * v.S)} = ₱${c(r.need)}.`,
    `Rate for each quarter: ${p(100 * r.i)}%, for ${r.N} deposits. Compound amount factor: [(1 + ${p(r.i)})<sup>${r.N}</sup> − 1]/${p(r.i)} = ${g(r.factor)}.`,
    `Deposit: ${c(r.need)}/${g(r.factor)} = ₱${f(r.dep)}.`,
  ],

  refs: ['Sinking fund: A = F i/[(1 + i)^n − 1]'],

  // Hand-solved: 900 000/24.29737 = 37 041.
  reference_instance: { vars: { C: 1000, S: 100, r: 8, n: 5 }, answers: ['37000'] },

  status: 'verified',
  bank_version: null,
};
