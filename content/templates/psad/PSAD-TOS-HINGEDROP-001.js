// PSAD-TOS-HINGEDROP-001 — beam with an internal hinge and a loaded hung part: fixed-end moment, drop of the hinge, deflection in the middle of the hung part.
// Situation. Original scenario and wording (ROADMAP §3).
import { hingeDrop } from '../../../js/models/hingeDrop.js';
import { figHingeDrop } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-HINGEDROP-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Beam with an internal hinge and a loaded hung part: fixed-end moment, drop of the hinge, deflection in the middle of the hung part',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    L: { min: 4, max: 8, step: 0.5, unit: 'm' },
    w: { min: 6, max: 30, step: 2, unit: 'kN/m' },
    B: { min: 12000, max: 80000, step: 2000, unit: 'kN·m²' },
  },
  constraints: [
    { rule: 'usual proportions', test: (v) => v.a >= 0.25 * v.L && v.a <= 0.6 * v.L },
    { rule: 'deflections that can be seen and accepted', test: (v) => { let r; try { r = hingeDrop(v); } catch { return false; } return r.d >= 6 && r.d <= 30 && r.h >= 2; } },
  ],

  stem: 'A beam ABC is fixed at A, has a hinge at B and rests on a roller at C. AB is {a} m long and BC is {L} m long. A uniform load of {w} kN/m acts on BC only. EI = {B} kN·m² is the same for both parts. Neglect the weight of the beam.',

  figure: figHingeDrop,
  model: hingeDrop,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at A, without its sign.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'allLoad', value: (v, r) => v.w * v.L * v.a },
        { name: 'noHinge', value: (v, r) => v.w * v.L * (v.a + v.L / 2) },
        { name: 'hungSpan', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'loadOnAB', value: (v, r) => r.M + (v.w * v.a ** 2) / 2 },
        { name: 'ownLoadOnly', value: (v, r) => (v.w * v.a ** 2) / 2 },
        { name: 'half', value: (v, r) => r.M / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'How far does the hinge B move down?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'allLoad', value: (v, r) => 2 * r.h },
        { name: 'uniform', value: (v, r) => (1000 * v.w * v.a ** 4) / (8 * v.B) },
        { name: 'simple', value: (v, r) => (1000 * r.Q * v.a ** 3) / (48 * v.B) },
        { name: 'half', value: (v, r) => (1000 * r.Q * v.a ** 3) / (2 * v.B) },
        { name: 'eighth', value: (v, r) => (1000 * r.Q * v.a ** 3) / (8 * v.B) },
        { name: 'loadOnAB', value: (v, r) => r.h + (1000 * v.w * v.a ** 4) / (8 * v.B) },
        { name: 'hungSpan', value: (v, r) => r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'Determine the total deflection in the middle of BC.',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'hungOnly', value: (v, r) => r.s },
        { name: 'wholeDrop', value: (v, r) => r.h + r.s },
        { name: 'dropOnly', value: (v, r) => r.h / 2 },
        { name: 'difference', value: (v, r) => Math.abs(r.s - r.h / 2) },
        { name: 'fixedEnd', value: (v, r) => r.h / 2 + 0.4 * r.s },
        { name: 'thirdOfDrop', value: (v, r) => r.h / 3 + r.s },
        { name: 'dropTwice', value: (v, r) => 2 * r.h + r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.04 * r.d,
    },
  ],

  solution: (v, r) => [
    `The hinge takes no moment, so BC is a simple beam. It pushes on the hinge with ${v.w}(${v.L})/2 = ${g(r.Q)} kN. M<sub>A</sub> = ${g(r.Q)}(${v.a}) = ${say(r.M)} kN·m, tension on top.`,
    `AB is a cantilever with this force at its end: ${g(r.Q)}(${v.a})³/[3(${v.B})] = ${g(r.h / 1000)} m = ${say(r.h)} mm.`,
    `BC goes down with the hinge at one end only, which gives ${g(r.h)}/2 = ${g(r.h / 2)} mm in its middle. Its own bending adds 5wL⁴/(384EI) = ${g(r.s)} mm. Total: ${say(r.d)} mm.`,
  ],

  refs: ['Theory of structures: deflection of a beam with an internal hinge'],

  // Hand-solved: 2 m, 6 m, 10 kN/m, 20 000: 60; 4; 10.4375.
  reference_instance: { vars: { a: 2, L: 6, w: 10, B: 20000 }, answers: ['60.0', '4.00', '10.4'] },

  status: 'verified',
  bank_version: null,
};
