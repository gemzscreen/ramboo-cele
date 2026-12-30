// PSAD-CMT-DIAGONAL-001 — masonry panel pressed on its diagonal: shear strength, shear strain, modulus of rigidity.
// Situation. Original scenario and wording (ROADMAP §3).
import { diagonalPanel } from '../../../js/models/diagonalPanel.js';
import { figDiagonalPanel } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-DIAGONAL-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.masonry-testing',
  archetype: 'Masonry panel pressed on its diagonal: shear strength, shear strain, modulus of rigidity',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 60, max: 400, step: 10, unit: 'kN' },
    s: { min: 1200, max: 1200, step: 100, unit: 'mm' },
    t: { min: 100, max: 200, step: 50, unit: 'mm' },
    n: { min: 48, max: 75, step: 1, unit: '%' },
    P1: { min: 20, max: 160, step: 10, unit: 'kN' },
    dV: { min: 0.08, max: 0.4, step: 0.02, unit: 'mm' },
    dH: { min: 0.04, max: 0.3, step: 0.02, unit: 'mm' },
    g: { min: 600, max: 1000, step: 100, unit: 'mm' },
  },
  constraints: [
    { rule: 'the strength is 0.6 to 2.5 MPa', test: (v) => { let r; try { r = diagonalPanel(v); } catch { return false; } return r.S >= 0.6 && r.S <= 2.5; } },
    { rule: 'the reading is at 25 to 50% of the failure load', test: (v) => v.P1 >= 0.25 * v.P && v.P1 <= 0.5 * v.P },
    { rule: 'the wall shortens more than it lengthens', test: (v) => v.dV >= 1.2 * v.dH },
    { rule: 'the modulus of rigidity is 800 to 4000 MPa', test: (v) => { let r; try { r = diagonalPanel(v); } catch { return false; } return r.G >= 800 && r.G <= 4000; } },
  ],

  stem: 'A square panel of hollow blocks, {s:comma} mm on each side and {t} mm thick, is set on one corner and pressed along its vertical diagonal until it splits at {P} kN. The solid part of the panel is {n}% of its gross area. Earlier, at a load of {P1} kN, a vertical gauge on the panel had shortened by {dV} mm and a horizontal gauge had lengthened by {dH} mm. Each gauge is {g:comma} mm long. In this test the shear stress is taken as 0.707P/A, with A the net area of a section parallel to one side.',

  figure: figDiagonalPanel,
  model: diagonalPanel,
  live: null,

  items: [
    {
      ask: 'Determine the shear strength of the masonry on the net area.',
      pick: 'S', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedGrossArea', value: (v, r) => (r.S * v.n) / 100 },
        { name: 'leftOutFactor', value: (v, r) => r.S / 0.707 },
        { name: 'tookHalfOfForce', value: (v, r) => (0.5 * r.S) / 0.707 },
        { name: 'usedHollowPart', value: (v, r) => (r.S * v.n) / (100 - v.n) },
        { name: 'usedGrossAreaWithoutFactor', value: (v, r) => (1000 * v.P) / (v.s * v.t) },
      ],
    },
    {
      ask: 'Determine the shear strain at the load of {P1} kN.',
      pick: 'strain', unit: '× 10⁻⁶', sig: 3,
      distractors: [
        { name: 'usedShorteningOnly', value: (v, r) => (1e6 * v.dV) / v.g },
        { name: 'usedLengtheningOnly', value: (v, r) => (1e6 * v.dH) / v.g },
        { name: 'subtractedReadings', value: (v, r) => (1e6 * (v.dV - v.dH)) / v.g },
        { name: 'tookMean', value: (v, r) => r.strain / 2 },
        { name: 'usedSideOfPanel', value: (v, r) => (1e6 * (v.dV + v.dH)) / v.s },
        { name: 'usedDiagonalOfPanel', value: (v, r) => (1e6 * (v.dV + v.dH)) / (v.s * Math.SQRT2) },
        { name: 'doubledStrain', value: (v, r) => 2 * r.strain },
      ],
      valid: (x) => x > 20,
    },
    {
      ask: 'Determine the modulus of rigidity of the masonry from this reading.',
      pick: 'G', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedFailureLoad', value: (v, r) => (r.G * v.P) / v.P1 },
        { name: 'usedGrossArea', value: (v, r) => (r.G * v.n) / 100 },
        { name: 'leftOutFactor', value: (v, r) => r.G / 0.707 },
        { name: 'usedMeanStrain', value: (v, r) => 2 * r.G },
        { name: 'usedShorteningOnly', value: (v, r) => (r.G * (v.dV + v.dH)) / v.dV },
        { name: 'tookHalf', value: (v, r) => r.G / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Net area: ${v.s}(${v.t})(${v.n / 100}) = ${g(r.A)} mm².`,
    `Shear strength: 0.707(${g(1000 * v.P)})/${g(r.A)} = ${say(r.S)} MPa.`,
    `The angle between the sides changes by the sum of the two strains: (${v.dV} + ${v.dH})/${v.g} = ${g(r.strain)} × 10⁻⁶, or ${say(r.strain).split(' say ').pop()} × 10⁻⁶.`,
    `Stress at ${v.P1} kN: 0.707(${g(1000 * v.P1)})/${g(r.A)} = ${g(r.S1)} MPa. G = ${g(r.S1)}/(${g(r.strain)} × 10⁻⁶) = ${say(r.G)} MPa.`,
  ],

  refs: ['Materials testing: diagonal compression of masonry panels (method of ASTM E519)'],

  // Hand-solved: A = 1200(150)(0.5) = 90,000; 0.707(200,000)/90,000 = 1.57; 0.32/800 = 400; 0.5499/0.0004 = 1370.
  reference_instance: { vars: { P: 200, s: 1200, t: 150, n: 50, P1: 70, dV: 0.2, dH: 0.12, g: 800 }, answers: ['1.57', '400', '1370'] },

  status: 'verified',
  bank_version: null,
};
