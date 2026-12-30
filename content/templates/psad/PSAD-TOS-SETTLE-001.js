// PSAD-TOS-SETTLE-001 — two-span beam whose middle support settles: reactions and moment over the support.
// Situation. Original scenario and wording (ROADMAP §3).
import { settledTwoSpan } from '../../../js/models/settledTwoSpan.js';
import { figSettledBeam } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-SETTLE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Two-span beam whose middle support settles: reactions and moment over the support',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    w: { min: 12, max: 36, step: 2, unit: 'kN/m' },
    I: { min: 100, max: 400, step: 20, unit: '×10⁶ mm⁴' },
    drop: { min: 4, max: 16, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the settlement takes 6% to 30% off the reaction at B', test: (v) => { const s = (0.0012 * v.I * v.drop) / v.L ** 3 / (1.25 * v.w * v.L); return 1000 * s >= 0.06 && 1000 * s <= 0.3; } },
    { rule: 'the change of moment is not mistaken for what is left', test: (v) => { const x = settledTwoSpan(v); return Math.abs(x.dM / x.MB - 1) >= 0.05; } },
    { rule: 'the beam still hogs over B', test: (v) => settledTwoSpan(v).MB >= 0.2 * settledTwoSpan(v).M0 },
  ],

  stem: 'A continuous steel beam ABC rests on three supports, with two spans of {L} m each. It carries a uniform load of {w} kN/m over its whole length, with its own weight included. The middle support B settles by {drop} mm, while A and C do not move. The beam stays in contact with all three supports. Use E = 200 GPa and I = {I} × 10⁶ mm⁴.',

  figure: figSettledBeam,
  model: settledTwoSpan,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at the middle support B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSettlement', value: (v, r) => 1.25 * v.w * v.L },
        { name: 'addedSettlementEffect', value: (v, r) => 1.25 * v.w * v.L + r.lost },
        { name: 'usedTributaryLength', value: (v, r) => v.w * v.L },
        { name: 'usedHalfSettlementEffect', value: (v, r) => 1.25 * v.w * v.L - r.lost / 2 },
        { name: 'doubledSettlementEffect', value: (v, r) => 1.25 * v.w * v.L - 2 * r.lost },
      ],
    },
    {
      ask: 'Determine the reaction at the end support A.',
      pick: 'RA', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSettlement', value: (v, r) => 0.375 * v.w * v.L },
        { name: 'usedSimpleSpan', value: (v, r) => 0.5 * v.w * v.L },
        { name: 'loweredEndReaction', value: (v, r) => 0.375 * v.w * v.L - r.lost / 2 },
        { name: 'gaveBothEnds', value: (v, r) => 2 * r.RA },
        { name: 'gaveSettlementForceWhole', value: (v, r) => 0.375 * v.w * v.L + r.lost },
      ],
    },
    {
      ask: 'Determine the size of the bending moment in the beam over B.',
      pick: 'MB', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutSettlement', value: (v, r) => r.M0 },
        { name: 'addedSettlementEffect', value: (v, r) => r.M0 + r.dM },
        { name: 'gaveChangeOnly', value: (v, r) => r.dM },
        { name: 'usedHalfSettlementEffect', value: (v, r) => r.M0 - r.dM / 2 },
        { name: 'usedFixedEndMoment', value: (v, r) => (v.w * v.L ** 2) / 12 },
      ],
    },
  ],

  solution: (v, r) => [
    `EI = (200 × 10⁶ kN/m²)(${v.I} × 10⁻⁶ m⁴) = ${g(r.EI)} kN·m².`,
    `Without settlement, R<sub>B</sub> = 1.25wL = 1.25(${v.w})(${v.L}) = ${g(1.25 * v.w * v.L)} kN. A force at midspan of the whole beam, 2L long, moves B by F(2L)³/(48EI) = FL³/(6EI). For ${v.drop} mm, F = 6(${g(r.EI)})(${v.drop / 1000})/${v.L}³ = ${g(r.lost)} kN.`,
    `Reaction at B: ${g(1.25 * v.w * v.L)} − ${g(r.lost)} = ${say(r.RB)} kN.`,
    `Reaction at A: [2(${v.w})(${v.L}) − ${g(r.RB)}]/2 = ${say(r.RA)} kN.`,
    `Moment over B: ${g(r.RA)}(${v.L}) − ${v.w}(${v.L})²/2 = −${g(r.MB)} kN·m, a size of ${formatSig(r.MB, 3)} kN·m with tension at the top.`,
  ],

  refs: ['Force method: deflection of a simple beam under a load at midspan, PL³/(48EI)'],

  // Hand-solved: EI = 40,000; lost 6(40,000)(0.010)/216 = 11.11; RB = 150 - 11.11 = 138.9; RA = 50.56; 50.56(6) - 360 = -56.7.
  reference_instance: { vars: { L: 6, w: 20, I: 200, drop: 10 }, answers: ['139', '50.6', '56.7'] },

  status: 'verified',
  bank_version: null,
};
