// MSTE-CALC-SLICES-001 — tent on a round floor: volume from the area of its cuts.
// Single item. Original scenario and wording (ROADMAP §3).
import { slicedTent } from '../../../js/models/slicedTent.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-SLICES-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Tent on a round floor: volume from the area of its cuts',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 2, max: 6, step: 0.1, unit: 'm' },
    k: { min: 0.5, max: 1.2, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a tent no more than 8 m high', test: (v) => 2 * v.k * v.r <= 8 },
  ],

  stem: 'The floor of an exhibition tent is a circle with a radius of {r} m. Every vertical cut at a right angle to one fixed diameter of the floor is a triangle with two equal sides. Its height is {k} times its base on the floor.',

  figure: null,
  model: slicedTent,
  live: null,

  items: [
    {
      ask: 'What is the volume of air in the tent?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'halfLeftOut', value: (v, r) => 2 * r.V },
        { name: 'radiusAsBase', value: (v, r) => r.V / 4 },
        { name: 'cone', value: (v, r) => (2 * Math.PI * v.k * v.r ** 3) / 3 },
        { name: 'halfOfTheFloor', value: (v, r) => r.V / 2 },
        { name: 'prism', value: (v, r) => 4 * v.k * v.r ** 3 },
        { name: 'averageOfCylinder', value: (v, r) => Math.PI * v.k * v.r ** 3 },
        { name: 'sphere', value: (v, r) => (4 * Math.PI * v.k * v.r ** 3) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `At a distance x from the center, the base of the cut is 2√(${v.r}² − x²). The area of the cut is ½(base)(${v.k} × base) = ${g(v.k / 2)}(4)(${v.r}² − x²) = ${g(2 * v.k)}(${g(v.r * v.r)} − x²).`,
    `Add the cuts from x = −${v.r} to ${v.r}: V = ${g(2 * v.k)}(4/3)(${v.r})³ = ${say(r.V)} m³. The tallest cut, at the center, is ${g(2 * v.r * v.k)} m high.`,
  ],

  refs: ['Calculus: volume from the area of cross-sections'],

  // Hand-solved: 8(0.8)(27)/3 = 57.6.
  reference_instance: { vars: { r: 3, k: 0.8 }, answers: ['57.6'] },

  status: 'verified',
  bank_version: null,
};
