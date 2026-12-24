// MSTE-PHYS-RADIANT-001 — hot steel cover: heat that it radiates.
// Single item. Original scenario and wording (ROADMAP §3).
import { radiantHeat } from '../../../js/models/radiantHeat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-RADIANT-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Hot steel cover: heat that it radiates',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    e: { min: 0.7, max: 0.95, step: 0.05, unit: '' },
    A: { min: 3, max: 20, step: 0.5, unit: 'm²' },
    T1: { min: 150, max: 350, step: 10, unit: '°C' },
    T2: { min: 25, max: 35, step: 1, unit: '°C' },
  },
  constraints: [
  ],

  stem: 'The steel cover of an asphalt plant dryer has an area of {A} m², a temperature of {T1}°C and an emissivity of {e}. The large hall around it is at {T2}°C. The Stefan-Boltzmann constant is 5.67 × 10<sup>−8</sup> W/(m²·K⁴), and 0°C is 273 K.',

  figure: null,
  model: radiantHeat,
  live: null,

  items: [
    {
      ask: 'How much heat does the cover lose by radiation, net of what it takes in from the hall?',
      pick: 'Q', unit: 'kW', sig: 3,
      distractors: [
        { name: 'leftOutHall', value: (v, r) => 5.67e-11 * v.e * v.A * r.K1 ** 4 },
        { name: 'leftOutEmissivity', value: (v, r) => r.Q / v.e },
        { name: 'differenceToPower', value: (v, r) => 5.67e-11 * v.e * v.A * (v.T1 - v.T2) ** 4 },
        { name: 'celsius', value: (v, r) => 5.67e-11 * v.e * v.A * (v.T1 ** 4 - v.T2 ** 4) },
        { name: 'emissivityTwice', value: (v, r) => r.Q * v.e },
        { name: 'addedHall', value: (v, r) => 5.67e-11 * v.e * v.A * (r.K1 ** 4 + r.K2 ** 4) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `Kelvin: ${v.T1} + 273 = ${r.K1} K and ${v.T2} + 273 = ${r.K2} K.`,
    `Q = eσA(T₁⁴ − T₂⁴) = ${v.e}(5.67 × 10<sup>−8</sup>)(${v.A})(${r.K1}⁴ − ${r.K2}⁴) = ${g(1000 * r.Q)} W.`,
    `Q = ${say(r.Q)} kW. Moving air takes away more heat on top of this.`,
  ],

  refs: ['Physics: thermal radiation'],

  // Hand-solved: 0.8 x 30.8448.
  reference_instance: { vars: { e: 0.8, A: 10, T1: 227, T2: 27 }, answers: ['24.7'] },

  status: 'verified',
  bank_version: null,
};
