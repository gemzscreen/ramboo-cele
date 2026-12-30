// HGE-HYDRO-BULKHEAD-001 — trapezoidal end plate of a canal: water force, its depth, force on the bottom support.
// Situation. Original scenario and wording (ROADMAP §3).
import { trapezoidBulkhead } from '../../../js/models/trapezoidBulkhead.js';
import { figCanalBulkhead } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BULKHEAD-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Trapezoidal end plate of a canal: water force, its depth, force on the bottom support',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 8, step: 0.2, unit: 'm' },
    b: { min: 1, max: 3.5, step: 0.1, unit: 'm' },
    h: { min: 1.2, max: 3.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'side slopes of a real canal', test: (v) => (v.a - v.b) / 2 / v.h >= 0.5 && (v.a - v.b) / 2 / v.h <= 2 },
  ],

  stem: 'For repairs, a canal is closed with an upright steel plate that fits its trapezoidal section. The water stands on one side of the plate. The section is {a} m wide at the water surface, {b} m wide at the bottom and {h} m deep. The plate rests against a sill along its bottom edge and against a beam at the level of the water surface. The sloping edges of the plate only seal against the canal and give it no support.',

  figure: figCanalBulkhead,
  model: trapezoidBulkhead,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the plate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halfDepth', value: (v, r) => (9.81 * v.h * r.A) / 2 },
        { name: 'bottomPressure', value: (v, r) => 9.81 * v.h * r.A },
        { name: 'rectangleTop', value: (v, r) => (9.81 * v.a * v.h * v.h) / 2 },
        { name: 'rectangleBottom', value: (v, r) => (9.81 * v.b * v.h * v.h) / 2 },
        { name: 'turned', value: (v, r) => (9.81 * v.h * v.h * (2 * v.a + v.b)) / 6 },
        { name: 'halfForce', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'How far below the water surface does this force act?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'centerOfArea', value: (v, r) => r.c },
        { name: 'twoThirds', value: (v, r) => (2 * v.h) / 3 },
        { name: 'half', value: (v, r) => v.h / 2 },
        { name: 'fromBottom', value: (v, r) => v.h - r.z },
        { name: 'turned', value: (v, r) => (v.h * (3 * v.a + v.b)) / (2 * (2 * v.a + v.b)) },
        { name: 'threeQuarters', value: (v, r) => 0.75 * v.h },
      ],
      valid: (x, v, r) => x > 0 && x < v.h && Math.abs(x - r.z) >= 0.03 * r.z,
    },
    {
      ask: 'What force does the sill at the bottom take?',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'topBeam', value: (v, r) => r.F - r.B },
        { name: 'twoThirds', value: (v, r) => (2 * r.F) / 3 },
        { name: 'half', value: (v, r) => r.F / 2 },
        { name: 'centerOfArea', value: (v, r) => (r.F * r.c) / v.h },
        { name: 'all', value: (v, r) => r.F },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.F },
        { name: 'third', value: (v, r) => r.F / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
  ],

  solution: (v, r) => [
    `Split the trapezoid into a rectangle ${v.b} m wide and two triangles, together ${g(v.a - v.b)} m wide at the top. Rectangle: 9.81(${v.b})(${v.h})²/2 = ${g((9.81 * v.b * v.h ** 2) / 2)} kN. Triangles: 9.81(${v.h}/3)(½)(${g(v.a - v.b)})(${v.h}) = ${g((9.81 * (v.a - v.b) * v.h ** 2) / 6)} kN. F = ${say(r.F)} kN.`,
    `The force on the rectangle acts at 2h/3 = ${g((2 * v.h) / 3)} m, and that on the triangles, whose wide side is at the surface, acts at h/2 = ${g(v.h / 2)} m. z = [${g((9.81 * v.b * v.h ** 2) / 2)}(${g((2 * v.h) / 3)}) + ${g((9.81 * (v.a - v.b) * v.h ** 2) / 6)}(${g(v.h / 2)})]/${g(r.F)} = ${say(r.z)} m.`,
    `Let S be the force of the sill. Moments about the top beam: S(${v.h}) = ${g(r.F)}(${g(r.z)}), so S = ${say(r.B)} kN. The beam at the surface takes the rest, ${g(r.F - r.B)} kN.`,
  ],

  refs: ['Hydrostatics: force on a plane surface, center of pressure'],

  // Hand-solved: 6 m, 2 m, 2 m: 9.81(4)(10)/6 = 65.4; 2(12)/(20) = 1.2; 65.4(1.2)/2 = 39.24.
  reference_instance: { vars: { a: 6, b: 2, h: 2 }, answers: ['65.4', '1.20', '39.2'] },

  status: 'verified',
  bank_version: null,
};
