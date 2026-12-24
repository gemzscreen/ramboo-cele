// MSTE-CM-SHAREFEE-001 — contract with a shared saving: total payment of the owner.
// Single item. Original scenario and wording (ROADMAP §3).
import { shareFee } from '../../../js/models/shareFee.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-SHAREFEE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Contract with a shared saving: total payment of the owner',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 60, max: 200, step: 5, unit: 'million pesos' },
    f: { min: 4, max: 16, step: 1, unit: 'million pesos' },
    C: { min: 50, max: 220, step: 2, unit: 'million pesos' },
    s: { min: 20, max: 45, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the fee is 5 to 10% of the target', test: (v) => v.f >= 0.05 * v.T && v.f <= 0.1 * v.T },
    { rule: 'the cost differs by 4 to 12%', test: (v) => Math.abs(v.C - v.T) >= 0.04 * v.T && Math.abs(v.C - v.T) <= 0.12 * v.T },
    { rule: 'the fee stays positive', test: (v) => { let r; try { r = shareFee(v); } catch { return false; } return r.fee >= 0.02 * v.T; } },
  ],

  stem: 'For a tunnel job, the owner and the contractor agree on a target cost of {T} million pesos and a target fee of {f} million pesos. The owner pays the actual cost plus a fee. For each peso that the actual cost is below the target, the fee rises by {s}% of that peso, and for each peso above the target it falls by the same share. The actual cost is {C} million pesos.',

  figure: null,
  model: shareFee,
  live: null,

  items: [
    {
      ask: 'How much does the owner pay in all?',
      pick: 'P', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'fixedFee', value: (v, r) => v.C + v.f },
        { name: 'target', value: (v, r) => v.T + v.f },
        { name: 'ownersShare', value: (v, r) => v.C + v.f + ((v.T - v.C) * (100 - v.s)) / 100 },
        { name: 'wrongWay', value: (v, r) => v.C + v.f - ((v.T - v.C) * v.s) / 100 },
        { name: 'percentFee', value: (v, r) => v.C * (1 + v.f / v.T) },
        { name: 'costOnly', value: (v, r) => v.C },
        { name: 'shareOfCost', value: (v, r) => v.C + v.f + (Math.sign(r.d) * v.s * v.C) / 100 },
        { name: 'targetCostNewFee', value: (v, r) => v.T + r.fee },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.004 * r.P,
    },
  ],

  solution: (v, r) => [
    `The actual cost is ${g(Math.abs(r.d))} million pesos ${r.d > 0 ? 'below' : 'above'} the target.`,
    `Fee: ${v.f} ${r.d > 0 ? '+' : '−'} ${v.s / 100}(${g(Math.abs(r.d))}) = ${g(r.fee)} million pesos.`,
    `The owner pays ${v.C} + ${g(r.fee)} = ${say(r.P)} million pesos. ${r.d > 0 ? 'Both sides gain from the saving.' : 'Both sides carry a part of the overrun.'}`,
  ],

  refs: ['Construction management: cost plus incentive fee'],

  // Hand-solved: 120 - 110 = 10; 9 + 3 = 12; 122.
  reference_instance: { vars: { T: 120, f: 9, C: 110, s: 30 }, answers: ['122'] },

  status: 'verified',
  bank_version: null,
};
