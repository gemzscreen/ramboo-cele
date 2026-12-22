// MSTE-CALC-CURV-001 — radius of curvature of a parabola.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { parabolaCurvature } from '../../../js/models/parabolaCurvature.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-CURV-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Radius of curvature of a parabola at a given point',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 0.04, max: 0.4, step: 0.01, unit: '' },
    x: { min: 1, max: 6, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'slope at the point between 0.4 and 1', test: (v) => 2 * v.a * v.x >= 0.4 && 2 * v.a * v.x <= 1 + 1e-9 },
  ],

  stem: 'The curved floor at the foot of a spillway follows the parabola y = {a}x², with x and y in metres and the origin at the lowest point. The forms must be bent to '
    + 'the radius of the curve at each station. Consider the station at x = {x} m.',

  figure: null,
  model: parabolaCurvature,
  live: null,

  items: [
    {
      ask: 'Determine the radius of curvature at that station.',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedExponentOneHalf', value: (v, r) => Math.sqrt(1 + r.d1 ** 2) / r.d2 },
        { name: 'forgotTheExponent', value: (v, r) => (1 + r.d1 ** 2) / r.d2 },
        { name: 'ignoredTheSlope', value: (v, r) => 1 / r.d2 },
        { name: 'forgotToDivideBySecondDerivative', value: (v, r) => (1 + r.d1 ** 2) ** 1.5 },
        { name: 'halvedTheSecondDerivative', value: (v, r) => 2 * r.R },
      ],
    },
  ],

  solution: (v, r) => [
    `First derivative: y′ = 2(${v.a})x. At x = ${v.x}, y′ = ${g(r.d1)}.`,
    `Second derivative: y″ = 2(${v.a}) = ${g(r.d2)}, the same everywhere.`,
    `R = [1 + (y′)²]<sup>3/2</sup>/|y″| = [1 + (${g(r.d1)})²]<sup>3/2</sup>/${g(r.d2)} = ${f(r.R)} m.`,
    `At the lowest point y′ = 0 and the radius is smallest, 1/${g(r.d2)} = ${f(1 / r.d2)} m.`,
  ],

  refs: ['Calculus: radius of curvature R = [1 + (y′)²]^(3/2)/|y″|'],

  // Hand-solved: y' = 0.2(5) = 1; R = 2^1.5/0.2 = 2.82843/0.2 = 14.142.
  reference_instance: { vars: { a: 0.1, x: 5 }, answers: ['14.1'] },

  status: 'verified',
  bank_version: null,
};
