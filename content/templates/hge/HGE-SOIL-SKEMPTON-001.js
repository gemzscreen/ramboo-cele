// HGE-SOIL-SKEMPTON-001 — triaxial sample with closed drains: coefficient B, pore pressure under a higher cell pressure, effective stress when the sample is sheared.
// Situation. Original scenario and wording (ROADMAP §3).
import { skemptonPore } from '../../../js/models/skemptonPore.js';
import { figSkempton } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SKEMPTON-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Triaxial sample with closed drains: coefficient B, pore pressure under a higher cell pressure, effective stress when the sample is sheared',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 50, max: 100, step: 10, unit: 'kPa' },
    u: { min: 40, max: 98, step: 1, unit: 'kPa' },
    t: { min: 100, max: 300, step: 10, unit: 'kPa' },
    q: { min: 60, max: 300, step: 10, unit: 'kPa' },
    A: { min: 0.2, max: 0.9, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a sample with little air', test: (v) => { let r; try { r = skemptonPore(v); } catch { return false; } return r.B >= 0.8 && r.B <= 0.98; } },
    { rule: 'a friction angle of a clay', test: (v) => { let r; try { r = skemptonPore(v); } catch { return false; } return v.q >= 0.3 * (v.q + 2 * r.e) && v.q <= 0.58 * (v.q + 2 * r.e); } },
    { rule: 'stress left between the grains', test: (v) => { let r; try { r = skemptonPore(v); } catch { return false; } return r.e >= 15; } },
  ],

  stem: 'A clay sample is in the triaxial cell under a cell pressure of {t} kPa, and its pore pressure is zero after full drainage. The drains are closed. To check for air, the cell pressure is raised by {s} kPa, and the pore pressure rises by {u} kPa. The higher cell pressure is kept and the drains stay closed. Then the piston presses the sample until it fails at a deviator stress of {q} kPa. The pore pressure coefficient A at failure is {A}, used in Δu = B[Δσ₃ + A(Δσ₁ − Δσ₃)].',

  figure: figSkempton,
  model: skemptonPore,
  live: null,

  items: [
    {
      ask: 'What is the coefficient B?',
      pick: 'B', unit: '', sig: 3,
      distractors: [
        { name: 'turnedAround', value: (v, r) => v.s / v.u },
        { name: 'withOldCell', value: (v, r) => (v.t + v.u) / (v.t + v.s) },
        { name: 'partOfCell', value: (v, r) => v.u / v.t },
        { name: 'missingPart', value: (v, r) => 1 - r.B },
        { name: 'squared', value: (v, r) => r.B * r.B },
        { name: 'half', value: (v, r) => r.B / 2 },
        { name: 'ofTheSum', value: (v, r) => v.u / (v.s + v.u) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'What is the pore pressure when the sample fails?',
      pick: 'w', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'firstRiseLeftOut', value: (v, r) => r.B * v.A * v.q },
        { name: 'noB', value: (v, r) => v.s + v.A * v.q },
        { name: 'noA', value: (v, r) => v.u + r.B * v.q },
        { name: 'noBOnShear', value: (v, r) => v.u + v.A * v.q },
        { name: 'cellForRise', value: (v, r) => r.B * (v.t + v.A * v.q) },
        { name: 'halved', value: (v, r) => r.w / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
    {
      ask: 'What is the effective minor principal stress at failure?',
      pick: 'e', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'oldCell', value: (v, r) => v.t - r.w },
        { name: 'totalStress', value: (v, r) => v.t + v.s },
        { name: 'added', value: (v, r) => v.t + v.s + r.w },
        { name: 'firstRiseOnly', value: (v, r) => v.t + v.s - v.u },
        { name: 'shearLeftOut', value: (v, r) => v.t },
        { name: 'majorStress', value: (v, r) => v.t + v.s + v.q - r.w },
        { name: 'half', value: (v, r) => r.e / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
  ],

  solution: (v, r) => [
    `Only the cell pressure changed in this step: B = Δu/Δσ₃ = ${v.u}/${v.s} = ${say(r.B)}. Water alone would give 1. Some air is left in the sample. Air is easy to squeeze, so the pore pressure rises by less than the cell pressure.`,
    `The shear adds B·A·Δσ<sub>d</sub> = ${g(r.B)}(${v.A})(${v.q}) = ${g(r.B * v.A * v.q)} kPa. With the first rise: ${v.u} + ${g(r.B * v.A * v.q)} = ${say(r.w)} kPa.`,
    `The cell pressure is now ${v.t} + ${v.s} = ${v.t + v.s} kPa. σ′₃ = ${v.t + v.s} − ${g(r.w)} = ${say(r.e)} kPa. Many laboratories want a B of at least 0.95 before the test goes on. They reach it with a back pressure that presses the air into solution.`,
  ],

  refs: ['Soil mechanics: pore pressure coefficients A and B'],

  // Hand-solved: 0.9; 0.9(60 + 108) = 151.2; 260 - 151.2.
  reference_instance: { vars: { s: 60, u: 54, t: 200, q: 180, A: 0.6 }, answers: ['0.900', '151', '109'] },

  status: 'verified',
  bank_version: null,
};
