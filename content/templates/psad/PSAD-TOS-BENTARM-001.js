// PSAD-TOS-BENTARM-001 — post with an arm: moment at the base, vertical and horizontal movement of the loaded end.
// Situation. Original scenario and wording (ROADMAP §3).
import { bentCantilever } from '../../../js/models/bentCantilever.js';
import { figPostArm } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-BENTARM-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Post with an arm: moment at the base, vertical and horizontal movement of the loaded end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 5, max: 30, step: 1, unit: 'kN' },
    a: { min: 1, max: 3, step: 0.25, unit: 'm' },
    h: { min: 3, max: 6, step: 0.25, unit: 'm' },
    I: { min: 60, max: 300, step: 10, unit: '×10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the arm is shorter than 0.7 of the post', test: (v) => v.a <= 0.7 * v.h },
    { rule: 'the loaded end drops 5 to 50 mm', test: (v) => { let r; try { r = bentCantilever(v); } catch { return false; } return r.drop >= 5 && r.drop <= 50; } },
  ],

  stem: 'A steel post {h} m high is fixed at its base. A horizontal arm {a} m long is rigidly welded to its top, and a vertical load of {P} kN hangs from the free end of the arm. The post and the arm have the same section, with I = {I} × 10⁶ mm⁴ about the axis of bending, and E = 200 GPa. Neglect the weight of the members and any deformation from axial force and shear.',

  figure: figPostArm,
  model: bentCantilever,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the base of the post.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedPostHeight', value: (v, r) => v.P * v.h },
        { name: 'addedBothLengths', value: (v, r) => v.P * (v.a + v.h) },
        { name: 'gaveHalf', value: (v, r) => r.M / 2 },
        { name: 'usedDiagonal', value: (v, r) => v.P * Math.hypot(v.a, v.h) },
      ],
    },
    {
      ask: 'Determine the vertical deflection of the loaded end.',
      pick: 'drop', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPost', value: (v, r) => r.arm },
        { name: 'leftOutArm', value: (v, r) => r.post },
        { name: 'usedHalfForPost', value: (v, r) => r.arm + r.post / 2 },
        { name: 'forgotThird', value: (v, r) => 3 * r.arm + r.post },
        { name: 'usedStraightCantilever', value: (v, r) => (1000 * v.P * (v.a + v.h) ** 3) / (3 * r.EI) },
      ],
    },
    {
      ask: 'Determine the horizontal movement of the loaded end.',
      pick: 'sway', unit: 'mm', sig: 3,
      distractors: [
        { name: 'forgotHalf', value: (v, r) => 2 * r.sway },
        { name: 'usedEndLoadFormula', value: (v, r) => (1000 * v.P * v.h ** 3) / (3 * r.EI) },
        { name: 'usedThird', value: (v, r) => (2 * r.sway) / 3 },
        { name: 'swappedLengths', value: (v, r) => (1000 * v.P * v.h * v.a ** 2) / (2 * r.EI) },
      ],
    },
  ],

  solution: (v, r) => [
    `EI = 200(${v.I}) = ${g(r.EI)} kN·m². The load bends the arm with a moment that grows to Pa, and the post with a constant moment Pa.`,
    `Moment at the base: ${v.P}(${v.a}) = ${say(r.M)} kN·m.`,
    `Vertical, by virtual work with a unit downward load at the end: Δ = Pa³/(3EI) + Pa²h/(EI) = ${g(r.arm)} + ${g(r.post)} = ${say(r.drop)} mm.`,
    `The second part comes from the rotation of the top of the post, Pah/(EI), times the arm.`,
    `Horizontal: the post is a cantilever with a couple Pa at its top, so Δ = Pah²/(2EI) = ${g(r.M)}(${v.h})²/[2(${g(r.EI)})] = ${say(r.sway)} mm, toward the side of the load. The arm only goes along with it.`,
  ],

  refs: ['Virtual work: Δ = Σ∫Mm dx/(EI)'],

  // Hand-solved: 15(2) = 30; 1000[15(8)/48000 + 15(4)(4)/16000] = 17.5; 1000(30)(16)/32000 = 15.0.
  reference_instance: { vars: { P: 15, a: 2, h: 4, I: 80 }, answers: ['30.0', '17.5', '15.0'] },

  status: 'verified',
  bank_version: null,
};
