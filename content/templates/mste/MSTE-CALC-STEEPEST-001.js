// MSTE-CALC-STEEPEST-001 — hill given by a formula: slope in the steepest direction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { steepestSlope } from '../../../js/models/steepestSlope.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-STEEPEST-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Hill given by a formula: slope in the steepest direction',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 0.001, max: 0.004, step: 0.0005, unit: '/m' },
    b: { min: 0.001, max: 0.003, step: 0.0005, unit: '/m' },
    c: { min: 0.001, max: 0.004, step: 0.0005, unit: '/m' },
    x: { min: 20, max: 60, step: 5, unit: 'm' },
    y: { min: 20, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the hill is not too steep there', test: (v) => { let r; try { r = steepestSlope(v); } catch { return false; } return r.G >= 0.12 && r.G <= 0.7; } },
    { rule: 'the surface is a real hilltop', test: (v) => v.b * v.b < 4 * v.a * v.c },
  ],

  stem: 'Near its top, the ground of a hill has the elevation z = 85 − {a}x² − {b}xy − {c}y², with x, y and z in meters.',

  figure: null,
  model: steepestSlope,
  live: null,

  items: [
    {
      ask: 'Determine the angle of the ground with the horizontal in the steepest direction at x = {x} m, y = {y} m.',
      pick: 'deg', unit: '°', sig: 3,
      distractors: [
        { name: 'gavePercentAsDegrees', value: (v, r) => 100 * r.G },
        { name: 'usedXOnly', value: (v, r) => (Math.atan(Math.abs(r.zx)) * 180) / Math.PI },
        { name: 'usedYOnly', value: (v, r) => (Math.atan(Math.abs(r.zy)) * 180) / Math.PI },
        { name: 'addedSlopes', value: (v, r) => (Math.atan(Math.abs(r.zx) + Math.abs(r.zy)) * 180) / Math.PI },
        { name: 'leftOutMixedTerm', value: (v, r) => (Math.atan(2 * Math.hypot(v.a * v.x, v.c * v.y)) * 180) / Math.PI },
        { name: 'tookMeanSlope', value: (v, r) => (Math.atan((Math.abs(r.zx) + Math.abs(r.zy)) / 2) * 180) / Math.PI },
        { name: 'leftOutTwos', value: (v, r) => (Math.atan(Math.hypot(v.a * v.x + v.b * v.y, v.b * v.x + v.c * v.y)) * 180) / Math.PI },
      ],
      valid: (x) => x < 85,
    },
  ],

  solution: (v, r) => [
    `Slopes along the axes: ∂z/∂x = −2(${v.a})(${v.x}) − ${v.b}(${v.y}) = ${g(r.zx).replace('-', '−')}, and ∂z/∂y = −${v.b}(${v.x}) − 2(${v.c})(${v.y}) = ${g(r.zy).replace('-', '−')}.`,
    `The steepest slope is the size of the gradient: √(${g(Math.abs(r.zx))}² + ${g(Math.abs(r.zy))}²) = ${g(r.G)}.`,
    `Angle: arctan ${g(r.G)} = ${say(r.deg)}°.`,
  ],

  refs: ['Calculus: gradient of a function of two variables'],

  // Hand-solved: zx = −0.2 − 0.03 = −0.23; zy = −0.05 − 0.18 = −0.23; 0.32527; 18.0°.
  reference_instance: { vars: { a: 0.002, b: 0.001, c: 0.003, x: 50, y: 30 }, answers: ['18.0'] },

  status: 'verified',
  bank_version: null,
};
