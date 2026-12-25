// MSTE-CALC-BALLTANK-001 — related rates: water that rises in a tank in the shape of a ball.
// Single item. Original scenario and wording (ROADMAP §3).
import { ballTank } from '../../../js/models/ballTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-BALLTANK-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Related rates: water that rises in a tank in the shape of a ball',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 2, max: 8, step: 0.5, unit: 'm' },
    h: { min: 0.5, max: 6, step: 0.1, unit: 'm' },
    q: { min: 5, max: 60, step: 1, unit: 'm³/h' },
  },
  constraints: [
    { rule: 'a level away from the bottom and the top', test: (v) => v.h >= 0.15 * v.D && v.h <= 0.85 * v.D },
    { rule: 'a level that is not at the middle', test: (v) => Math.abs(v.h - v.D / 2) >= 0.1 * v.D },
  ],

  stem: 'A water tank has the shape of a ball with an inside diameter of {D} m. Water flows in at {q} m³/h.',

  figure: null,
  model: ballTank,
  live: null,

  items: [
    {
      ask: 'How fast does the level rise when the water is {h} m deep at the lowest point?',
      pick: 'v', unit: 'mm/min', sig: 3,
      distractors: [
        { name: 'widestCircle', value: (v, r) => (1000 * v.q) / 60 / ((Math.PI * v.D * v.D) / 4) },
        { name: 'depthAsRadius', value: (v, r) => (1000 * v.q) / 60 / (Math.PI * v.h * v.h) },
        { name: 'heightAboveMiddle', value: (v, r) => (1000 * v.q) / 60 / (Math.PI * (v.D / 2 - v.h) ** 2) },
        { name: 'wetSurface', value: (v, r) => (1000 * v.q) / 60 / (Math.PI * v.D * v.h) },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.v },
        { name: 'half', value: (v, r) => r.v / 2 },
        { name: 'wholeSurface', value: (v, r) => (1000 * v.q) / 60 / (Math.PI * v.D * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `The rate of rise is the flow divided by the area of the water surface: dh/dt = Q/A.`,
    `At a depth h the surface is a circle with x² = R² − (R − h)² = h(D − h) = ${v.h}(${g(v.D - v.h)}) = ${g(v.h * (v.D - v.h))} m². A = π(${g(v.h * (v.D - v.h))}) = ${g(Math.PI * v.h * (v.D - v.h))} m².`,
    `Q = ${v.q}/60 = ${g(v.q / 60)} m³/min. dh/dt = ${g(v.q / 60)}/${g(Math.PI * v.h * (v.D - v.h))} = ${g(r.v / 1000)} m/min = ${say(r.v)} mm/min. The level rises slowest when the tank is half full.`,
  ],

  refs: ['Calculus: related rates'],

  // Hand-solved: 200/(3 pi) = 21.2207.
  reference_instance: { vars: { D: 4, h: 1, q: 12 }, answers: ['21.2'] },

  status: 'verified',
  bank_version: null,
};
