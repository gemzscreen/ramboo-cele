// HGE-SOIL-VANE-001 — field vane test: undrained strength, sensitivity, strength for design.
// Situation. Original scenario and wording (ROADMAP §3).
import { vaneShear } from '../../../js/models/vaneShear.js';
import { figVane } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-VANE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Field vane test: undrained strength, sensitivity, strength for design',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 55, max: 75, step: 10, unit: 'mm' },
    T: { min: 15, max: 80, step: 1, unit: 'N·m' },
    Tr: { min: 3, max: 20, step: 1, unit: 'N·m' },
    PI: { min: 25, max: 70, step: 5, unit: '' },
  },
  constraints: [
    { rule: 'strength from 20 to 90 kPa', test: (v) => { if (v.Tr > v.T) return false; const s = vaneShear(v).su; return s >= 20 && s <= 90; } },
    { rule: 'sensitivity from 2.5 to 8', test: (v) => v.T >= 2.5 * v.Tr && v.T <= 8 * v.Tr },
  ],

  stem: 'A vane {d} mm in diameter and twice as high is pushed into saturated clay and turned. The clay fails at a torque of {T} N·m. After the vane is spun quickly to remold the clay, the torque is {Tr} N·m. Take the shear stress as uniform on the side and on both ends of the cylinder that the vane cuts. The plasticity index of the clay is {PI}. For design, multiply the measured strength by Bjerrum’s factor, 1.7 − 0.54 log PI.',

  figure: figVane,
  model: vaneShear,
  live: null,

  items: [
    {
      ask: 'Determine the undrained shear strength from the test.',
      pick: 'su', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutEnds', value: (v, r) => (7 / 6) * r.su },
        { name: 'usedRadiusForDiameter', value: (v, r) => 8 * r.su },
        { name: 'countedOneEnd', value: (v, r) => (r.su * 7) / 6.5 },
        { name: 'usedSquareVane', value: (v, r) => (r.su * (7 / 6)) / (1 / 2 + 1 / 6) },
        { name: 'usedHalfTorque', value: (v, r) => r.su / 2 },
      ],
    },
    {
      ask: 'Determine the sensitivity of the clay.',
      pick: 'sensitivity', unit: '', sig: 3,
      distractors: [
        { name: 'invertedTheRatio', value: (v, r) => v.Tr / v.T },
        { name: 'usedLossOfTorque', value: (v, r) => v.T / (v.T - v.Tr) },
        { name: 'usedLossOverRemolded', value: (v, r) => (v.T - v.Tr) / v.Tr },
        { name: 'addedTorques', value: (v, r) => (v.T + v.Tr) / v.Tr },
      ],
    },
    {
      ask: 'Determine the undrained strength to use in design.',
      pick: 'design', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutCorrection', value: (v, r) => r.su },
        { name: 'dividedByFactor', value: (v, r) => r.su / r.mu },
        { name: 'usedRemoldedStrength', value: (v, r) => (r.mu * r.su * v.Tr) / v.T },
        { name: 'usedNaturalLog', value: (v, r) => Math.abs(1.7 - 0.54 * Math.log(v.PI)) * r.su },
        { name: 'usedUnconfinedStrength', value: (v, r) => 2 * r.design },
      ],
    },
  ],

  solution: (v, r) => [
    `Torque: T = s<sub>u</sub>π(d²h/2 + d³/6). With h = 2d the term in brackets is (7/6)d³, so the factor is π(7/6)(${v.d / 1000})³ = ${g(1000 * r.K)} × 10⁻³ m³.`,
    `Strength: s<sub>u</sub> = ${v.T}/(${g(1000 * r.K)} × 10⁻³) = ${g(1000 * r.su)} Pa, or ${formatSig(r.su, 3)} kPa.`,
    `Sensitivity: ${v.T}/${v.Tr} = ${say(r.sensitivity)}.`,
    `Factor: 1.7 − 0.54 log ${v.PI} = ${g(r.mu)}. Strength for design: ${g(r.mu)}(${g(r.su)}) = ${say(r.design)} kPa.`,
  ],

  refs: ['Vane shear test: T = π·su·(d²h/2 + d³/6)', 'Bjerrum’s correction of vane strength'],

  // Hand-solved: K = π(7/6)(0.065)³ = 0.0010066; 40/0.0010066 = 39.74 kPa; 40/8 = 5; 0.8349(39.74) = 33.18.
  reference_instance: { vars: { d: 65, T: 40, Tr: 8, PI: 40 }, answers: ['39.7', '5.00', '33.2'] },

  status: 'verified',
  bank_version: null,
};
