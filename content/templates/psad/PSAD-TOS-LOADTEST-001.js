// PSAD-TOS-LOADTEST-001 — footbridge known from two load tests: sag at another point, sag under two loads, push of a jack.
// Situation. Original scenario and wording (ROADMAP §3).
import { testLoads } from '../../../js/models/testLoads.js';
import { figTestLoad } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-LOADTEST-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Footbridge known from two load tests: sag at another point, sag under two loads, push of a jack',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P0: { min: 10, max: 20, step: 5, unit: 'kN' },
    a: { min: 6, max: 12, step: 0.5, unit: 'mm' },
    b: { min: 3, max: 8, step: 0.5, unit: 'mm' },
    c: { min: 4, max: 9, step: 0.5, unit: 'mm' },
    PA: { min: 12, max: 45, step: 1, unit: 'kN' },
    PB: { min: 12, max: 45, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'sags that fit one beam', test: (v) => v.c >= 0.62 * v.a && v.c <= 0.76 * v.a && v.b >= 0.5 * v.a && v.b <= 0.66 * v.a && v.b !== v.c && v.c * v.c <= 0.95 * v.a * v.b },
    { rule: 'the loads differ', test: (v) => Math.abs(v.PA - v.PB) >= 3 && v.PA !== v.P0 && v.PB !== v.P0 },
  ],

  stem: 'A footbridge rests on supports at its two ends and is tested with a weight of {P0} kN. When the weight stands at A, the bridge goes down {a} mm at A and {c} mm at B. When it stands at B, the bridge goes down {b} mm at B. The bridge is elastic, and the supports do not move. All sags are measured from the position without the test loads.',

  figure: figTestLoad,
  model: testLoads,
  live: null,

  items: [
    {
      ask: 'Later a load of {PB} kN stands at B alone. How far does the bridge go down at A?',
      pick: 'd1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOwnA', value: (v, r) => (v.a * v.PB) / v.P0 },
        { name: 'usedOwnB', value: (v, r) => (v.b * v.PB) / v.P0 },
        { name: 'inverted', value: (v, r) => (v.c * v.P0) / v.PB },
        { name: 'usedOtherLoad', value: (v, r) => (v.c * v.PA) / v.P0 },
        { name: 'meanSag', value: (v, r) => ((v.a + v.b) * v.PB) / (2 * v.P0) },
        { name: 'halfOnly', value: (v, r) => r.d1 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d1) >= 0.03 * r.d1,
    },
    {
      ask: 'How far does it go down at B when {PA} kN at A and {PB} kN at B act together?',
      pick: 'd2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'onlyA', value: (v, r) => (v.c * v.PA) / v.P0 },
        { name: 'onlyB', value: (v, r) => (v.b * v.PB) / v.P0 },
        { name: 'sagAtA', value: (v, r) => (v.a * v.PA + v.c * v.PB) / v.P0 },
        { name: 'ownSags', value: (v, r) => (v.a * v.PA + v.b * v.PB) / v.P0 },
        { name: 'swappedLoads', value: (v, r) => (v.c * v.PB + v.b * v.PA) / v.P0 },
        { name: 'meanLoad', value: (v, r) => r.d2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d2) >= 0.03 * r.d2,
    },
    {
      ask: 'Only the {PA} kN at A remain. What upward push of a jack at B brings B back to its position without load?',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'byA', value: (v, r) => (v.PA * v.c) / v.a },
        { name: 'inverted', value: (v, r) => (v.PA * v.b) / v.c },
        { name: 'ownSag', value: (v, r) => (v.PA * v.b) / v.a },
        { name: 'fullSag', value: (v, r) => (v.PA * v.a) / v.b },
        { name: 'stiffness', value: (v, r) => (v.P0 * v.c) / v.b },
        { name: 'halfOnly', value: (v, r) => r.R / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `In an elastic structure the sag at A from a load at B equals the sag at B from the same load at A (Maxwell). ${v.P0} kN at B would lower A by ${v.c} mm, so ${v.PB} kN lower it by ${v.c}(${v.PB}/${v.P0}) = ${say(r.d1)} mm.`,
    `Add the two effects at B: ${v.c}(${v.PA}/${v.P0}) + ${v.b}(${v.PB}/${v.P0}) = ${g((v.c * v.PA) / v.P0)} + ${g((v.b * v.PB) / v.P0)} = ${say(r.d2)} mm.`,
    `The load at A lowers B by ${g((v.c * v.PA) / v.P0)} mm. Each kilonewton at B moves B by ${v.b}/${v.P0} = ${g(v.b / v.P0)} mm. The jack must push with ${g((v.c * v.PA) / v.P0)}/${g(v.b / v.P0)} = ${say(r.R)} kN. This is the force method, with measured sags in place of computed ones.`,
  ],

  refs: ['Theory of structures: reciprocal deflections, superposition, force method'],

  // Hand-solved: 5(24/10) = 12; 5(1.6) + 4(2.4) = 17.6; 16(5)/4 = 20.
  reference_instance: { vars: { P0: 10, a: 7, b: 4, c: 5, PA: 16, PB: 24 }, answers: ['12.0', '17.6', '20.0'] },

  status: 'verified',
  bank_version: null,
};
