// HGE-DYN-JET-001 — water jet on a fixed and on a moving plate.
// Situation. Original scenario and wording (ROADMAP §3).
import { jetOnPlate } from '../../../js/models/jetOnPlate.js';
import { figJetOnPlate } from '../../../js/figures/fluids.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-DYN-JET-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Impulse-momentum: jet normal to a flat plate, fixed and moving, power delivered',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 30, max: 100, step: 5, unit: 'mm' },
    V: { min: 15, max: 40, step: 1, unit: 'm/s' },
    u: { min: 4, max: 16, step: 1, unit: 'm/s' },
  },
  constraints: [
    { rule: 'plate speed between 20% and 60% of the jet speed, not one half', test: (v) => { const k = v.u / v.V; return k >= 0.2 && k <= 0.6 && Math.abs(k - 0.5) > 0.03; } },
  ],

  stem: 'A nozzle sends a horizontal jet of water {d} mm in diameter at {V} m/s against a large flat plate set at right angles to it. The water leaves along the face of the plate '
    + 'in all directions. The plate is first held fixed. It is then allowed to move away from the nozzle, in the direction of the jet, at a steady {u} m/s. Take the density of water as 1000 kg/m³.',

  figure: figJetOnPlate,
  model: jetOnPlate,
  live: null,

  items: [
    {
      ask: 'Determine the force of the jet on the plate while it is held fixed.',
      pick: 'fixed', unit: 'N', sig: 3,
      distractors: [
        { name: 'usedVelocityHeadPressure', value: (v, r) => r.fixed / 2 },
        { name: 'assumedJetReversed', value: (v, r) => 2 * r.fixed },
        { name: 'forgotPiOverFour', value: (v, r) => (r.fixed * 4) / Math.PI },
        { name: 'multipliedByGravity', value: (v, r) => r.fixed * 9.81 },
        { name: 'gaveForceOnMovingPlate', value: (v, r) => r.moving },
      ],
    },
    {
      ask: 'Determine the force of the jet on the plate while it is moving.',
      pick: 'moving', unit: 'N', sig: 3,
      distractors: [
        { name: 'usedFullDischarge', value: (v, r) => 1000 * r.Q * (v.V - v.u) },
        { name: 'addedThePlateSpeed', value: (v, r) => 1000 * r.area * (v.V + v.u) ** 2 },
        { name: 'subtractedSquares', value: (v, r) => 1000 * r.area * (v.V ** 2 - v.u ** 2) },
        { name: 'gaveForceOnFixedPlate', value: (v, r) => r.fixed },
        { name: 'usedVelocityHeadPressure', value: (v, r) => r.moving / 2 },
      ],
    },
    {
      ask: 'Determine the power the jet delivers to the moving plate.',
      pick: 'power', unit: 'kW', sig: 3,
      distractors: [
        { name: 'multipliedByJetSpeed', value: (v, r) => (r.moving * v.V) / 1000 },
        { name: 'multipliedByRelativeSpeed', value: (v, r) => (r.moving * (v.V - v.u)) / 1000 },
        { name: 'usedForceOnFixedPlate', value: (v, r) => (r.fixed * v.u) / 1000 },
        { name: 'gavePowerOfTheJet', value: (v, r) => r.jetPower },
        { name: 'usedFullDischarge', value: (v, r) => (1000 * r.Q * (v.V - v.u) * v.u) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Jet area: A = π(${v.d / 1000})²/4 = ${g(r.area)} m². Discharge: Q = AV = ${g(r.Q)} m³/s.`,
    `Fixed plate: the water loses all its forward velocity, so F = ρQV = 1000(${g(r.Q)})(${v.V}) = ${f(r.fixed)} N.`,
    `Moving plate: seen from the plate, water arrives at ${v.V} − ${v.u} = ${v.V - v.u} m/s. Less water reaches it each second, Q′ = ${g(r.area)}(${v.V - v.u}) = ${g(r.Qr)} m³/s.`,
    `F′ = ρQ′(V − u) = 1000(${g(r.Qr)})(${v.V - v.u}) = ${f(r.moving)} N.`,
    `Power delivered = F′u = ${g(r.moving)}(${v.u})/1000 = ${f(r.power)} kW. The fixed plate receives no power, because it does not move.`,
  ],

  refs: ['Impulse–momentum: F = ρQΔV', 'Single moving plate: F = ρA(V − u)²'],

  // Hand-solved: A = 0.00196350; F = 1000(0.0019635)(900) = 1767.1; F' = 1000(0.0019635)(400) = 785.40; P = 785.4(10)/1000 = 7.854.
  reference_instance: { vars: { d: 50, V: 30, u: 10 }, answers: ['1770', '785', '7.85'] },

  status: 'verified',
  bank_version: null,
};
