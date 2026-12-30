// PSAD-SOM-SIDEBEAMS-001 — new steel beam beside an old timber beam: share of the load, deflection, stress left in the timber.
// Situation. Original scenario and wording (ROADMAP §3).
import { sideBeams } from '../../../js/models/sideBeams.js';
import { figSideBeams } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-SIDEBEAMS-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'New steel beam beside an old timber beam: share of the load, deflection, stress left in the timber',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    E: { min: 8, max: 12, step: 0.5, unit: 'GPa' },
    b: { min: 80, max: 150, step: 10, unit: 'mm' },
    h: { min: 200, max: 300, step: 10, unit: 'mm' },
    I: { min: 4, max: 20, step: 0.5, unit: '× 10⁶ mm⁴' },
    L: { min: 3, max: 6, step: 0.25, unit: 'm' },
    w: { min: 3, max: 12, step: 0.5, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'a floor that is stiff enough', test: (v) => { let r; try { r = sideBeams(v); } catch { return false; } return r.d <= 4.1 * v.L && r.d >= 1.5; } },
    { rule: 'timber within its strength', test: (v) => { let r; try { r = sideBeams(v); } catch { return false; } return r.s <= 13; } },
  ],

  stem: 'An old timber beam is {b} mm wide and {h} mm high, with E = {E} GPa. To strengthen the floor, a steel beam with I = {I} × 10⁶ mm⁴ and E = 200 GPa is put close beside it. Both are simple beams with a span of {L} m. They are not joined to each other, but the floor makes both deflect by the same amount. The floor is then loaded, and the two beams together carry {w} kN/m.',

  figure: figSideBeams,
  model: sideBeams,
  live: null,

  items: [
    {
      ask: 'What share of this load does the steel beam carry?',
      pick: 'k', unit: '%', sig: 3,
      distractors: [
        { name: 'timberShare', value: (v, r) => 100 - r.k },
        { name: 'byInertiaOnly', value: (v, r) => (100 * v.I) / (v.I + r.J) },
        { name: 'byModulusOnly', value: (v, r) => 20000 / (200 + v.E) },
        { name: 'double', value: (v, r) => 2 * r.k },
        { name: 'halfEach', value: (v, r) => 50 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.k },
        { name: 'half', value: (v, r) => r.k / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k && x < 98,
    },
    {
      ask: 'What is the deflection at the middle of the span?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'timberAlone', value: (v, r) => (5000 * v.w * v.L ** 4) / (384 * r.B) },
        { name: 'steelAlone', value: (v, r) => (5000 * v.w * v.L ** 4) / (384 * r.A) },
        { name: 'loadAtMiddle', value: (v, r) => (1000 * v.w * v.L ** 4) / (48 * (r.A + r.B)) },
        { name: 'fixedEnds', value: (v, r) => r.d / 5 },
        { name: 'half', value: (v, r) => r.d / 2 },
        { name: 'double', value: (v, r) => 2 * r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'What is the largest bending stress that this load causes in the timber?',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'wholeLoad', value: (v, r) => (100 * r.s) / (100 - r.k) },
        { name: 'steelShareUsed', value: (v, r) => (r.s * r.k) / (100 - r.k) },
        { name: 'halfTheLoad', value: (v, r) => (50 * r.s) / (100 - r.k) },
        { name: 'fixedEnds', value: (v, r) => (2 * r.s) / 3 },
        { name: 'halfHeight', value: (v, r) => r.s / 2 },
        { name: 'double', value: (v, r) => 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `Beams that deflect by the same amount share the load like their EI. Timber: I = ${v.b}(${v.h})³/12 = ${g(r.J)} × 10⁶ mm⁴ and EI = ${g(r.B)} kN·m². Steel: EI = 200(${v.I}) = ${g(r.A)} kN·m². Share of the steel: ${g(r.A)}/${g(r.A + r.B)} = ${say(r.k)}%.`,
    `δ = 5wL⁴/(384ΣEI) = 5(${v.w})(${v.L})⁴/[384(${g(r.A + r.B)})] = ${g(r.d / 1000)} m = ${say(r.d)} mm.`,
    `The timber keeps ${g(v.w * (1 - r.k / 100))} kN/m. M = ${g(v.w * (1 - r.k / 100))}(${v.L})²/8 = ${g((v.w * (1 - r.k / 100) * v.L * v.L) / 8)} kN·m, and S = ${v.b}(${v.h})²/6 = ${g((v.b * v.h * v.h) / 6e6)} × 10⁶ mm³. f = ${say(r.s)} MPa. Load that was on the timber before the steel came stays on the timber, unless the floor is jacked up first.`,
  ],

  refs: ['Strength of materials: beams that act together without shear connection'],

  // Hand-solved: EI 1600 and 1152 kN m2: 58.1395%; 16 402.5/1 056 768 = 15.5214 mm; 8.476744/0.00096 = 8.82994 MPa.
  reference_instance: { vars: { E: 10, b: 100, h: 240, I: 8, L: 4.5, w: 8 }, answers: ['58.1', '15.5', '8.83'] },

  status: 'verified',
  bank_version: null,
};
