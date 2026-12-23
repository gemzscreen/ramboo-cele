// PSAD-EM-PLATE-001 — plate with a round hole: centroid, moment of inertia about the bottom edge and about the centroid.
// Situation. Original scenario and wording (ROADMAP §3).
import { plateWithHole } from '../../../js/models/plateWithHole.js';
import { figPlateHole } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-PLATE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.centroids-inertia',
  archetype: 'Plate with a round hole: centroid, moment of inertia about the bottom edge and about the centroid',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 150, max: 300, step: 10, unit: 'mm' },
    h: { min: 240, max: 420, step: 20, unit: 'mm' },
    d: { min: 60, max: 160, step: 10, unit: 'mm' },
    y: { min: 130, max: 330, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'at least 30 mm of plate around the hole', test: (v) => v.b >= v.d + 60 && v.y + v.d / 2 <= v.h - 30 },
    { rule: 'the hole is well above middepth', test: (v) => v.y >= v.h / 2 + 30 },
    { rule: 'the centroid moves down by 4% or more', test: (v) => { const x = v.y + v.d / 2 < v.h && v.d < v.b ? plateWithHole(v).ybar : v.h; return x <= 0.48 * v.h; } },
  ],

  stem: 'A steel plate is {b} mm wide and {h} mm high. It has one round hole {d} mm in diameter, with its center on the vertical center line and {y} mm above the bottom edge.',

  figure: figPlateHole,
  model: plateWithHole,
  live: null,

  items: [
    {
      ask: 'Determine the height of the centroid above the bottom edge.',
      pick: 'ybar', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutHole', value: (v, r) => v.h / 2 },
        { name: 'addedHole', value: (v, r) => ((v.b * v.h ** 2) / 2 + r.hole * v.y) / (v.b * v.h + r.hole) },
        { name: 'measuredFromTop', value: (v, r) => v.h - r.ybar },
        { name: 'usedGrossArea', value: (v, r) => (r.ybar * r.A) / (v.b * v.h) },
        { name: 'usedNetAreaOnly', value: (v, r) => (v.b * v.h ** 2) / 2 / r.A },
      ],
    },
    {
      ask: 'Determine the moment of inertia of the plate about its bottom edge.',
      pick: 'Ibase', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutHole', value: (v, r) => (v.b * v.h ** 3) / 3e6 },
        { name: 'leftOutTransferOfHole', value: (v, r) => (v.b * v.h ** 3) / 3e6 - r.Ihole / 1e6 },
        { name: 'usedCentroidalRectangleWithoutHole', value: (v, r) => (v.b * v.h ** 3) / 12e6 },
        { name: 'addedHole', value: (v, r) => (2 * v.b * v.h ** 3) / 3e6 - r.Ibase },
        { name: 'usedDiameterAsRadius', value: (v, r) => (v.b * v.h ** 3) / 3e6 - (4 * r.hole * v.y ** 2 + 16 * r.Ihole) / 1e6 },
      ],
    },
    {
      ask: 'Determine the moment of inertia of the plate about the level axis through its centroid.',
      pick: 'Ic', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutHole', value: (v, r) => (v.b * v.h ** 3) / 12e6 },
        { name: 'leftOutTransfer', value: (v, r) => r.Ibase },
        { name: 'addedTransfer', value: (v, r) => r.Ibase + (r.A * r.ybar ** 2) / 1e6 },
        { name: 'usedGrossAreaInTransfer', value: (v, r) => r.Ibase - (v.b * v.h * r.ybar ** 2) / 1e6 },
        { name: 'leftOutTransferOfHole', value: (v, r) => (v.b * v.h ** 3) / 12e6 - r.Ihole / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Areas: rectangle ${v.b}(${v.h}) = ${v.b * v.h} mm², hole π(${v.d})²/4 = ${g(r.hole)} mm², net ${g(r.A)} mm².`,
    `Centroid: [${v.b * v.h}(${v.h / 2}) − ${g(r.hole)}(${v.y})]/${g(r.A)} = ${say(r.ybar)} mm above the bottom edge.`,
    `About the bottom edge: ${v.b}(${v.h})³/3 − [π(${v.d})⁴/64 + ${g(r.hole)}(${v.y})²] = ${g((v.b * v.h ** 3) / 3e6)} × 10⁶ − ${g(r.Ihole / 1e6)} × 10⁶ − ${g((r.hole * v.y ** 2) / 1e6)} × 10⁶ = ${say(r.Ibase)} × 10⁶ mm⁴.`,
    `About the centroid: ${g(r.Ibase)} × 10⁶ − ${g(r.A)}(${g(r.ybar)})² = ${say(r.Ic)} × 10⁶ mm⁴.`,
  ],

  refs: ['Centroid of a composite area', 'Parallel-axis theorem'],

  // Hand-solved: hole 11,310 mm², net 48,690; (9.0e6 - 2.2619e6)/48,690 = 138.39; 1800 - 10.18 - 452.39 = 1337.4; 1337.4 - 48,690(138.386)²/10⁶ = 405.0.
  reference_instance: { vars: { b: 200, h: 300, d: 120, y: 200 }, answers: ['138', '1340', '405'] },

  status: 'verified',
  bank_version: null,
};
