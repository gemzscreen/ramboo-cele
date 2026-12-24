// MSTE-PHYS-HOIST-001 — material hoist with a counterweight: motor power while it speeds up.
// Single item. Original scenario and wording (ROADMAP §3).
import { hoistMotor } from '../../../js/models/hoistMotor.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-HOIST-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Material hoist with a counterweight: motor power while it speeds up',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 900, max: 2000, step: 50, unit: 'kg' },
    C: { min: 400, max: 1000, step: 50, unit: 'kg' },
    a: { min: 0.4, max: 1.2, step: 0.1, unit: 'm/s²' },
    v: { min: 0.8, max: 2, step: 0.1, unit: 'm/s' },
    e: { min: 70, max: 90, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the cage is well heavier than the counterweight', test: (v) => v.M >= 1.4 * v.C && v.M <= 2.5 * v.C },
  ],

  stem: 'The loaded cage of a material hoist has a mass of {M} kg. Its rope runs over a driving pulley at the top to a counterweight of {C} kg, which goes down when the cage goes up. The cage starts upward with an acceleration of {a} m/s². The drive has an efficiency of {e}%. Neglect the mass of the rope and of the pulley. Use g = 9.81 m/s².',

  figure: null,
  model: hoistMotor,
  live: null,

  items: [
    {
      ask: 'What power must the motor give at the moment when the cage moves at {v} m/s and still speeds up at this rate?',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'steadySpeed', value: (v, r) => ((v.M - v.C) * 9.81 * v.v) / (10 * v.e) },
        { name: 'leftOutEfficiency', value: (v, r) => (r.P * v.e) / 100 },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.P * v.e * v.e) / 1e4 },
        { name: 'leftOutCounterweight', value: (v, r) => (r.T1 * v.v) / (10 * v.e) },
        { name: 'acceleratedDifference', value: (v, r) => ((v.M - v.C) * (9.81 + v.a) * v.v) / (10 * v.e) },
        { name: 'addedCounterweight', value: (v, r) => ((r.T1 + r.T2) * v.v) / (10 * v.e) },
        { name: 'usedHalfSpeed', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The rope pulls the cage with ${v.M}(9.81 + ${v.a}) = ${g(r.T1)} N.`,
    `The counterweight speeds up downward, so its side of the rope carries only ${v.C}(9.81 − ${v.a}) = ${g(r.T2)} N.`,
    `The pulley must supply the difference, ${g(r.T1 - r.T2)} N, at ${v.v} m/s. Motor power: ${g(r.T1 - r.T2)}(${v.v})/${v.e / 100} = ${g(1000 * r.P)} W = ${say(r.P)} kW.`,
  ],

  refs: ['Physics: Newton\'s second law, power'],

  // Hand-solved: 12.0.
  reference_instance: { vars: { M: 1200, C: 700, a: 0.8, v: 1.5, e: 80 }, answers: ['12.0'] },

  status: 'verified',
  bank_version: null,
};
