// MSTE-DE-ORTHO-001 — curve that crosses a family of parabolas at right angles.
// Single item. Original scenario and wording (ROADMAP §3).
import { contourAcross } from '../../../js/models/contourAcross.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-ORTHO-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Curve that crosses a family of parabolas at right angles',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 20, max: 120, step: 5, unit: 'm' },
    b: { min: 20, max: 120, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the point is not close to an axis', test: (v) => v.a >= 0.5 * v.b && v.a <= 3 * v.b },
  ],

  stem: 'On a site plan with axes in metres, rain water runs down a smooth slope along the curves y = kx², one curve for each value of k. A contour line crosses all these curves at right angles. One contour passes through the point with x = {a} m and y = {b} m.',

  figure: null,
  model: contourAcross,
  live: null,

  items: [
    {
      ask: 'At what distance from the origin does this contour meet the y-axis?',
      pick: 'Y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedCircle', value: (v, r) => Math.hypot(v.a, v.b) },
        { name: 'gaveXAxis', value: (v, r) => r.X },
        { name: 'usedTwiceX', value: (v, r) => Math.sqrt(v.b * v.b + 2 * v.a * v.a) },
        { name: 'usedTangentLine', value: (v, r) => v.b + (v.a * v.a) / (2 * v.b) },
        { name: 'usedMinus', value: (v, r) => Math.sqrt(Math.abs(v.b * v.b - (v.a * v.a) / 2)) },
        { name: 'quarter', value: (v, r) => Math.sqrt(v.b * v.b + (v.a * v.a) / 4) },
        { name: 'usedPointHeight', value: (v, r) => v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
  ],

  solution: (v, r) => [
    `On the parabolas dy/dx = 2kx. With k = y/x² this is 2y/x.`,
    `At a right angle the slope is −x/(2y). So 2y dy = −x dx, which gives y² + x²/2 = constant.`,
    `At the point: ${v.b}² + ${v.a}²/2 = ${g(r.K)}. On the y-axis x = 0, so y = √${g(r.K)} = ${say(r.Y)} m.`,
  ],

  refs: ['Differential equations: orthogonal trajectories'],

  // Hand-solved: √(49 + 32) = 9.
  reference_instance: { vars: { a: 8, b: 7 }, answers: ['9.00'] },

  status: 'verified',
  bank_version: null,
};
