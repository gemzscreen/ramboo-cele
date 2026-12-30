// PSAD-TOS-OVERHANG-001 — overhanging beam: reaction, sagging and hogging moments.
// Situation. Original scenario and wording (ROADMAP §3).
import { overhangBeam } from '../../../js/models/overhangBeam.js';
import { figOverhang } from '../../../js/figures/structures.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-OVERHANG-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Overhanging beam with a uniform load and an end load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    c: { min: 1, max: 3, step: 0.5, unit: 'm' },
    w: { min: 8, max: 24, step: 2, unit: 'kN/m' },
    P: { min: 5, max: 30, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'overhang between 20% and 45% of the span', test: (v) => v.c >= 0.2 * v.L && v.c <= 0.45 * v.L },
    { rule: 'support A pushes up with at least 20% of the load on the span', test: (v) => (v.w * (v.L + v.c) + v.P) * v.L - (v.w * (v.L + v.c) ** 2) / 2 - v.P * (v.L + v.c) >= 0.2 * v.w * v.L * v.L },
  ],

  stem: 'A roof beam of a covered walkway rests on a pin at A and a roller at B, {L} m apart, and continues {c} m past B as an overhang. '
    + 'It carries {w} kN/m over its whole length, self-weight included, and a sign that hangs from the free end adds {P} kN.',

  figure: figOverhang,
  model: overhangBeam,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at support B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveReactionAtA', value: (v, r) => r.RA },
        { name: 'ignoredTheEndLoad', value: (v, r) => (v.w * (v.L + v.c) ** 2) / (2 * v.L) },
        { name: 'splitTheLoadEqually', value: (v, r) => (r.W + v.P) / 2 },
        { name: 'tookEndLoadArmAsOverhang', value: (v, r) => ((r.W * (v.L + v.c)) / 2 + v.P * v.c) / v.L },
        { name: 'loadedTheSpanOnly', value: (v, r) => (v.w * v.L) / 2 + (v.P * (v.L + v.c)) / v.L },
        { name: 'gaveTotalLoad', value: (v, r) => r.RA + r.RB },
      ],
    },
    {
      ask: 'Determine the largest positive (sagging) moment between A and B.',
      pick: 'Mpos', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'treatedAsSimpleSpan', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'tookMomentAtMidspan', value: (v, r) => (r.RA * v.L) / 2 - (v.w * v.L * v.L) / 8 },
        { name: 'gaveMomentAtB', value: (v, r) => r.MB },
        { name: 'forgotTheHalf', value: (v, r) => 2 * r.Mpos },
        { name: 'subtractedMomentAtB', value: (v, r) => Math.abs((v.w * v.L * v.L) / 8 - r.MB) },
      ],
    },
    {
      ask: 'Determine the size of the negative (hogging) moment at B.',
      pick: 'MB', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'ignoredTheEndLoad', value: (v, r) => (v.w * v.c * v.c) / 2 },
        { name: 'ignoredTheUniformLoad', value: (v, r) => v.P * v.c },
        { name: 'forgotTheHalf', value: (v, r) => v.w * v.c * v.c + v.P * v.c },
        { name: 'usedEightInsteadOfTwo', value: (v, r) => (v.w * v.c * v.c) / 8 + v.P * v.c },
        { name: 'gaveSaggingMoment', value: (v, r) => r.Mpos },
      ],
    },
  ],

  solution: (v, r) => [
    `Total uniform load: W = ${v.w}(${v.L} + ${v.c}) = ${g(r.W)} kN, acting ${g((v.L + v.c) / 2)} m from A.`,
    `Moments about A: R<sub>B</sub>(${v.L}) = ${g(r.W)}(${g((v.L + v.c) / 2)}) + ${v.P}(${g(v.L + v.c)}), so R<sub>B</sub> = ${f(r.RB)} kN. Then R<sub>A</sub> = ${g(r.W)} + ${v.P} − ${g(r.RB)} = ${g(r.RA)} kN.`,
    `The shear is zero at x = R<sub>A</sub>/w = ${g(r.RA)}/${v.w} = ${g(r.x)} m from A. The moment there is M = R<sub>A</sub>x − wx²/2 = R<sub>A</sub>²/(2w) = (${g(r.RA)})²/[2(${v.w})] = ${f(r.Mpos)} kN·m.`,
    `At B, work with the overhang alone: M = −[${v.w}(${v.c})²/2 + ${v.P}(${v.c})] = −${f(r.MB)} kN·m. The tension is on the top of the beam there.`,
  ],

  refs: ['Statics: equilibrium of a beam', 'The moment is largest where the shear crosses zero'],

  // Hand-solved: W = 80 at 4 m; RB = (320 + 80)/6 = 66.667; RA = 23.333; Mpos = 544.44/20 = 27.22; MB = 20 + 20 = 40.
  reference_instance: { vars: { L: 6, c: 2, w: 10, P: 10 }, answers: ['66.7', '27.2', '40.0'] },

  status: 'verified',
  bank_version: null,
};
