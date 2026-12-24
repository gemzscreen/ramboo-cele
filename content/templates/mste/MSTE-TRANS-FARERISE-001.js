// MSTE-TRANS-FARERISE-001 — higher bus fare: passengers left with a constant elasticity.
// Single item. Original scenario and wording (ROADMAP §3).
import { fareElastic } from '../../../js/models/fareElastic.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-FARERISE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Higher bus fare: passengers left with a constant elasticity',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 2000, max: 20000, step: 500, unit: '' },
    p1: { min: 12, max: 30, step: 1, unit: '₱' },
    p2: { min: 15, max: 50, step: 1, unit: '₱' },
    e: { min: 0.3, max: 0.9, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a clear rise', test: (v) => v.p2 >= 1.25 * v.p1 && v.p2 <= 1.8 * v.p1 },
    { rule: 'the loss is clear', test: (v) => v.e * Math.log(v.p2 / v.p1) >= 0.12 },
  ],

  stem: 'A bus line carries {Q} passengers a day at a fare of {p1} pesos. The fare will rise to {p2} pesos. Surveys show that the demand has a constant elasticity of −{e} with respect to the fare, so the number of passengers follows Q = kp<sup>−{e}</sup>.',

  figure: null,
  model: fareElastic,
  live: null,

  items: [
    {
      ask: 'How many passengers a day can be expected at the new fare?',
      pick: 'Q2', unit: '', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => v.Q * (1 - v.e * (v.p2 / v.p1 - 1)) },
        { name: 'fullProportion', value: (v, r) => (v.Q * v.p1) / v.p2 },
        { name: 'timesElasticity', value: (v, r) => v.Q * v.e },
        { name: 'halfElasticity', value: (v, r) => v.Q * (v.p2 / v.p1) ** (-v.e / 2) },
        { name: 'ofNewFare', value: (v, r) => v.Q * (1 - v.e * (1 - v.p1 / v.p2)) },
        { name: 'lostOnly', value: (v, r) => v.Q - r.Q2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q2) >= 0.02 * r.Q2,
    },
  ],

  solution: (v, r) => [
    `The constant k cancels when the two states are compared: Q₂/Q₁ = (p₂/p₁)<sup>−${v.e}</sup>.`,
    `(p₂/p₁)<sup>−${v.e}</sup> = (${v.p2}/${v.p1})<sup>−${v.e}</sup> = ${g(r.Q2 / v.Q)}.`,
    `Q₂ = ${v.Q}(${g(r.Q2 / v.Q)}) = ${say(r.Q2)} passengers a day. The income still grows, from ${g(r.I1)} to ${g(r.I2)} pesos a day, because the size of the elasticity is less than 1.`,
  ],

  refs: ['Transportation engineering: elasticity of demand'],

  // Hand-solved: 8000(21/15)^-0.4 = 8000(0.874076) = 6992.6.
  reference_instance: { vars: { Q: 8000, p1: 15, p2: 21, e: 0.4 }, answers: ['6990'] },

  status: 'verified',
  bank_version: null,
};
