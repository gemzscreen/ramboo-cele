// PSAD-SOM-GEARSHAFT-001 — stepped shaft with two gears: shear stress in both parts, twist of the far end.
// Situation. Original scenario and wording (ROADMAP §3).
import { gearShaft } from '../../../js/models/gearShaft.js';
import { figGearShaft } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-GEARSHAFT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Stepped shaft with two gears: shear stress in both parts, twist of the far end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T1: { min: 300, max: 1800, step: 50, unit: 'N·m' },
    T2: { min: 200, max: 1400, step: 50, unit: 'N·m' },
    D1: { min: 45, max: 80, step: 5, unit: 'mm' },
    D2: { min: 30, max: 60, step: 5, unit: 'mm' },
    L1: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
    L2: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the second part is thinner', test: (v) => v.D2 <= v.D1 - 10 },
    { rule: 'stresses of a real shaft', test: (v) => { let r; try { r = gearShaft(v); } catch { return false; } return r.a >= 25 && r.a <= 85 && r.b >= 25 && r.b <= 85; } },
    { rule: 'the two gears take different torques', test: (v) => Math.abs(v.T1 - v.T2) >= 100 },
  ],

  stem: 'A motor turns the left end of a solid steel shaft at a steady speed. The first part of the shaft is {D1} mm in diameter and {L1} m long and ends at gear 1, which takes a torque of {T1} N·m for a concrete mixer. The second part is {D2} mm in diameter and {L2} m long and ends at gear 2, which takes {T2} N·m for a conveyor. G = 80 GPa. Neglect friction in the bearings and the stress peaks at the step.',

  figure: figGearShaft,
  model: gearShaft,
  live: null,

  items: [
    {
      ask: 'Determine the largest shear stress in the first part.',
      pick: 'a', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gear1Only', value: (v, r) => (16000 * v.T1) / (Math.PI * v.D1 ** 3) },
        { name: 'gear2Only', value: (v, r) => (16000 * v.T2) / (Math.PI * v.D1 ** 3) },
        { name: 'difference', value: (v, r) => (16000 * Math.abs(v.T1 - v.T2)) / (Math.PI * v.D1 ** 3) },
        { name: 'bendingFormula', value: (v, r) => 2 * r.a },
        { name: 'diameterAsRadius', value: (v, r) => r.a / 4 },
        { name: 'thinPart', value: (v, r) => (16000 * r.T) / (Math.PI * v.D2 ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'Determine the largest shear stress in the second part.',
      pick: 'b', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'allTorque', value: (v, r) => (16000 * r.T) / (Math.PI * v.D2 ** 3) },
        { name: 'gear1Only', value: (v, r) => (16000 * v.T1) / (Math.PI * v.D2 ** 3) },
        { name: 'thickPart', value: (v, r) => (16000 * v.T2) / (Math.PI * v.D1 ** 3) },
        { name: 'bendingFormula', value: (v, r) => 2 * r.b },
        { name: 'half', value: (v, r) => r.b / 2 },
        { name: 'firstPart', value: (v, r) => r.a },
        { name: 'meanTorque', value: (v, r) => (8000 * r.T) / (Math.PI * v.D2 ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
    {
      ask: 'By which angle is gear 2 twisted against the motor end?',
      pick: 'f', unit: '°', sig: 3,
      distractors: [
        { name: 'firstOnly', value: (v, r) => r.f1 },
        { name: 'secondOnly', value: (v, r) => r.f2 },
        { name: 'difference', value: (v, r) => Math.abs(r.f1 - r.f2) },
        { name: 'allTorque', value: (v, r) => r.f1 + (r.f2 * r.T) / v.T2 },
        { name: 'gear1InFirst', value: (v, r) => (r.f1 * v.T1) / r.T + r.f2 },
        { name: 'halfInertia', value: (v, r) => r.f / 2 },
        { name: 'doubleInertia', value: (v, r) => 2 * r.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `The first part carries what both gears take: ${v.T1} + ${v.T2} = ${r.T} N·m. τ = 16T/(πD³) = 16(${r.T})(10³)/[π(${v.D1})³] = ${say(r.a)} MPa.`,
    `Past gear 1 only ${v.T2} N·m are left: τ = 16(${v.T2})(10³)/[π(${v.D2})³] = ${say(r.b)} MPa. ${r.b > r.a ? 'The thinner part is stressed more, although it carries less torque.' : 'The thicker part is still the one that is stressed more.'}`,
    `φ = TL/(JG) for each part. First: ${g((r.f1 * Math.PI) / 180)} rad = ${g(r.f1)}°. Second: ${g((r.f2 * Math.PI) / 180)} rad = ${g(r.f2)}°. Both turn the same way, so the total is ${say(r.f)}°.`,
  ],

  refs: ['Strength of materials: torsion of circular shafts'],

  // Hand-solved: 600 and 400 N m, 50 and 40 mm, 1 and 1.5 m: 40.744; 31.831; 2.8770.
  reference_instance: { vars: { T1: 600, T2: 400, D1: 50, D2: 40, L1: 1, L2: 1.5 }, answers: ['40.7', '31.8', '2.88'] },

  status: 'verified',
  bank_version: null,
};
