// MSTE-QS-GRIDPIT-001 — borrow pit measured on a grid of two squares: volume dug.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gridPit } from '../../../js/models/gridPit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-GRIDPIT-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Borrow pit measured on a grid of two squares: volume dug',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 10, max: 20, step: 1, unit: 'm' },
    a: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    b: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    c: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    d: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    e: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    f: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the shared corners are not like the others', test: (v) => { let r; try { r = gridPit(v); } catch { return false; } return Math.abs((v.b + v.e) / 2 - (v.a + v.c + v.d + v.f) / 4) >= 0.4; } },
  ],

  stem: 'A borrow pit is measured on a grid of two squares side by side, each {s} m on a side. The depths dug along the front edge, from left to right, are {a}, {b} and {c} m. Along the back edge, in the same order, they are {d}, {e} and {f} m. The middle depth of each edge is at a corner that both squares share. The sides of the pit are vertical.',

  figure: null,
  model: gridPit,
  live: null,

  items: [
    {
      ask: 'Determine the volume of soil dug from the pit by the grid method.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedPlainMean', value: (v, r) => (2 * v.s ** 2 * (v.a + v.b + v.c + v.d + v.e + v.f)) / 6 },
        { name: 'countedSharedOnce', value: (v, r) => (v.s ** 2 * (v.a + v.b + v.c + v.d + v.e + v.f)) / 4 },
        { name: 'usedFourCorners', value: (v, r) => (v.s ** 2 * (v.a + v.c + v.d + v.f)) / 2 },
        { name: 'usedOneSquareArea', value: (v, r) => r.V / 2 },
        { name: 'usedSharedOnly', value: (v, r) => v.s ** 2 * (v.b + v.e) },
        { name: 'doubledAll', value: (v, r) => (v.s ** 2 * (v.a + v.b + v.c + v.d + v.e + v.f)) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Each square: area times the mean of its four corner depths. The depths ${v.b} and ${v.e} m belong to both squares, so they count twice.`,
    `Weighted sum: ${v.a} + ${v.c} + ${v.d} + ${v.f} + 2(${v.b} + ${v.e}) = ${g(r.sum)} m.`,
    `V = ${v.s}²(${g(r.sum)})/4 = ${say(r.V)} m³, as it was in the ground.`,
  ],

  refs: ['Quantity surveying: earthwork from a grid of spot levels'],

  // Hand-solved: 100(4.6 + 2(4.4))/4 = 335.
  reference_instance: { vars: { s: 10, a: 1, b: 2, c: 1.3, d: 1.1, e: 2.4, f: 1.2 }, answers: ['335'] },

  status: 'verified',
  bank_version: null,
};
