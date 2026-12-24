// MSTE-PHYS-WINDTURBINE-001 — wind turbine: electric power from the wind through the rotor.
// Single item. Original scenario and wording (ROADMAP §3).
import { windTurbine } from '../../../js/models/windTurbine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-WINDTURBINE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Wind turbine: electric power from the wind through the rotor',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 12, max: 60, step: 2, unit: 'm' },
    v: { min: 6, max: 12, step: 0.5, unit: 'm/s' },
    c: { min: 30, max: 45, step: 1, unit: '%' },
    n: { min: 75, max: 95, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A wind turbine on a ridge in Ilocos has a rotor with a diameter of {D} m. The wind blows at {v} m/s, and the air has a density of 1.2 kg/m³. The rotor takes {c}% of the energy of the wind that would pass through its circle. The gear and the generator turn {n}% of this into electric power.',

  figure: null,
  model: windTurbine,
  live: null,

  items: [
    {
      ask: 'What electric power does the turbine deliver?',
      pick: 'N', unit: 'kW', sig: 3,
      distractors: [
        { name: 'leftOutGenerator', value: (v, r) => (r.Pw * v.c) / 100 },
        { name: 'leftOutRotor', value: (v, r) => (r.Pw * v.n) / 100 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.N },
        { name: 'radiusAsDiameter', value: (v, r) => 4 * r.N },
        { name: 'speedSquared', value: (v, r) => r.N / v.v },
        { name: 'allWind', value: (v, r) => r.Pw },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `Each second the mass ρAv passes through the circle, and each kilogram carries v²/2. The power of the wind is ½ρAv³.`,
    `A = π(${v.D})²/4 = ${g((Math.PI * v.D ** 2) / 4)} m². ½(1.2)(${g((Math.PI * v.D ** 2) / 4)})(${v.v})³/1000 = ${g(r.Pw)} kW.`,
    `P = ${g(r.Pw)}(${v.c / 100})(${v.n / 100}) = ${say(r.N)} kW. With the same shares, wind twice as fast would give eight times this power. No rotor can take more than 59.3% of the energy.`,
  ],

  refs: ['Physics: kinetic energy, power'],

  // Hand-solved: A = 706.858; 0.6(706.858)(512)/1000 = 217.147; x 0.4 x 0.8 = 69.487.
  reference_instance: { vars: { D: 30, v: 8, c: 40, n: 80 }, answers: ['69.5'] },

  status: 'verified',
  bank_version: null,
};
