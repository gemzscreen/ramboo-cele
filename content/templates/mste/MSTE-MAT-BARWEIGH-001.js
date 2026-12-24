// MSTE-MAT-BARWEIGH-001 — deformed bar: yield strength with the area found by weighing.
// Single item. Original scenario and wording (ROADMAP §3).
import { barByWeight } from '../../../js/models/barByWeight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-BARWEIGH-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Deformed bar: yield strength with the area found by weighing',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 0.5, max: 2.5, step: 0.01, unit: 'kg' },
    L: { min: 400, max: 600, step: 10, unit: 'mm' },
    F: { min: 50, max: 300, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'a usual bar and a usual steel', test: (v) => { let r; try { r = barByWeight(v); } catch { return false; } return [12, 16, 20, 25, 28].some((d) => Math.abs(r.d / d - 1) <= 0.02) && r.f >= 280 && r.f <= 560; } },
  ],

  stem: 'The ribs of a deformed bar make its cross section hard to measure, so a laboratory weighs it. A test piece {L} mm long has a mass of {m} kg. In the tension test it yields at a load of {F} kN. Take the density of steel as 7850 kg/m³.',

  figure: null,
  model: barByWeight,
  live: null,

  items: [
    {
      ask: 'Determine the yield strength based on the mean area of this piece.',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'squareOnDiameter', value: (v, r) => (1000 * v.F) / (r.d * r.d) },
        { name: 'usedOneMetre', value: (v, r) => (1e6 * v.F) / (r.A * v.L) },
        { name: 'usedCircumference', value: (v, r) => (1000 * v.F) / (Math.PI * r.d * 10) },
        { name: 'dividedByFactor', value: (v, r) => r.f / 1.15 },
        { name: 'addedOverstrength', value: (v, r) => 1.25 * r.f },
        { name: 'usedShear', value: (v, r) => 0.6 * r.f },
        { name: 'halfTheArea', value: (v, r) => 2 * r.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `Volume: ${v.m}/7850 = ${g((1e6 * v.m) / 7850)} × 10⁻⁶ m³.`,
    `Mean area: ${g((1e9 * v.m) / 7850)}/${v.L} = ${g(r.A)} mm², the same as a plain bar of ${g(r.d)} mm.`,
    `Yield strength: ${1000 * v.F}/${g(r.A)} = ${say(r.f)} MPa. Reports often use the nominal area of the bar instead, which gives a slightly different value.`,
  ],

  refs: ['Construction materials: tension test of reinforcing bars'],

  // Hand-solved: 84 000/200 = 420.
  reference_instance: { vars: { m: 0.785, L: 500, F: 84 }, answers: ['420'] },

  status: 'verified',
  bank_version: null,
};
