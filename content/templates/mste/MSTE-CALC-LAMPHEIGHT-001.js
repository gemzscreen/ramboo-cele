// MSTE-CALC-LAMPHEIGHT-001 — lamp above a round court: height that lights the edge best.
// Single item. Original scenario and wording (ROADMAP §3).
import { lampHeight } from '../../../js/models/lampHeight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-LAMPHEIGHT-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Lamp above a round court: height that lights the edge best',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R: { min: 5, max: 16, step: 0.5, unit: 'm' },
    I: { min: 20000, max: 20000, step: 1, unit: 'cd' },
  },
  constraints: [
  ],

  stem: 'One lamp hangs above the center of a round playing court with a radius of {R} m. The light that falls on the level ground at a point is E = I cos θ/d², where I is the strength of the lamp, the same in all directions, d is the distance from the lamp to the point, and θ is the angle between the ray and the vertical.',

  figure: null,
  model: lampHeight,
  live: null,

  items: [
    {
      ask: 'How high above the ground should the lamp hang, so that the edge of the court gets the most light?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => v.R },
        { name: 'halfRadius', value: (v, r) => v.R / 2 },
        { name: 'timesRoot', value: (v, r) => v.R * Math.SQRT2 },
        { name: 'rootThree', value: (v, r) => v.R / Math.sqrt(3) },
        { name: 'equilateral', value: (v, r) => v.R * Math.sqrt(3) },
        { name: 'twoThirds', value: (v, r) => (2 * v.R) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `With height h: cos θ = h/d and d² = R² + h², so E = Ih/(R² + h²)^(3/2).`,
    `dE/dh = 0 gives (R² + h²) − 3h² = 0, so h² = R²/2.`,
    `h = ${v.R}/√2 = ${say(r.h)} m. A lower lamp shines too flat on the edge, and a higher lamp is too far away.`,
  ],

  refs: ['Calculus: largest and smallest values'],

  // Hand-solved: R/sqrt 2.
  reference_instance: { vars: { R: 10, I: 20000 }, answers: ['7.07'] },

  status: 'verified',
  bank_version: null,
};
