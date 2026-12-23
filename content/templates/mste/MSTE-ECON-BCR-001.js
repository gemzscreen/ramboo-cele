// MSTE-ECON-BCR-001 — benefit-cost ratio of a public project.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { benefitCost } from '../../../js/models/benefitCost.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-ECON-BCR-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Benefit-cost ratio of a public project',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 10, max: 60, step: 2, unit: 'million pesos' },
    B: { min: 2, max: 10, step: 0.2, unit: 'million pesos' },
    O: { min: 0.2, max: 1.2, step: 0.1, unit: 'million pesos' },
    i: { min: 6, max: 12, step: 1, unit: '%' },
    n: { min: 15, max: 30, step: 5, unit: 'years' },
  },
  constraints: [
    { rule: 'the ratio is from 0.7 to 1.8', test: (v) => { const x = benefitCost(v).ratio; return x >= 0.7 && x <= 1.8 && Math.abs(x - 1) >= 0.05; } },
    { rule: 'upkeep is 5 to 25% of the benefits', test: (v) => v.O >= 0.05 * v.B && v.O <= 0.25 * v.B },
  ],

  stem: 'A town plans a small bridge that costs {C} million pesos and lasts {n} years with no salvage value. It will save road users {B} million pesos a year, and its upkeep costs {O} million pesos a year. The interest rate is {i}%.',

  figure: null,
  model: benefitCost,
  live: null,

  items: [
    {
      ask: 'Determine the benefit-cost ratio of the bridge. Add the yearly upkeep to the yearly cost of the bridge in the denominator.',
      pick: 'ratio', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutUpkeep', value: (v, r) => v.B / r.A },
        { name: 'leftOutInterest', value: (v, r) => v.B / (v.C / v.n + v.O) },
        { name: 'usedInterestOnly', value: (v, r) => v.B / ((v.C * v.i) / 100 + v.O) },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.ratio },
        { name: 'tookUpkeepFromBenefits', value: (v, r) => r.modified },
      ],
    },
  ],

  solution: (v, r) => [
    `Yearly cost of the bridge: ${v.C}(${p(v.i / 100)})/[1 − (${p(1 + v.i / 100)})<sup>−${v.n}</sup>] = ${g(r.A)} million pesos.`,
    `Benefit-cost ratio: ${v.B}/(${g(r.A)} + ${v.O}) = ${say(r.ratio)}. ${r.ratio > 1 ? 'It is above 1, so the project pays.' : 'It is below 1, so the project does not pay at this rate.'}`,
  ],

  refs: ['Conventional benefit-cost ratio with yearly worths'],

  // Hand-solved: 26 × 0.101852 = 2.6482; 3.6/(2.6482 + 0.4) = 1.181.
  reference_instance: { vars: { C: 26, B: 3.6, O: 0.4, i: 8, n: 20 }, answers: ['1.18'] },

  status: 'verified',
  bank_version: null,
};
