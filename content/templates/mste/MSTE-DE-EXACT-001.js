// MSTE-DE-EXACT-001 — exact differential equation: value of the curve at a point.
// Single item. Original scenario and wording (ROADMAP §3).
import { exactCurve } from '../../../js/models/exactCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-EXACT-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Exact differential equation: value of the curve at a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 2, max: 9, step: 1, unit: '' },
    c: { min: 2, max: 8, step: 2, unit: '' },
    y0: { min: 3, max: 8, step: 1, unit: '' },
    x1: { min: 2, max: 4, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the value is well above zero', test: (v) => { let r; try { r = exactCurve(v); } catch { return false; } return r.y >= 0.8; } },
  ],

  stem: 'A curve satisfies (2xy + {a})dx + (x² + {c}y)dy = 0 and passes through the point (0, {y0}). It stays above the x axis.',

  figure: null,
  model: exactCurve,
  live: null,

  items: [
    {
      ask: 'Find y at x = {x1}.',
      pick: 'y', unit: '', sig: 3,
      distractors: [
        { name: 'startValue', value: (v, r) => v.y0 },
        { name: 'signTurned', value: (v, r) => (-v.x1 * v.x1 + Math.sqrt(v.x1 ** 4 + 4 * (v.c / 2) * (r.C + v.a * v.x1))) / (2 * (v.c / 2)) },
        { name: 'leftOutA', value: (v, r) => (-v.x1 * v.x1 + Math.sqrt(v.x1 ** 4 + 4 * (v.c / 2) * r.C)) / (2 * (v.c / 2)) },
        { name: 'usedTwoB', value: (v, r) => (-v.x1 * v.x1 + Math.sqrt(v.x1 ** 4 + 8 * (v.c / 2) * (2 * r.C - v.a * v.x1))) / (4 * (v.c / 2)) },
        { name: 'otherRoot', value: (v, r) => (v.x1 * v.x1 + Math.sqrt(v.x1 ** 4 + 4 * (v.c / 2) * (r.C - v.a * v.x1))) / (2 * (v.c / 2)) },
        { name: 'doubledMiddle', value: (v, r) => (-v.x1 * v.x1 + Math.sqrt(v.x1 ** 4 + (v.c / 2) * (r.C - v.a * v.x1))) / (v.c / 2) },
        { name: 'halvedMiddle', value: (v, r) => (-v.x1 * v.x1 / 2 + Math.sqrt(v.x1 ** 4 / 4 + 4 * (v.c / 2) * (r.C - v.a * v.x1))) / (2 * (v.c / 2)) },
        { name: 'forgotSquare', value: (v, r) => (-v.x1 + Math.sqrt(v.x1 ** 2 + 4 * (v.c / 2) * (r.C - v.a * v.x1))) / (2 * (v.c / 2)) },
        { name: 'leftOutMiddle', value: (v, r) => Math.sqrt((r.C - v.a * v.x1) / (v.c / 2)) },
        { name: 'oneStep', value: (v, r) => Math.abs(v.y0 - (v.a * v.x1) / (2 * (v.c / 2) * v.y0)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.02 * r.y,
    },
  ],

  solution: (v, r) => [
    `∂(2xy + ${v.a})/∂y = 2x and ∂(x² + ${v.c}y)/∂x = 2x are equal, so the equation is exact.`,
    `The function is x²y + ${v.a}x + ${v.c / 2}y² = C. At (0, ${v.y0}), C = ${v.c / 2}(${v.y0})² = ${r.C}.`,
    `At x = ${v.x1}: ${v.c / 2}y² + ${v.x1 === 1 ? '' : v.x1 * v.x1}y = ${r.C - v.a * v.x1}. The positive root is y = ${say(r.y)}.`,
  ],

  refs: ['Differential equations: exact equations'],

  // Hand-solved: -2 + sqrt 23.
  reference_instance: { vars: { a: 3, c: 2, y0: 5, x1: 2 }, answers: ['2.80'] },

  status: 'verified',
  bank_version: null,
};
