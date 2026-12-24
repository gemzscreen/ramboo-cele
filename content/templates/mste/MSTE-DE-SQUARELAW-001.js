// MSTE-DE-SQUARELAW-001 — rate that goes with the square of the concentration: time to reach a level.
// Single item. Original scenario and wording (ROADMAP §3).
import { secondOrderDecay } from '../../../js/models/secondOrderDecay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-SQUARELAW-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Rate that goes with the square of the concentration: time to reach a level',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C0: { min: 3, max: 8, step: 0.5, unit: 'mg/L' },
    C1: { min: 0.6, max: 3, step: 0.2, unit: 'mg/L' },
    k: { min: 0.02, max: 0.15, step: 0.01, unit: 'L/(mg·h)' },
  },
  constraints: [
    { rule: 'a clear fall', test: (v) => v.C1 <= 0.5 * v.C0 && v.C1 >= 0.12 * v.C0 },
    { rule: 'the concentration wanted is not 1', test: (v) => v.C1 !== 1 },
  ],

  stem: 'In a treatment tank a chemical breaks down at a rate that is proportional to the square of its concentration: dC/dt = −kC², with k = {k} L/(mg·h). The concentration is {C0} mg/L at first. The tank is closed, and its water is well mixed.',

  figure: null,
  model: secondOrderDecay,
  live: null,

  items: [
    {
      ask: 'After how many hours is the concentration {C1} mg/L?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'firstOrder', value: (v, r) => Math.log(v.C0 / v.C1) / v.k },
        { name: 'constantRate', value: (v, r) => (v.C0 - v.C1) / (v.k * v.C0 * v.C0) },
        { name: 'endRate', value: (v, r) => (v.C0 - v.C1) / (v.k * v.C1 * v.C1) },
        { name: 'noStart', value: (v, r) => 1 / (v.k * v.C1) },
        { name: 'added', value: (v, r) => (1 / v.C1 + 1 / v.C0) / v.k },
        { name: 'halfTime', value: (v, r) => r.half },
        { name: 'differenceOnly', value: (v, r) => (v.C0 - v.C1) / v.k },
        { name: 'ratio', value: (v, r) => (v.C0 / v.C1) / (v.k * v.C0 * v.C1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Separate the variables: dC/C² = −k dt.`,
    `Integrate both sides: −1/C = −kt + constant, and at t = 0 this gives 1/C − 1/C₀ = kt.`,
    `t = (1/${v.C1} − 1/${v.C0})/${v.k} = ${say(r.t)} h. The reaction gets slower with time, because the rate depends on the square of the concentration.`,
  ],

  refs: ['Differential equations: separable equations'],

  // Hand-solved: (1/1.2 - 1/4)/0.05 = 0.583333/0.05 = 11.667.
  reference_instance: { vars: { C0: 4, C1: 1.2, k: 0.05 }, answers: ['11.7'] },

  status: 'verified',
  bank_version: null,
};
