// PSAD-TOS-CROSSPANEL-001 — truss with crossed diagonals: pulled diagonal, upper chord, lower chord when both diagonals share.
// Situation. Original scenario and wording (ROADMAP §3).
import { crossPanel } from '../../../js/models/crossPanel.js';
import { figCrossPanel } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CROSSPANEL-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Truss with crossed diagonals: pulled diagonal, upper chord, lower chord when both diagonals share',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    p: { min: 3, max: 7, step: 0.5, unit: 'm' },
    h: { min: 3, max: 8, step: 0.5, unit: 'm' },
    P: { min: 30, max: 240, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'a usual slope of the diagonals', test: (v) => v.h >= 0.7 * v.p && v.h <= 1.4 * v.p && Math.abs(v.h - v.p) >= 0.05 * v.p },
  ],

  stem: 'A truss on a pin and a roller has six panels of {p} m and a height of {h} m between its level chords. A load of {P} kN hangs at each of the five inner lower joints. The end panels have one sloping member each. Each of the four inner panels has a post at both sides and two crossed diagonals, which are not joined where they cross. Neglect the weight of the truss.',

  figure: figCrossPanel,
  model: crossPanel,
  live: null,

  items: [
    {
      ask: 'The diagonals are thin rods that buckle under a small push, so only the pulled one of each pair works. Determine the force in the working diagonal of panel 2.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'shared', value: (v, r) => r.T / 2 },
        { name: 'shearOnly', value: (v, r) => r.V },
        { name: 'reactionShear', value: (v, r) => (2.5 * v.P * r.l) / v.h },
        { name: 'nextPanel', value: (v, r) => (0.5 * v.P * r.l) / v.h },
        { name: 'levelPart', value: (v, r) => (r.V * r.l) / v.p },
        { name: 'chordForce', value: (v, r) => (r.V * v.p) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the force in the upper chord of panel 2 with these thin rods.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'lower', value: (v, r) => r.B },
        { name: 'shared', value: (v, r) => r.C },
        { name: 'midSpan', value: (v, r) => (4.5 * v.P * v.p) / v.h },
        { name: 'noLoad', value: (v, r) => (5 * v.P * v.p) / v.h },
        { name: 'inverted', value: (v, r) => (4 * v.P * v.h) / v.p },
        { name: 'diagonalToo', value: (v, r) => r.U + (r.V * v.p) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'The rods are replaced by equal stiff members that can also carry a push. Take that the two diagonals of a panel share the shear equally. Determine the force in the lower chord of panel 2 now.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'thinRods', value: (v, r) => r.B },
        { name: 'upperThin', value: (v, r) => r.U },
        { name: 'midSpan', value: (v, r) => (4.5 * v.P * v.p) / v.h },
        { name: 'half', value: (v, r) => r.C / 2 },
        { name: 'inverted', value: (v, r) => (3.25 * v.P * v.h) / v.p },
        { name: 'fullDiagonal', value: (v, r) => r.C + (r.V * v.p) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `Each support carries 2.5(${v.P}) = ${g(2.5 * v.P)} kN. The shear in panel 2 is ${g(2.5 * v.P)} − ${v.P} = ${g(r.V)} kN. A diagonal is √(${v.p}² + ${v.h}²) = ${g(r.l)} m long. T = ${g(r.V)}(${g(r.l)})/${v.h} = ${say(r.T)} kN. The rod that falls toward mid-span is the pulled one.`,
    `This rod and the lower chord meet at the lower joint two panels from the support. Moments about it: U(${v.h}) = ${g(2.5 * v.P)}(${2 * v.p}) − ${v.P}(${v.p}) = ${g(4 * v.P * v.p)} kN·m. U = ${say(r.U)} kN, a push.`,
    `With thin rods the lower chord carries ${g(2.5 * v.P)}(${v.p})/${v.h} = ${g(r.B)} kN. Two diagonals with equal and opposite forces pull and push equally, so their level parts cancel, and both chords then carry the same force: the mean of ${g(r.B)} and ${g(r.U)}, which is ${say(r.C)} kN. It is the moment at the middle of the panel over the height.`,
  ],

  refs: ['Theory of structures: trusses with counter diagonals'],

  // Hand-solved: 5 m, 6 m, 80 kN: 156.2; 266.7; 216.7.
  reference_instance: { vars: { p: 5, h: 6, P: 80 }, answers: ['156', '267', '217'] },

  status: 'verified',
  bank_version: null,
};
