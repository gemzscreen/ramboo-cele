// PSAD-TOS-STRINGER-001 — stair stringer with a landing: upper reaction, place of the largest moment, largest moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { stairStringer } from '../../../js/models/stairStringer.js';
import { figStairStringer } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-STRINGER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Stair stringer with a landing: upper reaction, place of the largest moment, largest moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1.2, max: 2.4, step: 0.1, unit: 'm' },
    b: { min: 2.8, max: 4.8, step: 0.1, unit: 'm' },
    w1: { min: 4, max: 9, step: 0.5, unit: 'kN/m' },
    w2: { min: 6, max: 13, step: 0.5, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the flight is the heavier part', test: (v) => v.w2 >= 1.2 * v.w1 && v.w2 <= 2 * v.w1 },
  ],

  stem: 'A steel stringer of a fire stair is supported at A, at the end of a level landing, and at B, at the top of the flight. Its upper support B can only push upward. The landing is {a} m long and carries {w1} kN/m. The flight has a length of {b} m in plan and carries {w2} kN/m of plan length. The bend between landing and flight is rigid.',

  figure: figStairStringer,
  model: stairStringer,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at the upper support B.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'lowerSupport', value: (v, r) => r.A },
        { name: 'halfOfAll', value: (v, r) => r.W / 2 },
        { name: 'flightAsSpan', value: (v, r) => (v.w2 * v.b) / 2 },
        { name: 'flightOnly', value: (v, r) => (v.w2 * v.b * (v.a + v.b / 2)) / r.L },
        { name: 'heavierAll', value: (v, r) => (v.w2 * r.L) / 2 },
        { name: 'wholeFlight', value: (v, r) => v.w2 * v.b },
        { name: 'lighterAll', value: (v, r) => (v.w1 * r.L) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.02 * r.B,
    },
    {
      ask: 'At what distance from B, measured in plan, is the bending moment largest?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'middle', value: (v, r) => r.L / 2 },
        { name: 'middleOfFlight', value: (v, r) => v.b / 2 },
        { name: 'fromA', value: (v, r) => r.A / v.w1 },
        { name: 'lowerReaction', value: (v, r) => r.A / v.w2 },
        { name: 'bend', value: (v, r) => v.b },
        { name: 'meanLoad', value: (v, r) => (r.B * r.L) / r.W },
        { name: 'fromTheBend', value: (v, r) => v.b - r.x },
      ],
      valid: (x, v, r) => x > 0 && x < r.L && Math.abs(x - r.x) >= 0.02 * r.x,
    },
    {
      ask: 'Determine the largest bending moment in the stringer.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'meanLoad', value: (v, r) => (r.W * r.L) / 8 },
        { name: 'heavierAll', value: (v, r) => (v.w2 * r.L * r.L) / 8 },
        { name: 'lighterAll', value: (v, r) => (v.w1 * r.L * r.L) / 8 },
        { name: 'atTheBend', value: (v, r) => r.A * v.a - (v.w1 * v.a * v.a) / 2 },
        { name: 'noHalf', value: (v, r) => 2 * r.M },
        { name: 'flightAsSpan', value: (v, r) => (v.w2 * v.b * v.b) / 8 },
        { name: 'fromA', value: (v, r) => (r.A * r.A) / (2 * v.w1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.02 * r.M,
    },
  ],

  solution: (v, r) => [
    `Only the plan lengths count, because the loads are vertical and B gives only an upright force. Moments about A: B(${g(r.L)}) = ${v.w1}(${v.a})(${v.a / 2}) + ${v.w2}(${v.b})(${v.a} + ${v.b / 2}), so B = ${say(r.B)} kN.`,
    `The largest moment is where the shear is zero: ${g(r.B)} − ${v.w2}x = 0, x = ${say(r.x)} m from B. This is less than ${v.b} m, so the place is on the flight.`,
    `M = ${g(r.B)}(${g(r.x)}) − ½(${v.w2})(${g(r.x)})² = ${say(r.M)} kN·m. At the bend the moment is ${g(r.A * v.a - (v.w1 * v.a * v.a) / 2)} kN·m, and the joint there must be rigid and designed for it.`,
  ],

  refs: ['Theory of structures: determinate beams, shear and moment'],

  // Hand-solved: 1.5 and 3.5 m, 6 and 10 kN/m: (35(3.25) + 6.75)/5 = 24.1; 2.41; 29.0405.
  reference_instance: { vars: { a: 1.5, b: 3.5, w1: 6, w2: 10 }, answers: ['24.1', '2.41', '29.0'] },

  status: 'verified',
  bank_version: null,
};
