// PSAD-SOM-HOLLOW-001 — hollow shaft: largest shear stress, solid shaft of equal strength, steel saved.
// Situation. Original scenario and wording (ROADMAP §3).
import { hollowShaft } from '../../../js/models/hollowShaft.js';
import { figHollowShaft } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-HOLLOW-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Hollow shaft: largest shear stress, solid shaft of equal strength, steel saved',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 80, max: 160, step: 10, unit: 'mm' },
    d: { min: 40, max: 120, step: 10, unit: 'mm' },
    T: { min: 4, max: 40, step: 2, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the hole is half to 0.8 of the outside diameter', test: (v) => v.d >= 0.5 * v.D && v.d <= 0.8 * v.D },
    { rule: 'the largest shear stress is 30 to 90 MPa', test: (v) => { let r; try { r = hollowShaft(v); } catch { return false; } return r.tau >= 30 && r.tau <= 90; } },
  ],

  stem: 'A round hollow steel shaft with an outside diameter of {D} mm and an inside diameter of {d} mm transmits a torque of {T} kN·m. The steel stays elastic.',

  figure: figHollowShaft,
  model: hollowShaft,
  live: null,

  items: [
    {
      ask: 'Determine the largest shear stress in the shaft.',
      pick: 'tau', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveStressAtHole', value: (v, r) => r.tauIn },
        { name: 'leftOutHole', value: (v, r) => (16e6 * v.T) / (Math.PI * v.D ** 3) },
        { name: 'cubedTheDiameters', value: (v, r) => (16e6 * v.T) / (Math.PI * (v.D ** 3 - v.d ** 3)) },
        { name: 'usedBendingInertia', value: (v, r) => 2 * r.tau },
        { name: 'usedMeanDiameter', value: (v, r) => (r.tau * (v.D + v.d)) / 2 / v.D },
      ],
    },
    {
      ask: 'What is the diameter of a solid shaft that carries the same torque with the same largest shear stress?',
      pick: 'Ds', unit: 'mm', sig: 3,
      distractors: [
        { name: 'matchedArea', value: (v, r) => Math.sqrt(v.D ** 2 - v.d ** 2) },
        { name: 'matchedPolarInertia', value: (v, r) => (v.D ** 4 - v.d ** 4) ** 0.25 },
        { name: 'matchedCubes', value: (v, r) => Math.cbrt(v.D ** 3 - v.d ** 3) },
        { name: 'usedStressAtHole', value: (v, r) => Math.cbrt((16e6 * v.T) / (Math.PI * r.tauIn)) },
      ],
    },
    {
      ask: 'By what percent is the hollow shaft lighter than that solid shaft?',
      pick: 'save', unit: '%', sig: 3,
      distractors: [
        { name: 'comparedWithOwnOutside', value: (v, r) => (100 * v.d ** 2) / v.D ** 2 },
        { name: 'gaveWeightLeft', value: (v, r) => 100 - r.save },
        { name: 'dividedByHollow', value: (v, r) => (100 * (r.Ds ** 2 - v.D ** 2 + v.d ** 2)) / (v.D ** 2 - v.d ** 2) },
        { name: 'comparedDiameters', value: (v, r) => 100 * (v.D / r.Ds - 1) },
      ],
    },
  ],

  solution: (v, r) => [
    `J = π(D⁴ − d⁴)/32 = π(${v.D}⁴ − ${v.d}⁴)/32 = ${g(r.J / 1e6)} × 10⁶ mm⁴.`,
    `τ = Tr/J = ${v.T} × 10⁶(${v.D / 2})/(${g(r.J / 1e6)} × 10⁶) = ${say(r.tau)} MPa, at the outside surface.`,
    `Solid shaft: τ = 16T/(πD<sub>s</sub>³), so D<sub>s</sub> = ∛[16(${v.T} × 10⁶)/(π × ${g(r.tau)})] = ${say(r.Ds)} mm.`,
    `For equal lengths the weights are in the ratio of the areas, that is, of D² − d² to D<sub>s</sub>²: ${v.D ** 2 - v.d ** 2} to ${g(r.Ds ** 2)} mm².`,
    `Saving = 100(1 − ${v.D ** 2 - v.d ** 2}/${g(r.Ds ** 2)}) = ${say(r.save)}%.`,
  ],

  refs: ['Torsion of round shafts: τ = Tr/J'],

  // Hand-solved: J 8.5451 × 10⁶; 600/8.5451 = 70.2; 100(0.8704)^(1/3) = 95.5; 1 − 6400/9116 = 29.8%.
  reference_instance: { vars: { D: 100, d: 60, T: 12 }, answers: ['70.2', '95.5', '29.8'] },

  status: 'verified',
  bank_version: null,
};
