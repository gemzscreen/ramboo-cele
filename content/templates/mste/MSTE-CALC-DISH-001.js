// MSTE-CALC-DISH-001 — area of a dish made by turning a parabola about its axis.
// Single item. Original scenario and wording (ROADMAP §3).
import { dishSurface } from '../../../js/models/dishSurface.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-DISH-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Area of a dish made by turning a parabola about its axis',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 6, max: 20, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 6, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the depth is 0.2 to 0.5 of the width', test: (v) => v.h >= 0.2 * v.D && v.h <= 0.5 * v.D },
  ],

  stem: 'The roof of a chapel is a shell in the shape of a parabola turned about its upright axis. The shell is {D} m wide at its base and {h} m high. Its curved surface will be covered with waterproofing.',

  figure: null,
  model: dishSurface,
  live: null,

  items: [
    {
      ask: 'Determine the area of the curved surface.',
      pick: 'S', unit: 'm²', sig: 3,
      distractors: [
        { name: 'flatArea', value: (v, r) => r.flat },
        { name: 'usedCone', value: (v, r) => Math.PI * r.R * Math.hypot(r.R, v.h) },
        { name: 'usedSphereCap', value: (v, r) => Math.PI * (r.R * r.R + v.h * v.h) },
        { name: 'leftOutLowerLimit', value: (v, r) => ((Math.PI * r.R) / (6 * v.h * v.h)) * (r.R * r.R + 4 * v.h * v.h) ** 1.5 },
        { name: 'leftOutPi', value: (v, r) => r.S / Math.PI },
        { name: 'usedCylinder', value: (v, r) => Math.PI * v.D * v.h },
        { name: 'usedHalfOfIt', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `Measured down from the top, y = ${v.h}(x/${r.R})², so dy/dx = ${g(2 * v.h / r.R / r.R)}x.`,
    `A ring of radius x has the area 2πx√(1 + (dy/dx)²) dx. Integrate from 0 to ${r.R}.`,
    `With k = ${g(2 * v.h / r.R / r.R)}: S = (2π/(3k²))[(1 + k²(${r.R})²)<sup>3/2</sup> − 1] = (2π/${g(3 * (2 * v.h / r.R / r.R) ** 2)})(${g((1 + (2 * v.h / r.R) ** 2) ** 1.5)} − 1) = ${say(r.S)} m². The floor area is only ${g(r.flat)} m².`,
  ],

  refs: ['Integral calculus: area of a surface of revolution'],

  // Hand-solved: 4π(181.02 − 64)/24 = 61.3.
  reference_instance: { vars: { D: 8, h: 2 }, answers: ['61.3'] },

  status: 'verified',
  bank_version: null,
};
