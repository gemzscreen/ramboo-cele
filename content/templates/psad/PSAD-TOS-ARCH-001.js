// PSAD-TOS-ARCH-001 — three-hinged parabolic arch.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeHingedArch } from '../../../js/models/threeHingedArch.js';
import { figArch } from '../../../js/figures/structures.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-ARCH-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Three-hinged parabolic arch: reaction, thrust, moment under a load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 24, max: 60, step: 4, unit: 'm' },
    h: { min: 4, max: 14, step: 1, unit: 'm' },
    a: { min: 4, max: 24, step: 1, unit: 'm' },
    w: { min: 4, max: 20, step: 2, unit: 'kN/m' },
    P: { min: 40, max: 200, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'rise between one eighth and one quarter of the span', test: (v) => v.h >= v.L / 8 && v.h <= v.L / 4 },
    { rule: 'load between 15% and 40% of the span from A', test: (v) => v.a >= 0.15 * v.L && v.a <= 0.4 * v.L },
    { rule: 'the point load is 15% to 60% of the uniform load', test: (v) => v.P >= 0.15 * v.w * v.L && v.P <= 0.6 * v.w * v.L },
  ],

  stem: 'A footbridge is carried by a parabolic arch with hinges at its two supports A and B, which are level, and at the crown C. The span is {L} m and the rise is {h} m. '
    + 'The arch carries {w} kN per horizontal metre over the whole span and a point load of {P} kN at a horizontal distance of {a} m from A.',

  figure: figArch,
  model: threeHingedArch,
  live: null,

  items: [
    {
      ask: 'Determine the vertical reaction at A.',
      pick: 'RA', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveReactionAtB', value: (v, r) => r.RB },
        { name: 'splitTheLoadEqually', value: (v, r) => (v.w * v.L + v.P) / 2 },
        { name: 'ignoredThePointLoad', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'putAllOfThePointLoadAtA', value: (v, r) => (v.w * v.L) / 2 + v.P },
        { name: 'gaveTotalLoad', value: (v, r) => v.w * v.L + v.P },
      ],
    },
    {
      ask: 'Determine the horizontal thrust at the supports.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'ignoredThePointLoad', value: (v, r) => (v.w * v.L * v.L) / (8 * v.h) },
        { name: 'forgotPointLoadAtTheCrown', value: (v, r) => (r.RA * (v.L / 2) - (v.w * v.L * v.L) / 8) / v.h },
        { name: 'forgotTheUniformLoad', value: (v, r) => (r.RA * (v.L / 2) - v.P * (v.L / 2 - v.a)) / v.h },
        { name: 'placedThePointLoadAtTheCrown', value: (v, r) => ((v.w * v.L * v.L) / 8 + (v.P * v.L) / 4) / v.h },
        { name: 'usedTheWholeSpan', value: (v, r) => 2 * r.H },
      ],
    },
    {
      ask: 'Determine the bending moment in the arch under the point load.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'ignoredTheThrust', value: (v, r) => r.M0 },
        { name: 'usedTheRiseAsArm', value: (v, r) => Math.abs(r.M0 - r.H * v.h) },
        { name: 'gaveMomentWithoutUniformLoad', value: (v, r) => Math.abs(r.RA * v.a - r.H * r.y) },
        { name: 'tookStraightLineToTheCrown', value: (v, r) => Math.abs(r.M0 - (r.H * v.h * v.a) / (v.L / 2)) },
        { name: 'gaveSimpleBeamMomentOfTheLoad', value: (v, r) => (v.P * v.a * (v.L - v.a)) / v.L },
      ],
    },
  ],

  solution: (v, r) => [
    `Vertical reactions are those of a simple beam, because the supports are level: R<sub>A</sub> = ${v.w}(${v.L})/2 + ${v.P}(${g(v.L - v.a)})/${v.L} = ${f(r.RA)} kN.`,
    `The moment at the crown hinge is zero. For the left half: H(${v.h}) = ${g(r.RA)}(${v.L / 2}) − ${v.w}(${v.L / 2})²/2 − ${v.P}(${g(v.L / 2 - v.a)}) = ${g(r.Mc)} kN·m, so H = ${f(r.H)} kN.`,
    `Height of the arch at the load: y = 4hx(L − x)/L² = 4(${v.h})(${v.a})(${g(v.L - v.a)})/(${v.L})² = ${g(r.y)} m.`,
    `Moment there: M = R<sub>A</sub>x − wx²/2 − Hy = ${g(r.RA)}(${v.a}) − ${v.w}(${v.a})²/2 − ${g(r.H)}(${g(r.y)}) = ${f(r.M)} kN·m. A simple beam would have ${g(r.M0)} kN·m, so the thrust removes most of the moment.`,
  ],

  refs: ['Three-hinged arch: the moment at the crown hinge is zero', 'Parabola: y = 4hx(L − x)/L²'],

  // Hand-solved: RA = 200 + 90 = 290; H = (5800 - 2000 - 1200)/8 = 325; y = 6; M = 2900 - 500 - 1950 = 450.
  reference_instance: { vars: { L: 40, h: 8, a: 10, w: 10, P: 120 }, answers: ['290', '325', '450'] },

  status: 'verified',
  bank_version: null,
};
