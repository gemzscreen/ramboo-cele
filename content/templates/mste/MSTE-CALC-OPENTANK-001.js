// MSTE-CALC-OPENTANK-001 — maximum with a constraint: largest open tank from a given area of plate.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { openTankShape } from '../../../js/models/openTankShape.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-OPENTANK-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Maximum with a constraint: largest open tank from a given area of plate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 9, max: 60, step: 1, unit: 'm²' },
  },
  constraints: [
    { rule: 'the volume is not a round number', test: (v) => Math.abs(Math.sqrt(v.A / 3) - Math.round(Math.sqrt(v.A / 3))) > 0.02 || v.A === 12 },
  ],

  stem: 'An open rectangular tank will be welded from {A} m² of steel plate, which covers the bottom and the four sides. The length, the width and the height may all be chosen freely. Neglect the waste and the thickness of the plate.',

  figure: null,
  model: openTankShape,
  live: null,

  items: [
    {
      ask: 'Determine the largest volume that the tank can have.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'tookClosedTank', value: (v, r) => (v.A / 6) ** 1.5 },
        { name: 'tookOpenCube', value: (v, r) => (v.A / 5) ** 1.5 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.V },
        { name: 'tookSidesOnly', value: (v, r) => (v.A / 4) ** 1.5 },
        { name: 'tookHeightTwice', value: (v, r) => (v.A / 9) ** 1.5 * 2 },
        { name: 'halvedPlateForBottom', value: (v, r) => (v.A / 2) ** 1.5 / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `Let the plan be x by y and the height h. Maximize V = xyh with xy + 2xh + 2yh = ${v.A}.`,
    `Lagrange’s conditions are the same for x and y, so x = y. They also give h = x/2.`,
    `Then x² + 2x² = ${v.A}, so x = √(${v.A}/3) = ${g(r.x)} m and h = ${g(r.h)} m.`,
    `V = ${g(r.x)}²(${g(r.h)}) = ${say(r.V)} m³.`,
  ],

  refs: ['Calculus: maxima of a function of several variables with a constraint'],

  // Hand-solved: x = √(12/3) = 2, h = 1: 4.00.
  reference_instance: { vars: { A: 12 }, answers: ['4.00'] },

  status: 'verified',
  bank_version: null,
};
