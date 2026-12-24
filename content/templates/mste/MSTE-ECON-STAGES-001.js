// MSTE-ECON-STAGES-001 — water main built now or in two stages: saving in present worth.
// Single item. Original scenario and wording (ROADMAP §3).
import { buildInStages } from '../../../js/models/buildInStages.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-STAGES-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Water main built now or in two stages: saving in present worth',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 30, max: 70, step: 1, unit: 'million pesos' },
    S1: { min: 18, max: 45, step: 1, unit: 'million pesos' },
    S2: { min: 16, max: 50, step: 1, unit: 'million pesos' },
    n: { min: 5, max: 14, step: 1, unit: 'years' },
    k: { min: 0.2, max: 0.8, step: 0.1, unit: 'million pesos' },
    i: { min: 6, max: 12, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the stages cost more in pesos but less in present worth', test: (v) => { let r; try { r = buildInStages(v); } catch { return false; } return v.S1 + v.S2 >= 1.1 * v.F && v.S1 >= 0.5 * v.F && v.S1 <= 0.7 * v.F && r.D >= 1.5; } },
  ],

  stem: 'A town can build a large water main now for {F} million pesos. Or it can build a smaller main now for {S1} million pesos and a second one {n} years from now for {S2} million pesos. Until then, the smaller main costs {k} million pesos more each year for pumping, paid at the end of each of the {n} years. After that the two plans cost the same. Money costs {i}% a year.',

  figure: null,
  model: buildInStages,
  live: null,

  items: [
    {
      ask: 'How much does the plan with two stages save in present worth?',
      pick: 'D', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'leftOutPumping', value: (v, r) => r.D + r.q },
        { name: 'leftOutSecondStage', value: (v, r) => v.F - v.S1 - r.q },
        { name: 'pumpingNotDiscounted', value: (v, r) => v.F - v.S1 - r.p - v.k * v.n },
        { name: 'oneYearPumping', value: (v, r) => v.F - v.S1 - r.p - v.k },
        { name: 'subtractedPumping', value: (v, r) => r.D + 2 * r.q },
        { name: 'valueLater', value: (v, r) => r.D / r.u },
        { name: 'simpleInterest', value: (v, r) => v.F - v.S1 - v.S2 / (1 + (v.n * v.i) / 100) - r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Second stage today: ${v.S2}/${1 + v.i / 100}<sup>${v.n}</sup> = ${g(r.p)} million pesos.`,
    `Extra pumping today: ${v.k}[1 − ${1 + v.i / 100}<sup>−${v.n}</sup>]/${v.i / 100} = ${g(r.q)} million pesos.`,
    `Two stages: ${v.S1} + ${g(r.p)} + ${g(r.q)} = ${g(r.T)} million pesos. Saving: ${v.F} − ${g(r.T)} = ${say(r.D)} million pesos.`,
  ],

  refs: ['Engineering economy: present worth, staged construction'],

  // Hand-solved: 2.74.
  reference_instance: { vars: { F: 40, S1: 24, S2: 25, n: 8, k: 0.3, i: 10 }, answers: ['2.74'] },

  status: 'verified',
  bank_version: null,
};
