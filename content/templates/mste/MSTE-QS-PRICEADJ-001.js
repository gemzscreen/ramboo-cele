// MSTE-QS-PRICEADJ-001 — price adjustment of a payment with cost indices.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { priceAdjustment } from '../../../js/models/priceAdjustment.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PRICEADJ-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Price adjustment of a payment with cost indices',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 4, max: 30, step: 1, unit: 'million pesos' },
    L: { min: 102, max: 112, step: 1, unit: '%' },
    M: { min: 106, max: 126, step: 1, unit: '%' },
    F: { min: 108, max: 145, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the payment grows by 5 to 16%', test: (v) => { let r; try { r = priceAdjustment(v); } catch { return false; } return r.K >= 1.05 && r.K <= 1.16; } },
  ],

  stem: 'A contract adjusts the price of finished work with the factor K = 0.15 + 0.25L/L<sub>0</sub> + 0.45M/M<sub>0</sub> + 0.15F/F<sub>0</sub>, for labor, materials and fuel. The subscript 0 marks the index at the time of the bidding. Work worth {C} million pesos at the contract prices was done in a month when the labor index was {L}%, the materials index {M}% and the fuel index {F}% of its value at the bidding.',

  figure: null,
  model: priceAdjustment,
  live: null,

  items: [
    {
      ask: 'Determine the amount that the adjustment adds to the payment for this work.',
      pick: 'up', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutFixedPart', value: (v, r) => (1000 * v.C * (0.25 * v.L + 0.45 * v.M + 0.15 * v.F)) / 85 - 1000 * v.C },
        { name: 'averagedIndices', value: (v, r) => (1000 * v.C * (v.L + v.M + v.F - 300)) / 300 },
        { name: 'tookMaterialsOnly', value: (v, r) => 4.5 * v.C * (v.M - 100) },
        { name: 'dividedByFactor', value: (v, r) => r.up / r.K },
        { name: 'multipliedByFactor', value: (v, r) => r.up * r.K },
        { name: 'usedLaborForFuel', value: (v, r) => 10 * v.C * (0.4 * (v.L - 100) + 0.45 * (v.M - 100)) },
      ],
    },
  ],

  solution: (v, r) => [
    `K = 0.15 + 0.25(${v.L / 100}) + 0.45(${v.M / 100}) + 0.15(${v.F / 100}) = ${g(r.K)}.`,
    `The adjusted payment is ${g(r.K)}(${v.C}) = ${g(r.K * v.C)} million pesos.`,
    `Added: ${g(r.K - 1)}(${v.C}) million = ${say(r.up)} thousand pesos.`,
  ],

  refs: ['Construction contracts: price escalation with a parametric formula'],

  // Hand-solved: K = 1.155; 0.155(8) = 1.240 million.
  reference_instance: { vars: { C: 8, L: 108, M: 120, F: 130 }, answers: ['1240'] },

  status: 'verified',
  bank_version: null,
};
