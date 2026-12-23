// MSTE-ECON-RETURN-001 — rate of return of a purchase with equal yearly savings.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { returnRate } from '../../../js/models/returnRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-RETURN-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Rate of return of a purchase with equal yearly savings',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 300, max: 900, step: 20, unit: 'thousand pesos' },
    A: { min: 90, max: 260, step: 10, unit: 'thousand pesos' },
    n: { min: 5, max: 10, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the rate of return is 8 to 30%', test: (v) => { let r; try { r = returnRate(v); } catch { return false; } return r.i >= 8 && r.i <= 30; } },
  ],

  stem: 'A contractor pays {P} thousand pesos for a bar-bending machine that saves {A} thousand pesos at the end of each year. The machine will last {n} years and will then be worth nothing.',

  figure: null,
  model: returnRate,
  live: null,

  items: [
    {
      ask: 'Determine the rate of return on this purchase.',
      pick: 'i', unit: '% a year', sig: 3,
      distractors: [
        { name: 'usedSimpleReturn', value: (v, r) => (100 * v.A) / v.P },
        { name: 'tookOutDepreciation', value: (v, r) => 100 * (v.A / v.P - 1 / v.n) },
        { name: 'usedHalfAsAverage', value: (v, r) => 200 * (v.A / v.P - 1 / v.n) },
        { name: 'usedTotalGain', value: (v, r) => (100 * (v.A * v.n - v.P)) / (v.A * v.n) },
        { name: 'usedSinglePayment', value: (v, r) => 100 * (((v.A * v.n) / v.P) ** (1 / v.n) - 1) },
        { name: 'usedGainOverCost', value: (v, r) => (100 * (v.A * v.n - v.P)) / v.P },
      ],
      valid: (x) => x < 100,
    },
  ],

  solution: (v, r) => [
    `At the rate of return, the present worth of the savings equals the cost: ${v.P} = ${v.A}[1 − (1 + i)<sup>−${v.n}</sup>]/i.`,
    `The factor must be ${v.P}/${v.A} = ${g(r.f)}.`,
    `By trial, or with the solver of a calculator, i = ${say(r.i)}% a year.`,
  ],

  refs: ['Engineering economy: rate of return'],

  // Hand-solved: factor 3.0 for 5 years: at 20% it is 2.991, at 19.86% it is 3.000.
  reference_instance: { vars: { P: 300, A: 100, n: 5 }, answers: ['19.9'] },

  status: 'verified',
  bank_version: null,
};
