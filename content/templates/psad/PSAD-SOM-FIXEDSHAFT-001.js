// PSAD-SOM-FIXEDSHAFT-001 — shaft fixed at both ends with a torque between: end torque, shear stress, turn of the loaded section.
// Situation. Original scenario and wording (ROADMAP §3).
import { fixedShaft } from '../../../js/models/fixedShaft.js';
import { figFixedShaft } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-FIXEDSHAFT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Shaft fixed at both ends with a torque between: end torque, shear stress, turn of the loaded section',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    T: { min: 4, max: 24, step: 1, unit: 'kN·m' },
    a: { min: 0.6, max: 1.6, step: 0.1, unit: 'm' },
    b: { min: 1.2, max: 2.6, step: 0.1, unit: 'm' },
    d: { min: 60, max: 110, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the torque is clearly nearer to A', test: (v) => v.b >= 1.25 * v.a },
    { rule: 'the stress is 40 to 100 MPa', test: (v) => { let r; try { r = fixedShaft(v); } catch { return false; } return r.s >= 40 && r.s <= 100; } },
  ],

  stem: 'A solid steel shaft {d} mm in diameter is held at both ends A and B so that they cannot turn. A torque of {T} kN·m acts on it at a section {a} m from A and {b} m from B. The shaft was free of stress before. Use G = 80 GPa.',

  figure: figFixedShaft,
  model: fixedShaft,
  live: null,

  items: [
    {
      ask: 'Determine the torque that the support A exerts.',
      pick: 'TA', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveB', value: (v, r) => r.TB },
        { name: 'sharedEqually', value: (v, r) => v.T / 2 },
        { name: 'gaveWhole', value: (v, r) => v.T },
        { name: 'usedRatioOfParts', value: (v, r) => (v.T * v.a) / v.b },
        { name: 'usedSquares', value: (v, r) => (v.T * v.b * v.b) / (v.a * v.a + v.b * v.b) },
        { name: 'gaveDifference', value: (v, r) => r.TA - r.TB },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.TA) >= 0.05 * Math.abs(r.TA),
    },
    {
      ask: 'Determine the largest shear stress in the shaft.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedWholeTorque', value: (v, r) => (r.s * v.T) / r.TA },
        { name: 'usedHalfOfTorque', value: (v, r) => (r.s * v.T) / (2 * r.TA) },
        { name: 'usedSmallerTorque', value: (v, r) => (r.s * r.TB) / r.TA },
        { name: 'usedDiameterForRadius', value: (v, r) => 2 * r.s },
        { name: 'usedMeanStress', value: (v, r) => (3 * r.s) / 4 },
        { name: 'halvedIt', value: (v, r) => r.s / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'Through what angle does the section with the torque turn?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'usedWholeTorque', value: (v, r) => (r.q * v.T) / r.TA },
        { name: 'usedWholeLength', value: (v, r) => (r.q * (v.a + v.b)) / v.a },
        { name: 'addedBothParts', value: (v, r) => 2 * r.q },
        { name: 'usedWrongPart', value: (v, r) => (r.q * v.b) / v.a },
        { name: 'usedSmallerTorque', value: (v, r) => (r.q * r.TB) / r.TA },
        { name: 'halvedIt', value: (v, r) => r.q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.05 * Math.abs(r.q),
    },
  ],

  solution: (v, r) => [
    `Both parts turn by the same angle at the loaded section, so T<sub>A</sub>(${v.a}) = T<sub>B</sub>(${v.b}), and T<sub>A</sub> + T<sub>B</sub> = ${v.T}. T<sub>A</sub> = ${v.T}(${v.b})/${g(v.a + v.b)} = ${say(r.TA)} kN·m.`,
    `The part next to A carries the larger torque: τ = 16T/(πd³) = 16(${g(r.TA)} × 10⁶)/(π × ${v.d}³) = ${say(r.s)} MPa.`,
    `J = π(${v.d})⁴/32 = ${g(r.J / 1e6)} × 10⁶ mm⁴. θ = T<sub>A</sub>a/(GJ) = ${g(r.TA)} × 10⁶(${g(v.a * 1000)})/(80 000 × ${g(r.J / 1e6)} × 10⁶) = ${g((r.q * Math.PI) / 180)} rad, or ${g(r.q)}°.`,
  ],

  refs: ['Strength of materials: statically indeterminate shafts'],

  // Hand-solved: 7.2; 71.6; 1.54.
  reference_instance: { vars: { T: 12, a: 1.2, b: 1.8, d: 80 }, answers: ['7.20', '71.6', '1.54'] },

  status: 'verified',
  bank_version: null,
};
