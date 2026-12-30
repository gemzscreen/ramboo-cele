// PSAD-EM-HILLTOP-001 — car over the top of a hill and through a dip: force of the road, speed at which it lifts off.
// Situation. Original scenario and wording (ROADMAP §3).
import { hillTop } from '../../../js/models/hillTop.js';
import { figHillTop } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-HILLTOP-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Car over the top of a hill and through a dip: force of the road, speed at which it lifts off',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 1000, max: 2400, step: 100, unit: 'kg' },
    V: { min: 40, max: 70, step: 5, unit: 'km/h' },
    R: { min: 60, max: 150, step: 5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A road follows an arc of {R} m radius over the top of a hill and an arc of the same radius through the dip behind it. A car with a mass of {m} kg passes both at a constant {V} km/h. Neglect the drag of the air and the size of the car. Use g = 9.81 m/s².',

  figure: figHillTop,
  model: hillTop,
  live: null,

  items: [
    {
      ask: 'Determine the total force of the road on the car at the top of the hill.',
      pick: 'N1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'gaveDip', value: (v, r) => r.N2 },
        { name: 'gaveCentripetal', value: (v, r) => (v.m * r.a) / 1000 },
        { name: 'tookHalfOfTerm', value: (v, r) => (v.m * (9.81 - r.a / 2)) / 1000 },
        { name: 'tookTermTwice', value: (v, r) => (v.m * (9.81 - 2 * r.a)) / 1000 },
        { name: 'gaveOneAxle', value: (v, r) => r.N1 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N1) >= 0.05 * Math.abs(r.N1),
    },
    {
      ask: 'Determine the total force of the road on the car at the bottom of the dip.',
      pick: 'N2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'gaveTop', value: (v, r) => r.N1 },
        { name: 'tookTermTwice', value: (v, r) => (v.m * (9.81 + 2 * r.a)) / 1000 },
        { name: 'tookHalfOfTerm', value: (v, r) => (v.m * (9.81 + r.a / 2)) / 1000 },
        { name: 'doubledWeight', value: (v, r) => 2 * r.W },
        { name: 'usedRootSum', value: (v, r) => (v.m * Math.hypot(9.81, r.a)) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N2) >= 0.05 * Math.abs(r.N2),
    },
    {
      ask: 'At what speed would the car begin to leave the road at the top of the hill?',
      pick: 'Vf', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveMetersPerSecond', value: (v, r) => r.Vf / 3.6 },
        { name: 'usedTwoG', value: (v, r) => r.Vf * Math.SQRT2 },
        { name: 'usedHalf', value: (v, r) => r.Vf / Math.SQRT2 },
        { name: 'addedBothForces', value: (v, r) => 3.6 * Math.sqrt((9.81 + 2 * r.a) * v.R) },
        { name: 'usedNetForce', value: (v, r) => 3.6 * Math.sqrt((9.81 - r.a) * v.R) },
        { name: 'usedDipForce', value: (v, r) => 3.6 * Math.sqrt((9.81 + r.a) * v.R) },
      ],
      valid: (x, v, r) => x > v.V && Math.abs(x - r.Vf) >= 0.05 * r.Vf,
    },
  ],

  solution: (v, r) => [
    `v = ${v.V}/3.6 = ${g(v.V / 3.6)} m/s. The car turns toward the center of the arc with v²/R = ${g(r.a)} m/s². At the top the center lies below, so mg − N = mv²/R: N = ${v.m}(9.81 − ${g(r.a)})/1000 = ${say(r.N1)} kN.`,
    `In the dip the center lies above, so N − mg = mv²/R: N = ${v.m}(9.81 + ${g(r.a)})/1000 = ${say(r.N2)} kN.`,
    `The car begins to lift when N = 0 at the top: v² = gR = 9.81(${v.R}), so v = ${g(r.Vf / 3.6)} m/s = ${say(r.Vf)} km/h.`,
  ],

  refs: ['Dynamics: motion on a vertical curve'],

  // Hand-solved: 8.87; 18.6; 100.85.
  reference_instance: { vars: { m: 1400, V: 60, R: 80 }, answers: ['8.87', '18.6', '101'] },

  status: 'verified',
  bank_version: null,
};
