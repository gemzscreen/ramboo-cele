// HGE-HYDRO-PARABOLA-001 — dam with a parabolic water face: weight of the water on it, resultant, moment about the foot.
// Situation. Original scenario and wording (ROADMAP §3).
import { parabolaFace } from '../../../js/models/parabolaFace.js';
import { figParabolaFace } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-PARABOLA-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Dam with a parabolic water face: weight of the water on it, resultant, moment about the foot',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 3, max: 12, step: 0.5, unit: 'm' },
    b: { min: 1.5, max: 9, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a face that is steep on the whole', test: (v) => v.b >= 0.4 * v.h && v.b <= 0.9 * v.h },
  ],

  stem: 'The water face of a concrete dam is a parabola. Its tangent at the foot O is horizontal. The water is {h} m deep at O, and the face meets the water surface at a horizontal distance of {b} m from O. Water stands above the whole curve. The area between the curve, the water surface and the vertical line through O is 2/3 of the rectangle around it, and its centroid is 3/8 of {b} m from the vertical line. Take a length of 1 m of dam and a unit weight of water of 9.81 kN/m³.',

  figure: figParabolaFace,
  model: parabolaFace,
  live: null,

  items: [
    {
      ask: 'Determine the vertical force of the water on the face.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'rectangle', value: (v, r) => 9.81 * v.h * v.b },
        { name: 'underTheCurve', value: (v, r) => r.W / 2 },
        { name: 'triangle', value: (v, r) => (9.81 * v.h * v.b) / 2 },
        { name: 'levelPush', value: (v, r) => r.X },
        { name: 'quarterEllipse', value: (v, r) => (9.81 * Math.PI * v.h * v.b) / 4 },
        { name: 'threeQuarters', value: (v, r) => 0.75 * 9.81 * v.h * v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'Determine the resultant force of the water on the face.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sum', value: (v, r) => r.X + r.W },
        { name: 'levelOnly', value: (v, r) => r.X },
        { name: 'rectangleAbove', value: (v, r) => Math.hypot(r.X, 9.81 * v.h * v.b) },
        { name: 'underTheCurve', value: (v, r) => Math.hypot(r.X, r.W / 2) },
        { name: 'noHalf', value: (v, r) => Math.hypot(2 * r.X, r.W) },
        { name: 'chord', value: (v, r) => (9.81 * v.h * Math.hypot(v.h, v.b)) / 2 },
        { name: 'difference', value: (v, r) => Math.sqrt(Math.abs(r.X ** 2 - r.W ** 2)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the moment of the water force about O.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'levelOnly', value: (v, r) => (r.X * v.h) / 3 },
        { name: 'weightOnly', value: (v, r) => (3 * r.W * v.b) / 8 },
        { name: 'difference', value: (v, r) => Math.abs((r.X * v.h) / 3 - (3 * r.W * v.b) / 8) },
        { name: 'fiveEighths', value: (v, r) => (r.X * v.h) / 3 + (5 * r.W * v.b) / 8 },
        { name: 'halfDepth', value: (v, r) => (r.X * v.h) / 2 + (3 * r.W * v.b) / 8 },
        { name: 'halfWidth', value: (v, r) => (r.X * v.h) / 3 + (r.W * v.b) / 2 },
        { name: 'fromTheTop', value: (v, r) => (2 * r.X * v.h) / 3 + (3 * r.W * v.b) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.025 * r.M,
    },
  ],

  solution: (v, r) => [
    `The vertical force is the weight of the water above the face: 9.81(2/3)(${v.b})(${v.h}) = ${say(r.W)} kN per meter. It acts downward.`,
    `The level force is that on an upright plane of the same height: 9.81(${v.h})²/2 = ${g(r.X)} kN. Resultant: √(${g(r.X)}² + ${g(r.W)}²) = ${say(r.F)} kN.`,
    `The level force acts ${g(v.h / 3)} m above O, the weight ${g((3 * v.b) / 8)} m beside O. Both turn the same way: ${g(r.X)}(${g(v.h / 3)}) + ${g(r.W)}(${g((3 * v.b) / 8)}) = ${say(r.M)} kN·m. The weight of the water on a sloping face presses the dam onto its base, which helps against sliding.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 6 m, 3 m: 117.72; 212.22; 485.60.
  reference_instance: { vars: { h: 6, b: 3 }, answers: ['118', '212', '486'] },

  status: 'verified',
  bank_version: null,
};
