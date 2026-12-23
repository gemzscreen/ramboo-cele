// MSTE-CALC-HILL-001 — gradient: steepest slope of a hillside at a point.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { hillSlope } from '../../../js/models/hillSlope.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-HILL-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Gradient: steepest slope of a hillside at a point',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 400, max: 1000, step: 50, unit: 'm' },
    b: { min: 400, max: 1000, step: 50, unit: 'm' },
    x: { min: 20, max: 80, step: 5, unit: 'm' },
    y: { min: 20, max: 80, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the slope is 12 to 40%', test: (v) => { let r; try { r = hillSlope(v); } catch { return false; } return r.G >= 12 && r.G <= 40; } },
    { rule: 'the two slopes differ', test: (v) => { let r; try { r = hillSlope(v); } catch { return false; } return Math.abs(r.zx - r.zy) >= 0.03; } },
  ],

  stem: 'The ground near the top of a hill follows z = h − x²/{a} − y²/{b}, where h is the height of the top, x and y are measured from the top to the east and to the north, and all lengths are in meters. A drain will run straight down the slope from the point with x = {x} m and y = {y} m.',

  figure: null,
  model: hillSlope,
  live: null,

  items: [
    {
      ask: 'Determine the steepest slope of the ground at that point.',
      pick: 'G', unit: '%', sig: 3,
      distractors: [
        { name: 'addedSlopes', value: (v, r) => 100 * (-r.zx - r.zy) },
        { name: 'usedEastOnly', value: (v, r) => -100 * r.zx },
        { name: 'usedNorthOnly', value: (v, r) => -100 * r.zy },
        { name: 'leftOutTwo', value: (v, r) => r.G / 2 },
        { name: 'subtractedSlopes', value: (v, r) => 100 * Math.abs(r.zx - r.zy) },
        { name: 'tookMean', value: (v, r) => 50 * (-r.zx - r.zy) },
        { name: 'doubledIt', value: (v, r) => 2 * r.G },
      ],
    },
  ],

  solution: (v, r) => [
    `Slope to the east: ∂z/∂x = −2x/${v.a} = −2(${v.x})/${v.a} = ${g(r.zx)}.`,
    `Slope to the north: ∂z/∂y = −2y/${v.b} = −2(${v.y})/${v.b} = ${g(r.zy)}.`,
    `The steepest slope is the size of the gradient: √[(${g(r.zx)})² + (${g(r.zy)})²] = ${g(r.G / 100)}, or ${say(r.G)}%.`,
    `Water runs against the gradient, away from the top.`,
  ],

  refs: ['Multivariable calculus: gradient and directional derivative'],

  // Hand-solved: 2(60)/800 = 0.15; 2(50)/500 = 0.20; 25%.
  reference_instance: { vars: { a: 800, b: 500, x: 60, y: 50 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
