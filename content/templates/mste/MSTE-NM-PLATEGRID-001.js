// MSTE-NM-PLATEGRID-001 — square plate with four different edge temperatures: temperature at an inner point of a coarse grid.
// Single item. Original scenario and wording (ROADMAP §3).
import { plateGrid } from '../../../js/models/plateGrid.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-PLATEGRID-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Square plate with four different edge temperatures: temperature at an inner point of a coarse grid',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    T: { min: 120, max: 300, step: 10, unit: '°C' },
    B: { min: 20, max: 60, step: 5, unit: '°C' },
    L: { min: 60, max: 160, step: 10, unit: '°C' },
    R: { min: 20, max: 60, step: 5, unit: '°C' },
  },
  constraints: [
    { rule: 'clearly different edges', test: (v) => v.T >= v.L + 40 && v.L >= v.R + 20 && v.B !== v.R },
  ],

  stem: 'The edges of a thin square plate are kept at {T}°C along the top, {B}°C along the bottom, {L}°C along the left side and {R}°C along the right side. A grid divides the plate into 3 by 3 equal squares, so it has four inner points. In the steady state, the temperature at each inner point is the mean of its four neighbors.',

  figure: null,
  model: plateGrid,
  live: null,

  items: [
    {
      ask: 'What temperature does this method give at the upper left inner point?',
      pick: 'u1', unit: '°C', sig: 3,
      distractors: [
        { name: 'allEdges', value: (v, r) => (v.T + v.B + v.L + v.R) / 4 },
        { name: 'twoEdges', value: (v, r) => (v.T + v.L) / 2 },
        { name: 'upperRight', value: (v, r) => r.u2 },
        { name: 'lowerLeft', value: (v, r) => r.u3 },
        { name: 'lowerRight', value: (v, r) => r.u4 },
        { name: 'zeroStart', value: (v, r) => (v.T + v.L) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u1) >= 0.012 * r.u1,
    },
  ],

  solution: (v, r) => [
    `Call the inner points u₁ (upper left), u₂ (upper right), u₃ (lower left) and u₄ (lower right). 4u₁ = ${v.T} + ${v.L} + u₂ + u₃, 4u₂ = ${v.T} + ${v.R} + u₁ + u₄, 4u₃ = ${v.B} + ${v.L} + u₁ + u₄, 4u₄ = ${v.B} + ${v.R} + u₂ + u₃.`,
    `Add the second and the third: 4(u₂ + u₃) = ${v.T + v.R + v.B + v.L} + 2(u₁ + u₄). Add the first and the fourth in the same way. Both sums are equal: u₂ + u₃ = u₁ + u₄ = ${g((v.T + v.R + v.B + v.L) / 2)}.`,
    `u₁ = (${v.T} + ${v.L} + ${g((v.T + v.R + v.B + v.L) / 2)})/4 = ${say(r.u1)}°C. The others are ${g(r.u2)}, ${g(r.u3)} and ${g(r.u4)}°C. A finer grid gives a better result.`,
  ],

  refs: ['Numerical methods: finite differences, Laplace equation'],

  // Hand-solved: sum 380: half 190; (200 + 100 + 190)/4 = 122.5 -> 210: sum 390, 195: (210 + 100 + 195)/4 = 126.25.
  reference_instance: { vars: { T: 210, B: 50, L: 100, R: 30 }, answers: ['126'] },

  status: 'verified',
  bank_version: null,
};
