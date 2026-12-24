// MSTE-CALC-LOTMARGIN-001 — building with open strips on all sides: smallest lot.
// Single item. Original scenario and wording (ROADMAP §3).
import { lotMargin } from '../../../js/models/lotMargin.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-LOTMARGIN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Building with open strips on all sides: smallest lot',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 80, max: 600, step: 10, unit: 'm²' },
    a: { min: 1.5, max: 3, step: 0.5, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'front and side strips differ', test: (v) => v.b >= 1.4 * v.a },
    { rule: 'the building is not too narrow', test: (v) => { let r; try { r = lotMargin(v); } catch { return false; } return r.w >= 6; } },
  ],

  stem: 'A clinic with a rectangular floor of {A} m² needs an open strip {a} m wide along each side and {b} m wide at the front and at the rear. The lot is also a rectangle. The width and depth of the building may be chosen freely.',

  figure: null,
  model: lotMargin,
  live: null,

  items: [
    {
      ask: 'What is the area of the smallest lot that works?',
      pick: 'S', unit: 'm²', sig: 3,
      distractors: [
        { name: 'squareBuilding', value: (v, r) => (Math.sqrt(v.A) + 2 * v.a) * (Math.sqrt(v.A) + 2 * v.b) },
        { name: 'stripsOnce', value: (v, r) => (r.w + v.a) * (r.dep + v.b) },
        { name: 'leftOutCorners', value: (v, r) => r.S - 4 * v.a * v.b },
        { name: 'swapped', value: (v, r) => (r.dep + 2 * v.a) * (r.w + 2 * v.b) },
        { name: 'buildingOnly', value: (v, r) => v.A },
        { name: 'meanStrips', value: (v, r) => (Math.sqrt(v.A) + v.a + v.b) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.02 * r.S,
    },
  ],

  solution: (v, r) => [
    `With a building width w, the lot is (w + ${g(2 * v.a)})(${v.A}/w + ${g(2 * v.b)}) = ${g(v.A + 4 * v.a * v.b)} + ${g(2 * v.b)}w + ${g(2 * v.a * v.A)}/w.`,
    `Its derivative is zero when w² = ${g(2 * v.a * v.A)}/${g(2 * v.b)}: w = ${g(r.w)} m, and the depth is ${g(r.dep)} m.`,
    `Lot: ${g(r.W)}(${g(r.D)}) = ${say(r.S)} m². The wide strips lie along the short sides of the building.`,
  ],

  refs: ['Calculus: largest and smallest values'],

  // Hand-solved: 12 x 48.
  reference_instance: { vars: { A: 400, a: 1.5, b: 6 }, answers: ['676'] },

  status: 'verified',
  bank_version: null,
};
