// HGE-DYN-MODEL-001 — spillway model at the same Froude number: discharge, velocity, force.
// Situation. Original scenario and wording (ROADMAP §3).
import { froudeModel } from '../../../js/models/froudeModel.js';
import { figSpillwayModel } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-MODEL-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.similitude',
  archetype: 'Spillway model at the same Froude number: discharge, velocity, force',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 16, max: 50, step: 1, unit: '' },
    Qp: { min: 100, max: 900, step: 20, unit: 'm³/s' },
    Vm: { min: 0.8, max: 2, step: 0.1, unit: 'm/s' },
    Fm: { min: 8, max: 40, step: 1, unit: 'N' },
  },
  constraints: [
    { rule: 'model discharge from 15 to 300 L/s', test: (v) => { const q = (1000 * v.Qp) / v.n ** 2.5; return q >= 15 && q <= 300; } },
  ],

  stem: 'A spillway is tested with a 1:{n} scale model that uses water. The spillway is designed for {Qp} m³/s. The model runs at the same Froude number as the spillway, and viscosity is neglected. In the model, the velocity at the toe is {Vm} m/s and the force on a baffle block is {Fm} N.',

  figure: figSpillwayModel,
  model: froudeModel,
  live: null,

  items: [
    {
      ask: 'Determine the discharge to run in the model.',
      pick: 'Qm', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedSquareOfScale', value: (v, r) => (1000 * v.Qp) / v.n ** 2 },
        { name: 'usedCubeOfScale', value: (v, r) => (1000 * v.Qp) / v.n ** 3 },
        { name: 'usedReynolds', value: (v, r) => (1000 * v.Qp) / v.n },
        { name: 'usedThreeHalves', value: (v, r) => (1000 * v.Qp) / v.n ** 1.5 },
      ],
    },
    {
      ask: 'Determine the velocity at the toe of the spillway.',
      pick: 'Vp', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedLengthScale', value: (v, r) => v.Vm * v.n },
        { name: 'keptSameVelocity', value: (v, r) => v.Vm },
        { name: 'usedReynolds', value: (v, r) => v.Vm / v.n },
        { name: 'dividedByRoot', value: (v, r) => v.Vm / Math.sqrt(v.n) },
        { name: 'usedCubeRoot', value: (v, r) => v.Vm * Math.cbrt(v.n) },
      ],
    },
    {
      ask: 'Determine the force on the baffle block of the spillway.',
      pick: 'Fp', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSquareOfScale', value: (v, r) => (v.Fm * v.n ** 2) / 1000 },
        { name: 'usedDischargeScale', value: (v, r) => (v.Fm * v.n ** 2.5) / 1000 },
        { name: 'usedVelocityScaleSquared', value: (v, r) => (v.Fm * v.n) / 1000 },
        { name: 'usedFourthPower', value: (v, r) => (v.Fm * v.n ** 4) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Same Froude number V/√(gL): the velocity scale is √${v.n} = ${g(Math.sqrt(v.n))}.`,
    `Discharge is velocity times area, so its scale is √${v.n} × ${v.n}² = ${v.n}<sup>2.5</sup>. Model: ${v.Qp}/${v.n}<sup>2.5</sup> = ${g(r.Qm / 1000)} m³/s, or ${formatSig(r.Qm, 3)} L/s.`,
    `Velocity: ${v.Vm}(${g(Math.sqrt(v.n))}) = ${say(r.Vp)} m/s.`,
    `Force goes with ρV²L², so its scale is ${v.n} × ${v.n}² = ${v.n}³: ${v.Fm}(${v.n}³) = ${g(1000 * r.Fp)} N, or ${formatSig(r.Fp, 3)} kN.`,
  ],

  refs: ['Froude similarity: velocity scale √λ, discharge scale λ²√λ, force scale λ³'],

  // Hand-solved: 500,000/3125 = 160; 1.2(5) = 6; 21(25³)/1000 = 328.1.
  reference_instance: { vars: { n: 25, Qp: 500, Vm: 1.2, Fm: 21 }, answers: ['160', '6.00', '328'] },

  status: 'verified',
  bank_version: null,
};
