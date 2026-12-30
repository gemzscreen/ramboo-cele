// PSAD-SOM-RIGIDBAR-001 — stiff bar on a hinge and two rods: force in each rod, drop of the loaded end.
// Situation. Original scenario and wording (ROADMAP §3).
import { rigidBarRods } from '../../../js/models/rigidBarRods.js';
import { figRigidBarRods } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-RIGIDBAR-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Stiff bar on a hinge and two rods: force in each rod, drop of the loaded end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 12, max: 60, step: 2, unit: 'kN' },
    a: { min: 0.6, max: 1.4, step: 0.1, unit: 'm' },
    b: { min: 1.6, max: 2.6, step: 0.1, unit: 'm' },
    L: { min: 2.8, max: 4, step: 0.1, unit: 'm' },
    A: { min: 200, max: 600, step: 20, unit: 'mm²' },
    s: { min: 1, max: 2.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the stress is 60 to 160 MPa', test: (v) => { let r; try { r = rigidBarRods(v); } catch { return false; } return (1000 * r.F2) / v.A >= 60 && (1000 * r.F2) / v.A <= 160; } },
  ],

  stem: 'A stiff bar is level and turns about a hinge at its left end. Two equal upright steel rods hold it from above, at {a} m and {b} m from the hinge. Each rod is {s} m long and has an area of {A} mm². A load of {P} kN hangs at {L} m from the hinge. Neglect the weight and the bending of the bar. Use E = 200 GPa.',

  figure: figRigidBarRods,
  model: rigidBarRods,
  live: null,

  items: [
    {
      ask: 'Determine the force in the rod that is farther from the hinge.',
      pick: 'F2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveNear', value: (v, r) => r.F1 },
        { name: 'sharedEqually', value: (v, r) => (v.P * v.L) / (v.a + v.b) },
        { name: 'leftOutNearRod', value: (v, r) => (v.P * v.L) / v.b },
        { name: 'usedHalfLoad', value: (v, r) => v.P / 2 },
        { name: 'invertedShares', value: (v, r) => (v.P * v.L) / (2 * v.b) },
        { name: 'gaveLoad', value: (v, r) => v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F2) >= 0.05 * Math.abs(r.F2),
    },
    {
      ask: 'Determine the force in the rod that is nearer to the hinge.',
      pick: 'F1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveFar', value: (v, r) => r.F2 },
        { name: 'sharedEqually', value: (v, r) => (v.P * v.L) / (v.a + v.b) },
        { name: 'subtractedFromLoad', value: (v, r) => Math.abs(v.P - r.F2) },
        { name: 'usedInverseDistance', value: (v, r) => (r.F2 * v.b) / v.a },
        { name: 'usedSquares', value: (v, r) => (r.F2 * v.a * v.a) / (v.b * v.b) },
        { name: 'usedHalfLoad', value: (v, r) => v.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F1) >= 0.05 * Math.abs(r.F1),
    },
    {
      ask: 'Determine the drop of the loaded end of the bar.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveStretchOfFar', value: (v, r) => (r.y * v.b) / v.L },
        { name: 'gaveStretchOfNear', value: (v, r) => (r.y * v.a) / v.L },
        { name: 'scaledByNear', value: (v, r) => (r.y * v.b) / v.a },
        { name: 'usedWholeLoad', value: (v, r) => (v.P * 1e6 * v.s * v.L) / (200000 * v.A * v.b) },
        { name: 'addedBoth', value: (v, r) => (r.y * (v.a + v.b)) / v.L },
        { name: 'doubledIt', value: (v, r) => 2 * r.y },
        { name: 'halvedIt', value: (v, r) => r.y / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * Math.abs(r.y),
    },
  ],

  solution: (v, r) => [
    `The bar stays straight, so the stretch of a rod, and with it the force, grows with the distance from the hinge: F<sub>1</sub>/${v.a} = F<sub>2</sub>/${v.b}. Moments about the hinge: F<sub>1</sub>(${v.a}) + F<sub>2</sub>(${v.b}) = ${v.P}(${v.L}). F<sub>2</sub> = ${v.P}(${v.L})(${v.b})/(${v.a}² + ${v.b}²) = ${say(r.F2)} kN.`,
    `F<sub>1</sub> = ${g(r.F2)}(${v.a}/${v.b}) = ${say(r.F1)} kN.`,
    `Stretch of the far rod: ${g(1000 * r.F2)}(${v.s * 1000})/(200 000 × ${v.A}) = ${g((r.y * v.b) / v.L)} mm. At the load: ${g((r.y * v.b) / v.L)}(${v.L}/${v.b}) = ${say(r.y)} mm.`,
  ],

  refs: ['Strength of materials: statically indeterminate members in tension'],

  // Hand-solved: 36; 18; 1.35.
  reference_instance: { vars: { P: 30, a: 1, b: 2, L: 3, A: 300, s: 1.5 }, answers: ['36.0', '18.0', '1.35'] },

  status: 'verified',
  bank_version: null,
};
