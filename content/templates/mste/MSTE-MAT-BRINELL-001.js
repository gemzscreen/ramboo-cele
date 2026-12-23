// MSTE-MAT-BRINELL-001 — tensile strength of steel from a Brinell test.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { brinellSteel } from '../../../js/models/brinellSteel.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-MAT-BRINELL-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Brinell hardness test of steel and its approximate tensile strength',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 1500, max: 3000, step: 1500, unit: 'kgf' },
    d: { min: 2.9, max: 5.6, step: 0.1, unit: 'mm' },
  },
  constraints: [
    { rule: 'hardness of structural steels, 110 to 220', test: (v) => { const x = brinellSteel(v).HB; return x >= 110 && x <= 220; } },
  ],

  stem: 'A Brinell test presses a 10 mm steel ball into a plate with a load of {P} kgf. The dent is {d} mm in diameter. The hardness number is the load in kgf divided by the curved surface area of the dent in mm², and the tensile strength of steel in MPa is about 3.45 times this number.',

  figure: null,
  model: brinellSteel,
  live: null,

  items: [
    {
      ask: 'Estimate the tensile strength of the plate.',
      pick: 'Fu', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedFlatAreaOfTheDent', value: (v, r) => (3.45 * v.P) / ((Math.PI * v.d * v.d) / 4) },
        { name: 'usedSectionOfTheBall', value: (v, r) => (3.45 * v.P) / (25 * Math.PI) },
        { name: 'gaveTheHardnessNumber', value: (v, r) => r.HB },
        { name: 'tookDepthTwiceTooLarge', value: (v, r) => r.Fu / 2 },
        { name: 'usedSurfaceOfASphereOfDiameterD', value: (v, r) => (3.45 * v.P) / (Math.PI * v.d * v.d) },
      ],
    },
  ],

  solution: (v, r) => [
    `Depth of the dent: h = [10 − √(10² − ${v.d}²)]/2 = ${g(r.h)} mm.`,
    `Curved area of a spherical cap: πDh = π(10)(${g(r.h)}) = ${g(r.area)} mm².`,
    `Hardness: HB = ${v.P}/${g(r.area)} = ${g(r.HB)}. Tensile strength ≈ 3.45(${g(r.HB)}) = ${say(r.Fu)} MPa.`,
  ],

  refs: ['Brinell hardness: HB = 2P/[πD(D − √(D² − d²))]'],

  // Hand-solved: h = (10 - 8.6603)/2 = 0.66987; area 21.045; HB 142.55; 491.8.
  reference_instance: { vars: { P: 3000, d: 5 }, answers: ['492'] },

  status: 'verified',
  bank_version: null,
};
