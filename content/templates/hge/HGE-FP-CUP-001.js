// HGE-FP-CUP-001 — cylinder turning in a cup of oil: shear stress, viscosity, kinematic viscosity.
// Situation. Original scenario and wording (ROADMAP §3).
import { cupViscometer } from '../../../js/models/cupViscometer.js';
import { figCupViscometer } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-CUP-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.viscosity',
  archetype: 'Cylinder turning in a cup of oil: shear stress, viscosity, kinematic viscosity',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 80, max: 160, step: 10, unit: 'mm' },
    h: { min: 100, max: 240, step: 10, unit: 'mm' },
    t: { min: 0.5, max: 2, step: 0.25, unit: 'mm' },
    n: { min: 30, max: 150, step: 10, unit: 'rev/min' },
    T: { min: 0.1, max: 0.9, step: 0.05, unit: 'N·m' },
    G: { min: 0.82, max: 0.94, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'the viscosity is that of an oil, 0.02 to 0.6 Pa·s', test: (v) => { let r; try { r = cupViscometer(v); } catch { return false; } return r.mu >= 0.02 && r.mu <= 0.6; } },
    { rule: 'the gap is thin', test: (v) => v.t <= 0.02 * v.D },
  ],

  stem: 'A solid cylinder {D} mm in diameter turns at {n} rev/min inside a fixed round cup on the same axis. The gap between them is {t} mm all around and is filled with oil to a height of {h} mm. The oil has a specific gravity of {G}. A steady torque of {T} N·m keeps the cylinder turning. Take the velocity to vary in a straight line across the gap, and neglect the friction on the bottom of the cylinder. The density of water is 1000 kg/m³.',

  figure: figCupViscometer,
  model: cupViscometer,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress of the oil on the side of the cylinder.',
      pick: 's', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'usedDiameterAsArm', value: (v, r) => r.s / 2 },
        { name: 'leftOutPi', value: (v, r) => Math.PI * r.s },
        { name: 'usedBottomArea', value: (v, r) => v.T / (((Math.PI * v.D ** 2) / 4e6) * (v.D / 2000)) },
        { name: 'addedBottomAsSide', value: (v, r) => (r.s * v.h) / (v.h + v.D / 4) },
        { name: 'usedRadiusInArea', value: (v, r) => 2 * r.s },
      ],
    },
    {
      ask: 'Determine the dynamic viscosity of the oil.',
      pick: 'mu', unit: 'Pa·s', sig: 3,
      distractors: [
        { name: 'usedDiameterForSpeed', value: (v, r) => r.mu / 2 },
        { name: 'usedRadiusForSpeed', value: (v, r) => 2 * r.mu },
        { name: 'leftOutPiInSpeed', value: (v, r) => r.mu * Math.PI },
        { name: 'usedHalfGapAndDiameter', value: (v, r) => r.mu / 4 },
        { name: 'addedBottomAsSide', value: (v, r) => (r.mu * v.h) / (v.h + v.D / 4) },
      ],
    },
    {
      ask: 'Determine the kinematic viscosity of the oil.',
      pick: 'nu', unit: '× 10⁻⁶ m²/s', sig: 3,
      distractors: [
        { name: 'usedWaterDensity', value: (v, r) => 1000 * r.mu },
        { name: 'multipliedByGravity', value: (v, r) => 1000 * r.mu * v.G },
        { name: 'dividedByWeight', value: (v, r) => (1000 * r.mu) / v.G / 9.81 },
        { name: 'usedHalfSpeed', value: (v, r) => 2 * r.nu },
        { name: 'usedDoubleSpeed', value: (v, r) => r.nu / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Wetted side: π(${v.D / 1000})(${v.h / 1000}) = ${g((Math.PI * v.D * v.h) / 1e6)} m². The arm of the friction is ${v.D / 2000} m.`,
    `Shear stress: ${v.T}/[${g((Math.PI * v.D * v.h) / 1e6)}(${v.D / 2000})] = ${say(r.s)} Pa.`,
    `Speed of the surface: π(${v.D / 1000})(${v.n})/60 = ${g(r.V)} m/s.`,
    `μ = τt/V = ${g(r.s)}(${v.t / 1000})/${g(r.V)} = ${say(r.mu)} Pa·s.`,
    `ν = μ/ρ = ${g(r.mu)}/${1000 * v.G} = ${say(r.nu)} × 10⁻⁶ m²/s.`,
  ],

  refs: ['Fluid mechanics: Newton’s law of viscosity, rotating viscometer'],

  // Hand-solved: 0.2/[0.047124(0.05)] = 84.9; 84.88(0.001)/0.31416 = 0.270; 0.2702/900 = 300 × 10⁻⁶.
  reference_instance: { vars: { D: 100, h: 150, t: 1, n: 60, T: 0.2, G: 0.9 }, answers: ['84.9', '0.270', '300'] },

  status: 'verified',
  bank_version: null,
};
