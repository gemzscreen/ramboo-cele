// HGE-DYN-PROPELLER-001 — ship propeller by the momentum of the water: thrust, power, efficiency.
// Situation. Original scenario and wording (ROADMAP §3).
import { shipPropeller } from '../../../js/models/shipPropeller.js';
import { figPropeller } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-PROPELLER-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Ship propeller by the momentum of the water: thrust, power, efficiency',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V1: { min: 3, max: 8, step: 0.5, unit: 'm/s' },
    V2: { min: 6, max: 14, step: 0.5, unit: 'm/s' },
    D: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    s: { min: 1.03, max: 1.03, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the wake is clearly faster', test: (v) => v.V2 >= 1.3 * v.V1 && v.V2 <= 2.4 * v.V1 },
  ],

  stem: 'A ship moves through still sea water with a specific gravity of {s} at {V1} m/s. Seen from the ship, the water comes toward the propeller at this speed, and it leaves far behind it at {V2} m/s. The propeller has a diameter of {D} m. By the theory of momentum, the water passes the propeller itself at the mean of the two speeds. Neglect friction and the spin of the wake.',

  figure: figPropeller,
  model: shipPropeller,
  live: null,

  items: [
    {
      ask: 'Determine the thrust of the propeller.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'shipSpeed', value: (v, r) => (r.T * v.V1) / r.V },
        { name: 'wakeSpeed', value: (v, r) => (r.T * v.V2) / r.V },
        { name: 'leftOutChange', value: (v, r) => v.s * r.Q * v.V2 },
        { name: 'fullSpeed', value: (v, r) => v.s * r.Q * r.V },
        { name: 'halfOnly', value: (v, r) => r.T / 2 },
        { name: 'squares', value: (v, r) => (v.s * Math.PI * v.D ** 2 * (v.V2 ** 2 - v.V1 ** 2)) / 4 },
        { name: 'usedDiameter', value: (v, r) => 4 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What power does the propeller give to the water?',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'useful', value: (v, r) => r.T * v.V1 },
        { name: 'wakeSpeed', value: (v, r) => r.T * v.V2 },
        { name: 'change', value: (v, r) => r.T * (v.V2 - v.V1) },
        { name: 'wakeEnergy', value: (v, r) => (v.s * r.Q * v.V2 ** 2) / 2 },
        { name: 'halfOnly', value: (v, r) => r.P / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'What is the efficiency, as the useful power of the thrust on the ship compared with this power?',
      pick: 'n', unit: '%', sig: 3,
      distractors: [
        { name: 'speedRatio', value: (v, r) => (100 * v.V1) / v.V2 },
        { name: 'lost', value: (v, r) => 100 - r.n },
        { name: 'squares', value: (v, r) => (100 * v.V1 ** 2) / v.V2 ** 2 },
        { name: 'halfOnly', value: (v, r) => r.n / 2 },
        { name: 'meanToWake', value: (v, r) => (100 * r.V) / v.V2 },
        { name: 'change', value: (v, r) => (100 * (v.V2 - v.V1)) / v.V2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.03 * r.n,
    },
  ],

  solution: (v, r) => [
    `The water passes the propeller at (${v.V1} + ${v.V2})/2 = ${g(r.V)} m/s. Q = ${g(r.V)}(π/4)(${v.D})² = ${g(r.Q)} m³/s. The thrust is the change of momentum: T = ρQ(V₂ − V₁) = ${v.s}(${g(r.Q)})(${v.V2} − ${v.V1}) = ${say(r.T)} kN.`,
    `P = T(${g(r.V)}) = ${g(r.T)}(${g(r.V)}) = ${say(r.P)} kW. The gain in kinetic energy, ½ρQ(V₂² − V₁²), gives the same.`,
    `The thrust moves the ship at ${v.V1} m/s, so the useful power is ${g(r.T)}(${v.V1}) = ${g(r.T * v.V1)} kW. The efficiency is ${v.V1}/${g(r.V)} = ${say(r.n)}%. The rest stays in the wake. A larger propeller that moves more water more slowly wastes less.`,
  ],

  refs: ['Fluid mechanics: momentum theory of propellers'],

  // Hand-solved: 2 m, 6 and 9 m/s: V = 7.5, Q = 7.5 pi; 1.03(7.5 pi)(3) = 72.8.
  reference_instance: { vars: { V1: 6, V2: 9, D: 2, s: 1.03 }, answers: ['72.8', '546', '80.0'] },

  status: 'verified',
  bank_version: null,
};
