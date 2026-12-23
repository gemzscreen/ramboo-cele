// MSTE-CALC-DOUBLE-001 — total load from a pressure that changes in two directions.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { slabPressure } from '../../../js/models/slabPressure.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-DOUBLE-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Total load from a pressure that changes in two directions',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 2, max: 6, step: 0.5, unit: 'kPa' },
    b: { min: 0.2, max: 0.8, step: 0.1, unit: '' },
    c: { min: 0.2, max: 0.8, step: 0.1, unit: '' },
    Lx: { min: 4, max: 8, step: 1, unit: 'm' },
    Ly: { min: 3, max: 7, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the two sides and the two growths differ', test: (v) => v.Lx !== v.Ly && Math.abs(v.b - v.c) > 0.05 },
  ],

  stem: 'Stored sand presses on a rectangular floor panel. With the origin at one corner and x and y in meters along the sides, the pressure is p = {a} + {b}x + {c}y, in kPa. The panel measures {Lx} m along x and {Ly} m along y.',

  figure: null,
  model: slabPressure,
  live: null,

  items: [
    {
      ask: 'Determine the total load on the panel.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCornerPressure', value: (v, r) => v.a * r.area },
        { name: 'usedFarCorner', value: (v, r) => r.corner * r.area },
        { name: 'leftOutY', value: (v, r) => (v.a + (v.b * v.Lx) / 2) * r.area },
        { name: 'leftOutX', value: (v, r) => (v.a + (v.c * v.Ly) / 2) * r.area },
        { name: 'swappedSides', value: (v, r) => (v.a + (v.b * v.Ly) / 2 + (v.c * v.Lx) / 2) * r.area },
      ],
    },
  ],

  solution: (v, r) => [
    `W = ∫∫ (${v.a} + ${v.b}x + ${v.c}y) dy dx, with x from 0 to ${v.Lx} and y from 0 to ${v.Ly}.`,
    `Inner integral: ${v.a}(${v.Ly}) + ${v.b}(${v.Ly})x + ${v.c}(${v.Ly})²/2 = ${g(v.a * v.Ly + (v.c * v.Ly ** 2) / 2)} + ${g(v.b * v.Ly)}x.`,
    `W = ${g(v.a * v.Ly + (v.c * v.Ly ** 2) / 2)}(${v.Lx}) + ${g(v.b * v.Ly)}(${v.Lx})²/2 = ${say(r.W)} kN. This is the pressure at the center, ${g(r.mid)} kPa, times the area.`,
  ],

  refs: ['Double integral over a rectangle'],

  // Hand-solved: 3(24) + 0.5(36)(4)/2 + 0.2(6)(16)/2 = 72 + 36 + 9.6 = 117.6.
  reference_instance: { vars: { a: 3, b: 0.5, c: 0.2, Lx: 6, Ly: 4 }, answers: ['118'] },

  status: 'verified',
  bank_version: null,
};
