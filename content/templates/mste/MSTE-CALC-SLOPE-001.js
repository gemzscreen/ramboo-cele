// MSTE-CALC-SLOPE-001 — slope of an elliptical arch by implicit differentiation.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ellipseSlope } from '../../../js/models/ellipseSlope.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-SLOPE-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Implicit differentiation: slope of an ellipse at a point',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 6, max: 15, step: 1, unit: 'm' },
    b: { min: 3, max: 8, step: 0.5, unit: 'm' },
    x: { min: 2, max: 12, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the point is between 30% and 85% of the way to the springing', test: (v) => v.x / v.a >= 0.3 && v.x / v.a <= 0.85 },
    { rule: 'the arch is wider than it is high', test: (v) => v.b <= 0.75 * v.a },
  ],

  stem: 'The underside of a bridge arch is the upper half of the ellipse x²/{a}² + y²/{b}² = 1, with x and y in metres measured from the centre of the span. Falsework is to be cut to the slope of the arch at x = {x} m.',

  figure: null,
  model: ellipseSlope,
  live: null,

  items: [
    {
      ask: 'How steep is the arch at that point? Give the size of dy/dx.',
      pick: 'slope', unit: '', sig: 3,
      distractors: [
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.slope },
        { name: 'forgotTheSquares', value: (v, r) => (v.b * v.x) / (v.a * r.y) },
        { name: 'swappedTheAxes', value: (v, r) => (v.a * v.a * v.x) / (v.b * v.b * r.y) },
        { name: 'usedStraightChord', value: (v, r) => (v.b - r.y) / v.x },
        { name: 'usedXOverY', value: (v, r) => v.x / r.y },
      ],
    },
  ],

  solution: (v, r) => [
    `Differentiate with respect to x: 2x/${v.a}² + (2y/${v.b}²)(dy/dx) = 0, so dy/dx = −(${v.b}²x)/(${v.a}²y).`,
    `Height at x = ${v.x}: y = ${v.b}√(1 − ${v.x}²/${v.a}²) = ${g(r.y)} m.`,
    `Size of the slope: ${v.b}²(${v.x})/[${v.a}²(${g(r.y)})] = ${f(r.slope)}. The arch falls as x grows, so dy/dx itself is negative.`,
  ],

  refs: ['Calculus: implicit differentiation'],

  // Hand-solved: y = 4(0.8) = 3.2; 16(6)/(100 x 3.2) = 0.300.
  reference_instance: { vars: { a: 10, b: 4, x: 6 }, answers: ['0.300'] },

  status: 'verified',
  bank_version: null,
};
