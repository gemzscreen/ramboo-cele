// MSTE-MAT-COUPON-001 — modulus of elasticity from a steel tension test.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { couponModulus } from '../../../js/models/couponModulus.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-MAT-COUPON-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Tension test of a steel coupon: modulus of elasticity from one elastic reading',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    d: { min: 10, max: 20, step: 1, unit: 'mm' },
    P: { min: 8, max: 60, step: 1, unit: 'kN' },
    G: { min: 50, max: 200, step: 50, unit: 'mm' },
    u: { min: 20, max: 200, step: 1, unit: '×10⁻³ mm' },
  },
  constraints: [
    { rule: 'stress between 80 and 220 MPa', test: (v) => { const s = couponModulus(v).stress; return s >= 80 && s <= 220; } },
    { rule: 'modulus between 185 and 215 GPa', test: (v) => { const E = couponModulus(v).E; return E >= 185 && E <= 215; } },
  ],

  stem: 'A round steel coupon {d} mm in diameter is pulled in a testing machine. While the steel is still elastic, a load of {P} kN stretches a gauge length of {G} mm by {u} × 10⁻³ mm.',

  figure: null,
  model: couponModulus,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of elasticity of the steel.',
      pick: 'E', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'usedDiameterAsRadius', value: (v, r) => r.E / 4 },
        { name: 'usedSquareArea', value: (v, r) => (r.E * Math.PI) / 4 },
        { name: 'usedHalfTheArea', value: (v, r) => 2 * r.E },
        { name: 'halvedTheStress', value: (v, r) => r.E / 2 },
        { name: 'forgotPi', value: (v, r) => r.E * Math.PI / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area: π(${v.d})²/4 = ${g(r.area)} mm². Stress: ${v.P}(1000)/${g(r.area)} = ${g(r.stress)} MPa.`,
    `Strain: ${v.u / 1000}/${v.G} = ${(r.strain * 1000).toPrecision(4)} × 10⁻³.`,
    `E = stress/strain = ${g(r.stress)}/(${(r.strain * 1000).toPrecision(4)} × 10⁻³) = ${f(r.E * 1000)} MPa = ${f(r.E)} GPa.`,
  ],

  refs: ['Materials: modulus of elasticity E = σ/ε in the elastic range'],

  // Hand-solved: area 113.097; stress 176.84; strain 0.00088; E = 200.95 GPa.
  reference_instance: { vars: { d: 12, P: 20, G: 50, u: 44 }, answers: ['201'] },

  status: 'verified',
  bank_version: null,
};
