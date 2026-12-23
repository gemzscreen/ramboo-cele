// MSTE-CALC-HEAP-001 — volume between two circles under a curved surface, by polar coordinates.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ringUnderDome } from '../../../js/models/ringUnderDome.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-HEAP-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Volume between two circles under a curved surface, by polar coordinates',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
    R: { min: 4, max: 12, step: 0.5, unit: 'm' },
    a: { min: 1, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the inner circle is 20 to 60% of the outer one', test: (v) => v.a >= 0.2 * v.R && v.a <= 0.6 * v.R },
    { rule: 'the sand is not steeper than it can stand', test: (v) => v.H <= 0.3 * v.R },
  ],

  stem: 'A round heap of sand has the surface z = {H}(1 − r²/{R}²), with z and r in meters and r measured from its center line. A round shaft of radius {a} m stands in the middle of the heap, so there is no sand inside r = {a} m.',

  figure: null,
  model: ringUnderDome,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the sand.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutShaft', value: (v, r) => r.all },
        { name: 'gaveVolumeOfShaft', value: (v, r) => r.core },
        { name: 'leftOutRadiusInIntegral', value: (v, r) => 2 * Math.PI * v.H * (v.R - v.a - (v.R ** 3 - v.a ** 3) / (3 * v.R ** 2)) },
        { name: 'usedHalfTurn', value: (v, r) => r.V / 2 },
        { name: 'subtractedStraightShaft', value: (v, r) => r.all - Math.PI * v.a * v.a * v.H },
        { name: 'tookCone', value: (v, r) => (Math.PI * v.H * (v.R ** 2 - v.a ** 2)) / 3 },
        { name: 'leftOutSquareOfDifference', value: (v, r) => (Math.PI * v.H * (v.R ** 2 - v.a ** 2)) / 2 },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `In polar coordinates dA = r dr dθ, so V = 2π∫${v.H}(1 − r²/${g(v.R * v.R)})r dr from ${v.a} to ${v.R}.`,
    `= 2π(${v.H})[r²/2 − r⁴/${g(4 * v.R * v.R)}] from ${v.a} to ${v.R}.`,
    `At ${v.R}: ${g((v.R * v.R) / 4)}. At ${v.a}: ${g((v.a * v.a) / 2 - v.a ** 4 / (4 * v.R * v.R))}.`,
    `V = 2π(${v.H})(${g((v.R * v.R) / 4)} − ${g((v.a * v.a) / 2 - v.a ** 4 / (4 * v.R * v.R))}) = ${say(r.V)} m³.`,
  ],

  refs: ['Integral calculus: double integral in polar coordinates'],

  // Hand-solved: 2π(3)[25 − (2 − 0.04)] = 18.8496(23.04) = 434.
  reference_instance: { vars: { H: 3, R: 10, a: 2 }, answers: ['434'] },

  status: 'verified',
  bank_version: null,
};
