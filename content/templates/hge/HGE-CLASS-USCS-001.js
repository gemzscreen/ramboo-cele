// HGE-CLASS-USCS-001 — clean coarse soil in the Unified system: uniformity, curvature, permeability by Hazen’s formula.
// Situation. Original scenario and wording (ROADMAP §3).
import { gradationNumbers } from '../../../js/models/gradationNumbers.js';
import { figGrainSizes } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-CLASS-USCS-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.uscs',
  archetype: 'Clean coarse soil in the Unified system: uniformity, curvature, permeability by Hazen’s formula',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D10: { min: 0.12, max: 0.3, step: 0.02, unit: 'mm' },
    D30: { min: 0.4, max: 3, step: 0.1, unit: 'mm' },
    D60: { min: 1, max: 12, step: 0.2, unit: 'mm' },
    F4: { min: 34, max: 92, step: 1, unit: '%' },
    F200: { min: 1, max: 4, step: 1, unit: '%' },
    C: { min: 0.8, max: 1.4, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the share passing 4.75 mm agrees with D30 and D60', test: (v) => { const k = Math.log(v.D60 / 4.75); const high = v.D60 < 4.75; const x = high ? 60 - 18 * k : 60 - (30 * k) / Math.log(v.D60 / v.D30); return (high ? v.F4 > 61 : v.F4 < 60) && Math.abs(v.F4 - x) <= 6; } },
    { rule: 'sizes in order', test: (v) => v.D30 >= 1.8 * v.D10 && v.D60 >= 1.5 * v.D30 },
    { rule: 'curvature between 0.3 and 4, not on a limit', test: (v) => { const c = (v.D30 * v.D30) / (v.D10 * v.D60); return c >= 0.3 && c <= 4 && Math.abs(c - 1) >= 0.1 && Math.abs(c - 3) >= 0.15; } },
    { rule: 'uniformity not on a limit', test: (v) => Math.abs(v.D60 / v.D10 - 4) >= 0.2 && Math.abs(v.D60 / v.D10 - 6) >= 0.3 },
    { rule: 'the gravel share is not close to one half', test: (v) => Math.abs((100 * (100 - v.F4)) / (100 - v.F200) - 50) >= 1.5 },
  ],

  stem: 'A sieve analysis of a river deposit gives D₁₀ = {D10} mm, D₃₀ = {D30} mm and D₆₀ = {D60} mm. By weight, {F4}% passes the No. 4 sieve (4.75 mm) and {F200}% passes the No. 200 sieve (0.075 mm). The soil is to be classified in the Unified Soil Classification System. For a rough estimate of its permeability in cm/s, use Hazen’s formula with a coefficient of {C}, for sizes in millimeters.',

  figure: figGrainSizes,
  model: gradationNumbers,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of uniformity.',
      pick: 'Cu', unit: '', sig: 3,
      distractors: [
        { name: 'usedD30', value: (v, r) => v.D30 / v.D10 },
        { name: 'dividedByD30', value: (v, r) => v.D60 / v.D30 },
        { name: 'gaveCurvature', value: (v, r) => r.Cc },
        { name: 'usedDifference', value: (v, r) => (v.D60 - v.D10) / v.D30 },
        { name: 'subtractedOne', value: (v, r) => r.Cu - 1 },
        { name: 'addedD30', value: (v, r) => (v.D60 + v.D30) / v.D10 },
      ],
    },
    {
      ask: 'Determine the coefficient of curvature.',
      pick: 'Cc', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutTheSquare', value: (v, r) => v.D30 / (v.D10 * v.D60) },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.Cc },
        { name: 'gaveSquareRoot', value: (v, r) => Math.sqrt(r.Cc) },
        { name: 'usedD30OverD60', value: (v, r) => v.D30 / v.D60 },
      ],
    },
    {
      ask: 'Estimate the coefficient of permeability of the soil.',
      pick: 'k', unit: 'cm/s', sig: 3,
      distractors: [
        { name: 'leftOutTheSquare', value: (v, r) => v.C * v.D10 },
        { name: 'leftOutTheCoefficient', value: (v, r) => v.D10 * v.D10 },
        { name: 'tookSquareRoot', value: (v, r) => v.C * Math.sqrt(v.D10) },
        { name: 'squaredTheCoefficientToo', value: (v, r) => (v.C * v.D10) ** 2 },
        { name: 'dividedByCoefficient', value: (v, r) => (v.D10 * v.D10) / v.C },
        { name: 'doubledInsteadOfSquaring', value: (v, r) => v.C * 2 * v.D10 },
        { name: 'tookHalfOfTheCoefficient', value: (v, r) => r.k / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Uniformity: C<sub>u</sub> = D₆₀/D₁₀ = ${v.D60}/${v.D10} = ${f(r.Cu)}.`,
    `Curvature: C<sub>c</sub> = D₃₀²/(D₁₀D₆₀) = ${v.D30}²/(${v.D10} × ${v.D60}) = ${f(r.Cc)}.`,
    `Coarse fraction: 100 − ${v.F200} = ${100 - v.F200}%. Gravel: 100 − ${v.F4} = ${100 - v.F4}%. Share of the coarse fraction: ${100 - v.F4}/${100 - v.F200} = ${f(r.gravel)}%, ${r.isGravel ? 'more' : 'less'} than half, so the soil is a ${r.isGravel ? 'gravel' : 'sand'}.`,
    `Fines are below 5%, so the gradation decides. A well-graded ${r.isGravel ? 'gravel needs Cu ≥ 4' : 'sand needs Cu ≥ 6'} and 1 ≤ Cc ≤ 3. Here Cu is ${r.Cu >= (r.isGravel ? 4 : 6) ? 'enough' : 'too small'} and Cc is ${r.Cc >= 1 && r.Cc <= 3 ? 'within' : 'outside'} the range, so the symbol is ${r.symbol}.`,
    `Hazen’s formula: k = C(D₁₀)² = ${v.C}(${v.D10})² = ${f(r.k)} cm/s.`,
  ],

  refs: ['ASTM D2487 (Unified Soil Classification System): Cu = D60/D10, Cc = D30²/(D10D60)', 'Hazen’s formula for clean sands: k = C·D10², k in cm/s and D10 in mm'],

  // Hand-solved: Cu = 5.6/0.24 = 23.33; Cc = 1.96/1.344 = 1.4583; gravel 45/97 = 46.39%, SW; k = 1.2(0.24)² = 0.06912.
  reference_instance: { vars: { D10: 0.24, D30: 1.4, D60: 5.6, F4: 55, F200: 3, C: 1.2 }, answers: ['23.3', '1.46', '0.0691'] },

  status: 'verified',
  bank_version: null,
};
