// PSAD-EM-ANGLE-001 — l-shaped area: centroid and moment of inertia.
// Situation. Original scenario and wording (ROADMAP §3).
import { angleArea } from '../../../js/models/angleArea.js';
import { figAngleArea } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ANGLE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.centroids-inertia',
  archetype: 'L-shaped area: centroid and moment of inertia',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 120, max: 240, step: 10, unit: 'mm' },
    b: { min: 80, max: 180, step: 10, unit: 'mm' },
    t: { min: 15, max: 30, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the upright leg is 1.2 to 2 times the level one', test: (v) => v.a >= 1.2 * v.b && v.a <= 2 * v.b },
    { rule: 'the thickness is at most a fifth of the width', test: (v) => v.t <= 0.2 * v.b },
  ],

  stem: 'A steel plate is cut to the shape of an L. Its upright leg is {a} mm high, its level leg reaches {b} mm from the outer edge of the upright leg, and both legs are {t} mm wide. The corners are square.',

  figure: figAngleArea,
  model: angleArea,
  live: null,

  items: [
    {
      ask: 'Determine the distance of the centroid from the outer edge of the upright leg.',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveOtherDistance', value: (v, r) => r.y },
        { name: 'usedInnerEdge', value: (v, r) => r.x - v.t },
        { name: 'countedCornerTwice', value: (v, r) => (v.a * v.t * v.t + v.b * v.t * v.b) / 2 / ((v.a + v.b) * v.t) },
        { name: 'averagedLegs', value: (v, r) => (v.t + (v.b + v.t)) / 4 },
        { name: 'gaveHalfWidth', value: (v, r) => v.b / 2 },
      ],
    },
    {
      ask: 'Determine the distance of the centroid from the bottom edge.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveOtherDistance', value: (v, r) => r.x },
        { name: 'gaveTopDistance', value: (v, r) => v.a - r.y },
        { name: 'countedCornerTwice', value: (v, r) => (v.a * v.t * v.a + v.b * v.t * v.t) / 2 / ((v.a + v.b) * v.t) },
        { name: 'averagedLegs', value: (v, r) => (v.a + v.t) / 4 },
        { name: 'gaveHalfHeight', value: (v, r) => v.a / 2 },
      ],
    },
    {
      ask: 'Determine the moment of inertia of the area about the level axis through its centroid.',
      pick: 'Ix', unit: '× 10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutTransfer', value: (v, r) => (v.t * v.a ** 3 + (v.b - v.t) * v.t ** 3) / 12e6 },
        { name: 'leftOutLevelLeg', value: (v, r) => ((v.t * v.a ** 3) / 12 + r.A1 * (v.a / 2 - r.y) ** 2) / 1e6 },
        { name: 'usedBottomEdge', value: (v, r) => r.Ix + (r.A * r.y ** 2) / 1e6 },
        { name: 'leftOutUprightTransfer', value: (v, r) => r.Ix - (r.A1 * (v.a / 2 - r.y) ** 2) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Split the L into the upright leg, ${v.a}(${v.t}) = ${r.A1} mm², and the rest of the level leg, ${v.b - v.t}(${v.t}) = ${r.A2} mm². Total ${r.A} mm².`,
    `From the outer edge the parts have their centers at ${v.t / 2} mm and ${(v.b + v.t) / 2} mm: x̄ = [${r.A1}(${v.t / 2}) + ${r.A2}(${(v.b + v.t) / 2})]/${r.A} = ${say(r.x)} mm.`,
    `From the bottom they are at ${v.a / 2} mm and ${v.t / 2} mm: ȳ = [${r.A1}(${v.a / 2}) + ${r.A2}(${v.t / 2})]/${r.A} = ${say(r.y)} mm.`,
    `Upright leg: ${v.t}(${v.a})³/12 + ${r.A1}(${v.a / 2} − ${g(r.y)})² = ${g(((v.t * v.a ** 3) / 12 + r.A1 * (v.a / 2 - r.y) ** 2) / 1e6)} × 10⁶ mm⁴.`,
    `Level leg: ${v.b - v.t}(${v.t})³/12 + ${r.A2}(${g(r.y)} − ${v.t / 2})² = ${g((((v.b - v.t) * v.t ** 3) / 12 + r.A2 * (r.y - v.t / 2) ** 2) / 1e6)} × 10⁶ mm⁴.`,
    `I = ${say(r.Ix)} × 10⁶ mm⁴.`,
  ],

  refs: ['Statics: centroid of composite areas', 'Parallel-axis theorem'],

  // Hand-solved: 126 000/4600 = 27.4; 241 000/4600 = 52.4; 5.625 + 1.533 + 0.053 + 2.875 = 10.09.
  reference_instance: { vars: { a: 150, b: 100, t: 20 }, answers: ['27.4', '52.4', '10.1'] },

  status: 'verified',
  bank_version: null,
};
