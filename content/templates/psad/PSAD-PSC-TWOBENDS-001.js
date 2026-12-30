// PSAD-PSC-TWOBENDS-001 — tendon bent at two points: push at the bends, shear beside the support, stress at midspan.
// Situation. Original scenario and wording (ROADMAP §3).
import { doubleHarped } from '../../../js/models/doubleHarped.js';
import { figDoubleHarped } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-TWOBENDS-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Tendon bent at two points: push at the bends, shear beside the support, stress at midspan',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 12, max: 20, step: 1, unit: 'm' },
    a: { min: 4, max: 7, step: 0.5, unit: 'm' },
    P: { min: 700, max: 1600, step: 50, unit: 'kN' },
    e: { min: 180, max: 320, step: 10, unit: 'mm' },
    w: { min: 14, max: 34, step: 1, unit: 'kN/m' },
    b: { min: 300, max: 450, step: 50, unit: 'mm' },
    h: { min: 600, max: 900, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the bends are near the third points', test: (v) => v.a >= 0.3 * v.L && v.a <= 0.4 * v.L },
    { rule: 'the tendon has room in the section', test: (v) => v.e <= v.h / 2 - 70 && v.L >= 16 * v.h / 1000 && v.L <= 26 * v.h / 1000 },
    { rule: 'the net moment sags and the bottom stays within 3 MPa of tension', test: (v) => { let r; try { r = doubleHarped(v); } catch { return false; } return r.M >= 40 && r.fa - r.fb >= -3 && r.top <= 14 && r.V >= 20; } },
  ],

  stem: 'A simply supported prestressed beam in a covered market is {b} mm wide and {h} mm deep and spans {L} m. The tendon starts at the centroid of the section at each end, slopes down in a straight line to a bend {a} m from each support, and is level between the two bends, {e} mm below the centroid. The effective prestress is {P:comma} kN. Take its horizontal part equal to {P:comma} kN and constant. The whole uniform load, with the weight of the beam, is {w} kN/m.',

  figure: figDoubleHarped,
  model: doubleHarped,
  live: null,

  items: [
    {
      ask: 'Determine the upward push of the tendon on the beam at each bend.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOneBendAtMidspan', value: (v, r) => (4 * v.P * v.e) / 1000 / v.L },
        { name: 'usedHalfSpan', value: (v, r) => (2 * v.P * v.e) / 1000 / v.L },
        { name: 'addedBothBends', value: (v, r) => 2 * r.U },
        { name: 'usedWholeSpan', value: (v, r) => (v.P * v.e) / 1000 / v.L },
        { name: 'usedLevelPart', value: (v, r) => (v.P * v.e) / 1000 / (v.L - 2 * v.a) },
        { name: 'usedParabola', value: (v, r) => (8 * v.P * v.e) / 1000 / (v.L * v.L) * v.a },
      ],
    },
    {
      ask: 'Determine the net vertical shear in the concrete just beside a support, from the loads and the tendon together.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTendon', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'addedTendon', value: (v, r) => (v.w * v.L) / 2 + r.U },
        { name: 'subtractedBothBends', value: (v, r) => Math.abs((v.w * v.L) / 2 - 2 * r.U) },
        { name: 'usedWholeLoad', value: (v, r) => v.w * v.L - r.U },
        { name: 'tookHalfOfPush', value: (v, r) => (v.w * v.L) / 2 - r.U / 2 },
        { name: 'gavePush', value: (v, r) => r.U },
        { name: 'usedOneBendAtMidspan', value: (v, r) => Math.abs((v.w * v.L) / 2 - (2 * v.P * v.e) / 1000 / v.L) },
      ],
      valid: (x) => x > 3,
    },
    {
      ask: 'Determine the compressive stress in the top fiber at midspan.',
      pick: 'top', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutMoment', value: (v, r) => r.fa },
        { name: 'leftOutPrestressForce', value: (v, r) => r.fb },
        { name: 'leftOutTendonMoment', value: (v, r) => r.fa + (0.75 * v.w * v.L * v.L * 1e6) / (v.b * v.h * v.h) },
        { name: 'gaveBottomFiber', value: (v, r) => Math.abs(r.fa - r.fb) },
        { name: 'addedTendonMoment', value: (v, r) => r.fa + (6e6 * ((v.w * v.L * v.L) / 8 + (v.P * v.e) / 1000)) / (v.b * v.h * v.h) },
        { name: 'usedHalfOfBending', value: (v, r) => r.fa + r.fb / 2 },
      ],
      valid: (x) => x > 0.5,
    },
  ],

  solution: (v, r) => [
    `Slope of the outer part of the tendon: ${v.e}/${g(1000 * v.a)}. Push at a bend: ${v.P}(${v.e})/${g(1000 * v.a)} = ${say(r.U)} kN. The tendon presses down with the same force at the ends.`,
    `Shear beside a support: ${v.w}(${v.L})/2 − ${g(r.U)} = ${say(r.V)} kN. The tendon carries part of the load straight to the support.`,
    `Net moment at midspan: ${v.w}(${v.L})²/8 − ${v.P}(${v.e / 1000}) = ${g((v.w * v.L * v.L) / 8)} − ${g((v.P * v.e) / 1000)} = ${g(r.M)} kN·m.`,
    `Top fiber: P/A + 6M/(bh²) = ${v.P}(10³)/[${v.b}(${v.h})] + 6(${g(r.M)} × 10⁶)/[${v.b}(${v.h})²] = ${g(r.fa)} + ${g(r.fb)} = ${say(r.top)} MPa of compression.`,
  ],

  refs: ['Prestressed concrete: equivalent loads of a tendon with straight parts'],

  // Hand-solved: 900(0.26)/5 = 46.8; 105 − 46.8 = 58.2; 393.75 − 234 = 159.75; 3.2143 + 4.8903 = 8.10.
  reference_instance: { vars: { L: 15, a: 5, P: 900, e: 260, w: 14, b: 400, h: 700 }, answers: ['46.8', '58.2', '8.10'] },

  status: 'verified',
  bank_version: null,
};
