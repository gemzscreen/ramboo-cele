// PSAD-STEEL-BASE-001 — column base plate: least area for bearing, pressure under the plate, thickness.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnBasePlate } from '../../../js/models/columnBasePlate.js';
import { figBasePlate } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BASE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Column base plate: least area for bearing, pressure under the plate, thickness',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Pu: { min: 800, max: 2000, step: 50, unit: 'kN' },
    d: { min: 200, max: 300, step: 10, unit: 'mm' },
    bf: { min: 200, max: 300, step: 10, unit: 'mm' },
    N: { min: 350, max: 500, step: 25, unit: 'mm' },
    B: { min: 350, max: 500, step: 25, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the plate is large enough for bearing, with little to spare', test: (v) => { const need = (v.Pu * 1000) / (0.65 * 0.85 * v.fc); return v.N * v.B >= 1.05 * need && v.N * v.B <= 2 * need; } },
    { rule: 'the two projections differ by 12% or more', test: (v) => { const m = v.N - 0.95 * v.d; const n = v.B - 0.8 * v.bf; return Math.max(m, n) >= 1.12 * Math.min(m, n) && Math.min(m, n) >= 90; } },
    { rule: 'the flange is no wider than the column is deep', test: (v) => v.bf <= v.d },
  ],

  stem: 'A wide-flange column with a depth d = {d} mm and a flange width b<sub>f</sub> = {bf} mm brings a factored axial load of {Pu} kN to a steel base plate. The plate measures N = {N} mm along the depth of the column and B = {B} mm along the flanges. It has F<sub>y</sub> = 248 MPa. The concrete below has the same area as the plate and a strength of {fc} MPa. Use φ<sub>c</sub> = 0.65 for bearing and φ<sub>b</sub> = 0.90 for bending. For the projections of the plate use m = (N − 0.95d)/2 and n = (B − 0.80b<sub>f</sub>)/2, and neglect bending between the flanges.',

  figure: figBasePlate,
  model: columnBasePlate,
  live: null,

  items: [
    {
      ask: 'Determine the least plate area that the bearing strength of the concrete allows.',
      pick: 'A1', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutStrengthFactor', value: (v, r) => 0.65 * r.A1 },
        { name: 'leftOutEightyFivePercent', value: (v, r) => 0.85 * r.A1 },
        { name: 'doubledTheBearingStrength', value: (v, r) => r.A1 / 2 },
        { name: 'usedNinetyPercent', value: (v, r) => (0.65 / 0.9) * r.A1 },
        { name: 'usedSixtyPercent', value: (v, r) => (0.65 / 0.6) * r.A1 },
      ],
    },
    {
      ask: 'Determine the uniform pressure of the plate on the concrete under the factored load.',
      pick: 'fp', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveBearingStrength', value: (v, r) => 0.65 * 0.85 * v.fc },
        { name: 'usedColumnArea', value: (v, r) => (v.Pu * 1000) / (v.d * v.bf) },
        { name: 'dividedByStrengthFactor', value: (v, r) => r.fp / 0.65 },
        { name: 'gaveNominalBearing', value: (v, r) => 0.85 * v.fc },
        { name: 'usedBearingFactor', value: (v, r) => 0.65 * r.fp },
      ],
    },
    {
      ask: 'Determine the least thickness of the plate for bending.',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedSmallerProjection', value: (v, r) => (Math.min(r.m, r.n) * r.t) / r.l },
        { name: 'leftOutTwo', value: (v, r) => r.t / Math.SQRT2 },
        { name: 'usedElasticStrength', value: (v, r) => r.l * Math.sqrt((3 * r.fp) / (0.9 * 248)) },
        { name: 'usedBearingFactor', value: (v, r) => r.l * Math.sqrt((2 * r.fp) / (0.65 * 248)) },
        { name: 'usedWholeOverhang', value: (v, r) => 2 * r.t },
      ],
    },
  ],

  solution: (v, r) => [
    `Bearing: φ<sub>c</sub>(0.85f′<sub>c</sub>)A₁ = P<sub>u</sub>, so A₁ = ${v.Pu}(10³)/[0.65(0.85)(${v.fc})] = ${say(r.A1)} mm². The plate has ${v.N * v.B} mm², which is enough.`,
    `Pressure: ${v.Pu}(10³)/(${v.N} × ${v.B}) = ${say(r.fp)} MPa.`,
    `Projections: m = [${v.N} − 0.95(${v.d})]/2 = ${g(r.m)} mm and n = [${v.B} − 0.80(${v.bf})]/2 = ${g(r.n)} mm. The larger governs: ${g(r.l)} mm.`,
    `Thickness: a strip 1 mm wide has M<sub>u</sub> = f<sub>p</sub>l²/2 and φM<sub>p</sub> = 0.90F<sub>y</sub>t²/4. Then t = l√[2f<sub>p</sub>/(0.90F<sub>y</sub>)] = ${g(r.l)}√[2(${g(r.fp)})/(0.90 × 248)] = ${say(r.t)} mm.`,
  ],

  refs: ['NSCP 2015 Section 510.8 — column bases and bearing on concrete', 'Plate bending on a cantilever strip, plastic strength Fy·t²/4'],

  // Hand-solved: 1200/(0.5525 × 21) → 103,430 mm²; 1.2e6/160,000 = 7.5; m = 81.25, n = 100; 100√(15/223.2) = 25.9.
  reference_instance: { vars: { Pu: 1200, d: 250, bf: 250, N: 400, B: 400, fc: 21 }, answers: ['103000', '7.50', '25.9'] },

  status: 'verified',
  bank_version: null,
};
