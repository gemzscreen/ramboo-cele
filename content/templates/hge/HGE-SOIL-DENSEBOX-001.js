// HGE-SOIL-DENSEBOX-001 — shear box test on dense sand: friction angle at the peak, friction angle at the end, dilation angle.
// Situation. Original scenario and wording (ROADMAP §3).
import { denseSandBox } from '../../../js/models/denseSandBox.js';
import { figDenseSandBox } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-DENSEBOX-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Shear box test on dense sand: friction angle at the peak, friction angle at the end, dilation angle',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 360, max: 1080, step: 180, unit: 'N' },
    Tp: { min: 280, max: 1050, step: 10, unit: 'N' },
    Tr: { min: 200, max: 750, step: 10, unit: 'N' },
    dv: { min: 0.08, max: 0.22, step: 0.01, unit: 'mm' },
    dh: { min: 0.6, max: 1, step: 0.1, unit: 'mm' },
  },
  constraints: [
    { rule: 'a dense sand whose peak fits its dilation', test: (v) => { let r; try { r = denseSandBox(v); } catch { return false; } return r.fr >= 29 && r.fr <= 35 && r.fp >= 37 && r.fp <= 45 && r.y >= 6 && r.y <= 15 && Math.abs(r.fr + 0.8 * r.y - r.fp) <= 1.5; } },
  ],

  stem: 'Dense, dry sand is tested in a shear box that is 60 mm by 60 mm in plan. The load on the sample is {N} N, lid included. The shear force rises to a peak of {Tp} N and then falls to a steady {Tr} N. Near the peak the lid rises {dv} mm while the box travels {dh} mm. Neglect the change of the area.',

  figure: figDenseSandBox,
  model: denseSandBox,
  live: null,

  items: [
    {
      ask: 'Determine the friction angle at the peak.',
      pick: 'fp', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveEnd', value: (v, r) => r.fr },
        { name: 'usedSine', value: (v, r) => (Math.asin(Math.min(v.Tp / v.N, 0.999)) * 180) / Math.PI },
        { name: 'usedMean', value: (v, r) => (Math.atan((v.Tp + v.Tr) / (2 * v.N)) * 180) / Math.PI },
        { name: 'invertedForces', value: (v, r) => 90 - r.fp },
        { name: 'addedDilation', value: (v, r) => r.fp + r.y },
        { name: 'usedCircle', value: (v, r) => (Math.asin(v.Tp / (v.N + v.Tp)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fp) >= 1,
    },
    {
      ask: 'Determine the friction angle after a long travel, when the volume no longer changes.',
      pick: 'fr', unit: '°', sig: 3,
      distractors: [
        { name: 'gavePeak', value: (v, r) => r.fp },
        { name: 'usedLoss', value: (v, r) => (Math.atan((v.Tp - v.Tr) / v.N) * 180) / Math.PI },
        { name: 'usedSine', value: (v, r) => (Math.asin(v.Tr / v.N) * 180) / Math.PI },
        { name: 'usedRatioOfForces', value: (v, r) => (Math.atan(v.Tr / v.Tp) * 180) / Math.PI },
        { name: 'usedMean', value: (v, r) => (r.fp + r.fr) / 2 },
        { name: 'subtractedDilation', value: (v, r) => r.fr - r.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fr) >= 1,
    },
    {
      ask: 'Determine the dilation angle near the peak.',
      pick: 'y', unit: '°', sig: 3,
      distractors: [
        { name: 'differenceOfAngles', value: (v, r) => r.fp - r.fr },
        { name: 'doubledIt', value: (v, r) => 2 * r.y },
        { name: 'usedHalf', value: (v, r) => r.y / 2 },
        { name: 'usedLossOfForce', value: (v, r) => (Math.atan((v.Tp - v.Tr) / v.N) * 180) / Math.PI },
        { name: 'invertedTravel', value: (v, r) => 90 - r.y },
        { name: 'usedFrictionOfEnd', value: (v, r) => r.fr / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.5,
    },
  ],

  solution: (v, r) => [
    `The area is the same for both forces, so tan φ = T/N at the peak: ${v.Tp}/${v.N} = ${g(v.Tp / v.N)}, φ = ${say(r.fp)}°. The normal stress is ${v.N}/(60 × 60) = ${g(v.N / 3600)} MPa = ${g(r.s)} kPa.`,
    `At the end: tan φ = ${v.Tr}/${v.N} = ${g(v.Tr / v.N)}, φ = ${say(r.fr)}°. This is the critical-state angle.`,
    `tan ψ = ${v.dv}/${v.dh} = ${g(v.dv / v.dh)}, ψ = ${say(r.y)}°. Dense grains must climb over each other, and this gives the extra strength at the peak. When the climbing ends, the extra strength is gone.`,
  ],

  refs: ['Soil mechanics: direct shear test, dilation of dense sand'],

  // Hand-solved: 41.0; 32.2; 10.6.
  reference_instance: { vars: { N: 540, Tp: 470, Tr: 340, dv: 0.15, dh: 0.8 }, answers: ['41.0', '32.2', '10.6'] },

  status: 'verified',
  bank_version: null,
};
