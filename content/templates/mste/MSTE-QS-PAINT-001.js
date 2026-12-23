// MSTE-QS-PAINT-001 — cans of paint for the walls of a room.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { paintCans } from '../../../js/models/paintCans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PAINT-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Cans of paint for the walls of a room',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 4, max: 14, step: 0.5, unit: 'm' },
    b: { min: 3, max: 10, step: 0.5, unit: 'm' },
    h: { min: 2.6, max: 3.6, step: 0.1, unit: 'm' },
    o: { min: 4, max: 18, step: 1, unit: 'm²' },
    n: { min: 2, max: 3, step: 1, unit: 'coats' },
    c: { min: 7, max: 12, step: 0.5, unit: 'm²' },
    k: { min: 4, max: 5, step: 1, unit: 'L' },
  },
  constraints: [
    { rule: '3 to 20 cans, and the last one is neither almost empty nor almost full', test: (v) => { let r; try { r = paintCans(v); } catch { return false; } return r.N >= 3 && r.N <= 20 && (r.V / v.k) % 1 >= 0.12 && (r.V / v.k) % 1 <= 0.88; } },
    { rule: 'a classroom of 30 m² or more, longer than wide', test: (v) => v.a >= v.b && v.a * v.b >= 30 },
    { rule: 'the openings are 5 to 20% of the walls', test: (v) => v.o >= 0.1 * (v.a + v.b) * v.h && v.o <= 0.4 * (v.a + v.b) * v.h },
  ],

  stem: 'The four walls of a classroom {a} m by {b} m and {h} m high are to be painted on the inside with {n} coats. Doors and windows take up {o} m² and are not painted. One liter of paint covers {c} m² in one coat. The paint is sold in cans of {k} L.',

  figure: null,
  model: paintCans,
  live: null,

  items: [
    {
      ask: 'How many cans must be bought?',
      pick: 'N', unit: 'cans', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutOpenings', value: (v, r) => Math.ceil((2 * (v.a + v.b) * v.h * v.n) / v.c / v.k) },
        { name: 'tookOneCoat', value: (v, r) => Math.ceil(r.V / v.n / v.k) },
        { name: 'paintedCeilingToo', value: (v, r) => Math.ceil(((r.A + v.a * v.b) * v.n) / v.c / v.k) },
        { name: 'roundedDown', value: (v, r) => r.N - 1 },
        { name: 'paintedTwoWalls', value: (v, r) => Math.ceil((((v.a + v.b) * v.h - v.o) * v.n) / v.c / v.k) },
        { name: 'addedOpenings', value: (v, r) => Math.ceil(((r.A + 2 * v.o) * v.n) / v.c / v.k) },
        { name: 'addedSpareCan', value: (v, r) => r.N + 1 },
      ],
      valid: (x) => x >= 1,
    },
  ],

  solution: (v, r) => [
    `Walls: 2(${v.a} + ${v.b})(${v.h}) = ${g(r.A + v.o)} m². Less openings: ${g(r.A + v.o)} − ${v.o} = ${g(r.A)} m².`,
    `Paint: ${g(r.A)}(${v.n})/${v.c} = ${g(r.V)} L.`,
    `Cans: ${g(r.V)}/${v.k} = ${g(r.V / v.k)}, so ${r.N} cans.`,
  ],

  refs: ['Quantity surveying: painting'],

  // Hand-solved: 2(13)(3) − 6 = 72; 72(2)/8.5 = 16.9 L; 16.9/4 = 4.2, so 5 cans.
  reference_instance: { vars: { a: 8, b: 5, h: 3, o: 6, n: 2, c: 8.5, k: 4 }, answers: ['5'] },

  status: 'verified',
  bank_version: null,
};
