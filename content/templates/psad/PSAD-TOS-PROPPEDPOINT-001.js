// PSAD-TOS-PROPPEDPOINT-001 — propped cantilever with one load anywhere: prop reaction, fixed-end moment, moment under the load.
// Situation. Original scenario and wording (ROADMAP §3).
import { proppedPoint } from '../../../js/models/proppedPoint.js';
import { figProppedPoint } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-PROPPEDPOINT-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Propped cantilever with one load anywhere: prop reaction, fixed-end moment, moment under the load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 12, step: 0.5, unit: 'm' },
    a: { min: 1.5, max: 8, step: 0.5, unit: 'm' },
    P: { min: 30, max: 200, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'not at the middle and not beside a support', test: (v) => v.a >= 0.3 * v.L && v.a <= 0.72 * v.L && Math.abs(v.a - v.L / 2) >= 0.04 * v.L },
  ],

  stem: 'A beam AB with a constant cross section is fixed at A and rests on a roller at B, {L} m away. A load of {P} kN acts {a} m from A. The roller does not sink. Neglect the weight of the beam.',

  figure: figProppedPoint,
  model: proppedPoint,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at B.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'simple', value: (v, r) => (v.P * v.a) / v.L },
        { name: 'fixedBoth', value: (v, r) => (v.P * v.a ** 2 * (3 * r.b + v.a)) / v.L ** 3 },
        { name: 'loadFromB', value: (v, r) => (v.P * r.b ** 2 * (3 * v.L - r.b)) / (2 * v.L ** 3) },
        { name: 'atA', value: (v, r) => v.P - r.R },
        { name: 'middle', value: (v, r) => (5 * v.P) / 16 },
        { name: 'noHalf', value: (v, r) => 2 * r.R },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'Determine the bending moment at A, without its sign.',
      pick: 'A', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixedBoth', value: (v, r) => (v.P * v.a * r.b ** 2) / v.L ** 2 },
        { name: 'middle', value: (v, r) => (3 * v.P * v.L) / 16 },
        { name: 'loadFromB', value: (v, r) => (v.P * v.a * r.b * (v.L + v.a)) / (2 * v.L ** 2) },
        { name: 'noProp', value: (v, r) => v.P * v.a },
        { name: 'simple', value: (v, r) => (v.P * v.a * r.b) / v.L },
        { name: 'eighth', value: (v, r) => (v.P * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Determine the bending moment under the load.',
      pick: 'C', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simple', value: (v, r) => (v.P * v.a * r.b) / v.L },
        { name: 'simpleLessAll', value: (v, r) => Math.abs((v.P * v.a * r.b) / v.L - r.A) },
        { name: 'simpleLessHalf', value: (v, r) => (v.P * v.a * r.b) / v.L - r.A / 2 },
        { name: 'fromA', value: (v, r) => r.R * v.a },
        { name: 'middle', value: (v, r) => (5 * v.P * v.L) / 32 },
        { name: 'fixedBoth', value: (v, r) => (2 * v.P * v.a ** 2 * r.b ** 2) / v.L ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `Take the roller away: B would sink Pa²(3L − a)/(6EI). The reaction must push it back by RL³/(3EI). So R = Pa²(3L − a)/(2L³) = ${v.P}(${v.a})²(${g(3 * v.L - v.a)})/[2(${v.L})³] = ${say(r.R)} kN.`,
    `M<sub>A</sub> = ${v.P}(${v.a}) − ${g(r.R)}(${v.L}) = ${say(r.A)} kN·m, tension on top.`,
    `From the right: ${g(r.R)}(${g(r.b)}) = ${say(r.C)} kN·m, tension at the bottom. The moment at A is ${r.A > r.C ? 'larger, so the section at A governs' : 'smaller here, because the load is far from A'}.`,
  ],

  refs: ['Theory of structures: propped cantilever, consistent deformation'],

  // Hand-solved: 10 m, 4 m, 100 kN: 20.8; 192; 124.8.
  reference_instance: { vars: { L: 10, a: 4, P: 100 }, answers: ['20.8', '192', '125'] },

  status: 'verified',
  bank_version: null,
};
