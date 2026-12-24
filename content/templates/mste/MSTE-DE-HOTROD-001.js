// MSTE-DE-HOTROD-001 — rod heated at one end: temperature at a point from a second-order equation with two end conditions.
// Single item. Original scenario and wording (ROADMAP §3).
import { hotRod } from '../../../js/models/hotRod.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-HOTROD-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Rod heated at one end: temperature at a point from a second-order equation with two end conditions',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q0: { min: 80, max: 240, step: 10, unit: '°C' },
    m: { min: 2, max: 7, step: 0.5, unit: 'm⁻¹' },
    L: { min: 0.3, max: 0.8, step: 0.05, unit: 'm' },
    x: { min: 0.1, max: 0.5, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the point lies inside the rod', test: (v) => v.x >= 0.25 * v.L && v.x <= 0.75 * v.L },
    { rule: 'the rod cools clearly', test: (v) => v.m * v.L >= 1 && v.m * v.L <= 2.5 },
  ],

  stem: 'One end of a steel rod {L} m long is kept {q0}°C hotter than the air. The rod loses heat to the air along its length, and its other end is insulated. For the steady state, the excess temperature θ above the air follows d²θ/dx² = m²θ with m = {m} m⁻¹, where x is measured from the hot end.',

  figure: null,
  model: hotRod,
  live: null,

  items: [
    {
      ask: 'Determine the excess temperature at x = {x} m.',
      pick: 'q', unit: '°C', sig: 3,
      distractors: [
        { name: 'longRod', value: (v, r) => v.q0 * Math.exp(-v.m * v.x) },
        { name: 'straightLine', value: (v, r) => v.q0 * (1 - v.x / v.L) },
        { name: 'coldEnd', value: (v, r) => (v.q0 * Math.sinh(v.m * (v.L - v.x))) / Math.sinh(v.m * v.L) },
        { name: 'freeEnd', value: (v, r) => r.qe },
        { name: 'fromFreeEnd', value: (v, r) => (v.q0 * Math.cosh(v.m * v.x)) / Math.cosh(v.m * v.L) },
        { name: 'oneOverCosh', value: (v, r) => v.q0 / Math.cosh(v.m * v.x) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `The general solution is θ = A cosh m(L − x) + B sinh m(L − x).`,
    `No heat leaves the insulated end, so dθ/dx = 0 at x = L and B = 0. At x = 0, θ = ${v.q0}, so A = ${v.q0}/cosh mL.`,
    `θ = ${v.q0} cosh[${v.m}(${g(v.L - v.x)})]/cosh[${v.m}(${v.L})] = ${v.q0}(${g(Math.cosh(v.m * (v.L - v.x)))})/${g(Math.cosh(v.m * v.L))} = ${say(r.q)}°C above the air. At the free end it is still ${g(r.qe)}°C.`,
  ],

  refs: ['Differential equations: second-order linear equations, boundary conditions'],

  // Hand-solved: 150 cosh 0.9/cosh 1.5 = 150(1.433086)/2.352410 = 91.380.
  reference_instance: { vars: { q0: 150, m: 3, L: 0.5, x: 0.2 }, answers: ['91.4'] },

  status: 'verified',
  bank_version: null,
};
