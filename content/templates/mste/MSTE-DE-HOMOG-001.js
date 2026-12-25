// MSTE-DE-HOMOG-001 — first-order equation in the ratio y/x: value of the solution at a point.
// Single item. Original scenario and wording (ROADMAP §3).
import { homogCurve } from '../../../js/models/homogCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-HOMOG-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'First-order equation in the ratio y/x: value of the solution at a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 2, max: 9, step: 1, unit: '' },
    b: { min: 1, max: 6, step: 0.5, unit: '' },
    x: { min: 1.5, max: 4, step: 0.25, unit: '' },
  },
  constraints: [
  ],

  stem: 'A curve satisfies the equation dy/dx = y/x + {a}(x/y). It passes through the point (1, {b}) and stays above the x-axis.',

  figure: null,
  model: homogCurve,
  live: null,

  items: [
    {
      ask: 'What is y at x = {x}?',
      pick: 'y', unit: '', sig: 3,
      distractors: [
        { name: 'twoLeftOut', value: (v, r) => v.x * Math.sqrt(v.b * v.b + v.a * Math.log(v.x)) },
        { name: 'stoppedAtRatio', value: (v, r) => r.y / v.x },
        { name: 'constantOutside', value: (v, r) => v.x * (v.b + Math.sqrt(2 * v.a * Math.log(v.x))) },
        { name: 'commonLogarithm', value: (v, r) => v.x * Math.sqrt(v.b * v.b + 2 * v.a * Math.log10(v.x)) },
        { name: 'straightLine', value: (v, r) => v.b * v.x },
        { name: 'logLeftOut', value: (v, r) => v.x * Math.sqrt(v.b * v.b + 2 * v.a) },
        { name: 'doubledTwice', value: (v, r) => v.x * Math.sqrt(v.b * v.b + 4 * v.a * Math.log(v.x)) },
        { name: 'slopeAtStart', value: (v, r) => v.b + (v.x - 1) * (v.b + v.a / v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `Only the ratio y/x appears, so put y = ux. Then dy/dx = u + x(du/dx), and the equation becomes x(du/dx) = ${v.a}/u.`,
    `Separate: u du = ${v.a} dx/x, so u²/2 = ${v.a} ln x + C. At x = 1, u = ${v.b}, so u² = ${g(v.b * v.b)} + ${2 * v.a} ln x.`,
    `At x = ${v.x}: u = √(${g(v.b * v.b)} + ${2 * v.a}(${g(Math.log(v.x))})) = ${g(r.u)}, and y = ux = ${g(r.u)}(${v.x}) = ${say(r.y)}.`,
  ],

  refs: ['Differential equations: homogeneous first-order equations'],

  // Hand-solved: u^2 = 9 + 4(0.693147) = 11.772589; u = 3.431121; twice.
  reference_instance: { vars: { a: 2, b: 3, x: 2 }, answers: ['6.86'] },

  status: 'verified',
  bank_version: null,
};
