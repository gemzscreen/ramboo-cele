// HGE-SOIL-CLOSEDDRAIN-001 — clay sheared with the drain closed, pore pressure coefficient known: added stress at failure, pore pressure, effective stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { closedDrain } from '../../../js/models/closedDrain.js';
import { figClosedDrain } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-CLOSEDDRAIN-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Clay sheared with the drain closed, pore pressure coefficient known: added stress at failure, pore pressure, effective stress',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 80, max: 400, step: 10, unit: 'kPa' },
    f: { min: 20, max: 32, step: 1, unit: '°' },
    A: { min: 0.6, max: 1.1, step: 0.05, unit: '' },
  },
  constraints: [
  ],

  stem: 'A normally consolidated clay has no effective cohesion and an effective friction angle of {f}°. A sample is first consolidated under a cell pressure of {s} kPa until its pore pressure is zero. Then the drain is closed and the axial stress is raised until the sample fails. At failure the pore pressure is {A} times the added axial stress q.',

  figure: figClosedDrain,
  model: closedDrain,
  live: null,

  items: [
    {
      ask: 'Determine the added axial stress q at failure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'drained', value: (v, r) => (2 * v.s * r.k) / (1 - r.k) },
        { name: 'strength', value: (v, r) => r.q / 2 },
        { name: 'noAxial', value: (v, r) => (2 * v.s * r.k) / (1 + 2 * v.A * r.k) },
        { name: 'fullPorePressure', value: (v, r) => (2 * v.s * r.k) / (1 + r.k) },
        { name: 'tangent', value: (v, r) => 2 * v.s * Math.tan((v.f * Math.PI) / 180) },
        { name: 'coefficientOnce', value: (v, r) => (2 * v.s * r.k) / (1 - r.k + v.A * r.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the pore pressure at failure.',
      pick: 'u', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'drainedStress', value: (v, r) => v.A * ((2 * v.s * r.k) / (1 - r.k)) },
        { name: 'halfStress', value: (v, r) => r.u / 2 },
        { name: 'ofCellPressure', value: (v, r) => v.A * v.s },
        { name: 'stressLeft', value: (v, r) => r.e3 },
        { name: 'allStress', value: (v, r) => r.q },
        { name: 'third', value: (v, r) => r.q / 3 },
        { name: 'coefficientOnce', value: (v, r) => v.A * ((2 * v.s * r.k) / (1 - r.k + v.A * r.k)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
    {
      ask: 'Determine the effective axial stress at failure.',
      pick: 'e1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'total', value: (v, r) => v.s + r.q },
        { name: 'sideStress', value: (v, r) => r.e3 },
        { name: 'drained', value: (v, r) => (v.s * (1 + r.k)) / (1 - r.k) },
        { name: 'poreAdded', value: (v, r) => v.s + r.q + r.u },
        { name: 'stressLessPore', value: (v, r) => Math.abs(r.q - r.u) },
        { name: 'cellPressure', value: (v, r) => v.s },
        { name: 'poreTwice', value: (v, r) => Math.abs(v.s + r.q - 2 * r.u) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e1) >= 0.03 * r.e1,
    },
  ],

  solution: (v, r) => [
    `Effective side stress at failure: σ<sub>3</sub>′ = ${v.s} − ${v.A}q. Failure without cohesion: q/2 = (σ<sub>3</sub>′ + q/2) sin φ′, with sin ${v.f}° = ${g(r.k)}. So q = 2(${v.s})(${g(r.k)})/[1 − ${g(r.k)} + 2(${v.A})(${g(r.k)})] = ${say(r.q)} kPa.`,
    `u = ${v.A}(${g(r.q)}) = ${say(r.u)} kPa.`,
    `σ<sub>1</sub>′ = ${v.s} + ${g(r.q)} − ${g(r.u)} = ${say(r.e1)} kPa, and σ<sub>3</sub>′ = ${g(r.e3)} kPa. The undrained shear strength is q/2 = ${g(r.c)} kPa. With the drain open the clay would have taken q = ${g((2 * v.s * r.k) / (1 - r.k))} kPa. So a soft clay is weakest right after a fast load.`,
  ],

  refs: ['Soil strength: consolidated-undrained triaxial test, pore pressure coefficient'],

  // Hand-solved: 200 kPa, 30 degrees, 0.75: 160; 120; 240.
  reference_instance: { vars: { s: 200, f: 30, A: 0.75 }, answers: ['160', '120', '240'] },

  status: 'verified',
  bank_version: null,
};
