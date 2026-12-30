// PSAD-TOS-FIXEDFRAME-001 — frame of one bay with fixed feet: moment at the knee, at the foot, at the middle of the beam.
// Situation. Original scenario and wording (ROADMAP §3).
import { fixedFrame } from '../../../js/models/fixedFrame.js';
import { figFixedFrame } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-FIXEDFRAME-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Frame of one bay with fixed feet: moment at the knee, at the foot, at the middle of the beam',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 12, max: 40, step: 2, unit: 'kN/m' },
    L: { min: 6, max: 12, step: 0.5, unit: 'm' },
    h: { min: 3.5, max: 6, step: 0.5, unit: 'm' },
    n: { min: 1.5, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
  ],

  stem: 'A rigid frame has two equal columns {h} m high with fixed feet and a level beam with a span of {L} m. The moment of inertia of the beam is {n} times that of a column, and all members are of the same material. The beam carries {w} kN/m on its whole length. Neglect axial deformation.',

  figure: figFixedFrame,
  model: fixedFrame,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the knee, where the beam meets a column.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveFixedEnd', value: (v, r) => r.F },
        { name: 'usedFullBeamStiffness', value: (v, r) => (r.F * r.kc) / (r.kc + 2 * r.kb) },
        { name: 'gaveBeamShare', value: (v, r) => (r.F * r.kb) / (r.kc + r.kb) },
        { name: 'leftOutInertia', value: (v, r) => (r.F * r.kc) / (r.kc + 2 / v.L) },
        { name: 'usedHingedFeet', value: (v, r) => (r.F * 0.75 * r.kc) / (0.75 * r.kc + r.kb) },
        { name: 'halvedIt', value: (v, r) => r.M / 2 },
        { name: 'usedEighth', value: (v, r) => (v.w * v.L * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * Math.abs(r.M),
    },
    {
      ask: 'Determine the bending moment at the foot of a column.',
      pick: 'B', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveKnee', value: (v, r) => r.M },
        { name: 'usedThird', value: (v, r) => r.M / 3 },
        { name: 'usedHalfOfFixedEnd', value: (v, r) => r.F / 2 },
        { name: 'usedQuarter', value: (v, r) => r.M / 4 },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.M) / 3 },
        { name: 'carriedFullBeamStiffness', value: (v, r) => (r.F * r.kc) / (r.kc + 2 * r.kb) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.05 * Math.abs(r.B),
    },
    {
      ask: 'Determine the bending moment at the middle of the beam.',
      pick: 'P', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveSimpleBeam', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'gaveFixedBeam', value: (v, r) => (v.w * v.L * v.L) / 24 },
        { name: 'subtractedHalf', value: (v, r) => (v.w * v.L * v.L) / 8 - r.B },
        { name: 'gaveKnee', value: (v, r) => r.M },
        { name: 'subtractedFromFixedEnd', value: (v, r) => r.F - r.B },
        { name: 'subtractedKneeAndFoot', value: (v, r) => (v.w * v.L * v.L) / 8 - r.M - r.B },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
  ],

  solution: (v, r) => [
    `If the knees could not turn, the beam would have ${v.w}(${v.L})²/12 = ${g(r.F)} kN·m at its ends. Stiffness of a column: 4/${v.h} = ${g(r.kc)}. Both knees turn through equal angles in opposite directions, so the beam counts with 2(${v.n})/${v.L} = ${g(r.kb)}. The column takes ${g(r.F)}(${g(r.kc)})/(${g(r.kc)} + ${g(r.kb)}) = ${say(r.M)} kN·m.`,
    `Half of it is carried over to the fixed foot: ${g(r.M)}/2 = ${say(r.B)} kN·m.`,
    `Middle of the beam: ${v.w}(${v.L})²/8 − ${g(r.M)} = ${g((v.w * v.L * v.L) / 8)} − ${g(r.M)} = ${say(r.P)} kN·m.`,
  ],

  refs: ['Theory of structures: moment distribution, symmetric frame'],

  // Hand-solved: 128(1/1.5) = 85.3; 42.7; 192 - 85.3 = 107.
  reference_instance: { vars: { w: 24, L: 8, h: 4, n: 2 }, answers: ['85.3', '42.7', '107'] },

  status: 'verified',
  bank_version: null,
};
