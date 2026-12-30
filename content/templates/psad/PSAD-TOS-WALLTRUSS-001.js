// PSAD-TOS-WALLTRUSS-001 — truss that sticks out from a wall: top chord, bottom chord and diagonal at the wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { wallTruss } from '../../../js/models/wallTruss.js';
import { figWallTruss } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-WALLTRUSS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Truss that sticks out from a wall: top chord, bottom chord and diagonal at the wall',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 10, max: 40, step: 2, unit: 'kN' },
    a: { min: 1.5, max: 3, step: 0.25, unit: 'm' },
    h: { min: 1.2, max: 2.7, step: 0.3, unit: 'm' },
  },
  constraints: [
    { rule: 'the diagonal is not at 45 degrees and not flat', test: (v) => Math.abs(v.a - v.h) >= 0.2 && v.a / v.h <= 2 },
  ],

  stem: 'A truss sticks out from a wall in three equal panels of {a} m and is {h} m high. Each diagonal runs from a top joint down to the next bottom joint farther from the wall. A load of {P} kN hangs at each of the three bottom joints outside the wall. All joints are pins. Consider the panel at the wall.',

  figure: figWallTruss,
  model: wallTruss,
  live: null,

  items: [
    {
      ask: 'Determine the tension in the top chord.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveBottomChord', value: (v, r) => r.B },
        { name: 'usedOneLoad', value: (v, r) => (v.P * v.a) / v.h },
        { name: 'usedMomentOfAllAtMiddle', value: (v, r) => (4.5 * v.P * v.a) / v.h },
        { name: 'invertedRatio', value: (v, r) => (3 * v.P * v.h) / v.a },
        { name: 'usedTwoLoads', value: (v, r) => (2 * v.P * v.a) / v.h },
        { name: 'gaveShear', value: (v, r) => 3 * v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.05 * Math.abs(r.T),
    },
    {
      ask: 'Determine the compression in the bottom chord.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTopChord', value: (v, r) => r.T },
        { name: 'usedMomentAtMiddle', value: (v, r) => (4.5 * v.P * v.a) / v.h },
        { name: 'usedLoadsAtTheEnd', value: (v, r) => (9 * v.P * v.a) / v.h },
        { name: 'usedTwoLoads', value: (v, r) => (5 * v.P * v.a) / v.h },
        { name: 'invertedRatio', value: (v, r) => (6 * v.P * v.h) / v.a },
        { name: 'usedDiagonal', value: (v, r) => (6 * v.P * v.a) / r.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.05 * Math.abs(r.B),
    },
    {
      ask: 'Determine the tension in the diagonal.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCosine', value: (v, r) => (3 * v.P * r.L) / v.a },
        { name: 'gaveShear', value: (v, r) => 3 * v.P },
        { name: 'multipliedBySine', value: (v, r) => (3 * v.P * v.h) / r.L },
        { name: 'usedTwoLoads', value: (v, r) => (2 * v.P * r.L) / v.h },
        { name: 'usedOneLoad', value: (v, r) => (v.P * r.L) / v.h },
        { name: 'usedReactionTwice', value: (v, r) => (4 * v.P * r.L) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.05 * Math.abs(r.D),
    },
  ],

  solution: (v, r) => [
    `Cut through the panel at the wall and keep the outer part. The diagonal and the bottom chord meet at the first bottom joint, ${v.a} m from the wall. Moments about it: T(${v.h}) = ${v.P}(${v.a}) + ${v.P}(${2 * v.a}), so T = ${say(r.T)} kN.`,
    `The top chord and the diagonal meet at the top joint at the wall. Moments about it: B(${v.h}) = ${v.P}(${v.a} + ${2 * v.a} + ${3 * v.a}), so B = ${say(r.B)} kN.`,
    `Upright forces: the diagonal is ${g(r.L)} m long and must carry all three loads: D(${v.h}/${g(r.L)}) = ${3 * v.P}, so D = ${say(r.D)} kN.`,
  ],

  refs: ['Theory of structures: method of sections'],

  // Hand-solved: 80; 160; 100.
  reference_instance: { vars: { P: 20, a: 2, h: 1.5 }, answers: ['80.0', '160', '100'] },

  status: 'verified',
  bank_version: null,
};
