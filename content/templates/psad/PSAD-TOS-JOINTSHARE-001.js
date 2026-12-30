// PSAD-TOS-JOINTSHARE-001 — moment on a joint where three members meet: share of a member, moment at its far end, turn of the joint.
// Situation. Original scenario and wording (ROADMAP §3).
import { jointShare } from '../../../js/models/jointShare.js';
import { figJointShare } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-JOINTSHARE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Moment on a joint where three members meet: share of a member, moment at its far end, turn of the joint',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 3, max: 8, step: 0.5, unit: 'm' },
    c: { min: 3, max: 8, step: 0.5, unit: 'm' },
    h: { min: 3, max: 5, step: 0.5, unit: 'm' },
    n: { min: 0.5, max: 3, step: 0.5, unit: '' },
    M: { min: 30, max: 200, step: 2, unit: 'kN·m' },
    E: { min: 15, max: 60, step: 5, unit: 'MN·m²' },
  },
  constraints: [
    { rule: 'a small turn', test: (v) => { let r; try { r = jointShare(v); } catch { return false; } return r.q >= 0.2 && r.q <= 6; } },
    { rule: 'beams that differ', test: (v) => v.a !== v.c },
    { rule: 'answers that differ', test: (v) => Math.abs(2 * v.c - 3 * v.a) >= 1 },
  ],

  stem: 'Two beams and a column meet at the stiff joint B, which cannot move sideways or up and down. Beam AB is {a} m long and is fixed at A. Beam BC is {c} m long and rests on a pin at C. Column BD is {h} m high and is fixed at D. EI is {E} MN·m² for both beams and {n} times as much for the column. A moment of {M} kN·m acts on the joint, and there are no other loads.',

  figure: figJointShare,
  model: jointShare,
  live: null,

  items: [
    {
      ask: 'What moment does beam BC take at B?',
      pick: 'C', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'asFixed', value: (v, r) => (v.M * (4 / v.c)) / (4 / v.a + 4 / v.c + (4 * v.n) / v.h) },
        { name: 'oneThird', value: (v, r) => v.M / 3 },
        { name: 'inertiaLeftOut', value: (v, r) => (v.M * (3 / v.c)) / (4 / v.a + 3 / v.c + 4 / v.h) },
        { name: 'shareOfAB', value: (v, r) => (v.M * r.ka) / r.k },
        { name: 'shareOfColumn', value: (v, r) => (v.M * r.kd) / r.k },
        { name: 'half', value: (v, r) => r.C / 2 },
        { name: 'noColumn', value: (v, r) => (v.M * r.kc) / (r.ka + r.kc) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'What is the moment at the fixed end A?',
      pick: 'A', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.A },
        { name: 'halfOfAll', value: (v, r) => v.M / 6 },
        { name: 'asAllFixed', value: (v, r) => (v.M * (2 / v.a)) / (4 / v.a + 4 / v.c + (4 * v.n) / v.h) },
        { name: 'atD', value: (v, r) => (v.M * r.kd) / (2 * r.k) },
        { name: 'inertiaLeftOut', value: (v, r) => (v.M * (2 / v.a)) / (4 / v.a + 3 / v.c + 4 / v.h) },
        { name: 'noColumn', value: (v, r) => (v.M * r.ka) / (2 * (r.ka + r.kc)) },
        { name: 'halvedTwice', value: (v, r) => r.A / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'How much does the joint turn?',
      pick: 'q', unit: '× 10⁻³ rad', sig: 3,
      distractors: [
        { name: 'noPinRule', value: (v, r) => v.M / (v.E * (4 / v.a + 4 / v.c + (4 * v.n) / v.h)) },
        { name: 'inertiaLeftOut', value: (v, r) => v.M / (v.E * (4 / v.a + 3 / v.c + 4 / v.h)) },
        { name: 'beamsOnly', value: (v, r) => v.M / (v.E * (r.ka + r.kc)) },
        { name: 'columnOnly', value: (v, r) => v.M / (v.E * r.kd) },
        { name: 'half', value: (v, r) => r.q / 2 },
        { name: 'double', value: (v, r) => 2 * r.q },
        { name: 'stiffnessAsInverse', value: (v, r) => v.M / (v.E * (1 / v.a + 1 / v.c + v.n / v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `A member with a fixed far end resists a turn with 4EI/L, and one with a pinned far end with 3EI/L. In units of EI of a beam: AB 4/${v.a} = ${g(r.ka)}, BC 3/${v.c} = ${g(r.kc)}, BD 4(${v.n})/${v.h} = ${g(r.kd)}. Sum: ${g(r.k)}. Beam BC takes ${v.M}(${g(r.kc)})/${g(r.k)} = ${say(r.C)} kN·m.`,
    `Beam AB takes ${v.M}(${g(r.ka)})/${g(r.k)} = ${g(2 * r.A)} kN·m at B. Half of this is carried over to the fixed end: ${say(r.A)} kN·m. Nothing is carried over to a pin.`,
    `θ = M/Σk = ${v.M}/[${g(1000 * v.E)}(${g(r.k)})] = ${g(r.q / 1000)} rad = ${say(r.q)} × 10⁻³ rad. All three members turn by this angle at B. A stiffer column makes it smaller and draws more of the moment.`,
  ],

  refs: ['Structural analysis: member stiffness, moment distribution'],

  // Hand-solved: 1 + 0.6 + 1.333333 = 2.933333; 88/2.933333 = 30: BC 18, AB 30, half 15; 30/40 = 0.75.
  reference_instance: { vars: { a: 4, c: 5, h: 3, n: 1, M: 88, E: 40 }, answers: ['18.0', '15.0', '0.750'] },

  status: 'verified',
  bank_version: null,
};
