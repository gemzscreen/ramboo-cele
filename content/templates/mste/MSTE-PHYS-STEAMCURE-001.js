// MSTE-PHYS-STEAMCURE-001 — precast beams warmed by steam: mass of steam that condenses.
// Single item. Original scenario and wording (ROADMAP §3).
import { steamHeat } from '../../../js/models/steamHeat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-STEAMCURE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Precast beams warmed by steam: mass of steam that condenses',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    M: { min: 2, max: 12, step: 0.5, unit: 't' },
    c: { min: 0.88, max: 1, step: 0.02, unit: 'kJ/(kg·K)' },
    a: { min: 24, max: 32, step: 1, unit: '°C' },
    b: { min: 55, max: 70, step: 5, unit: '°C' },
    e: { min: 40, max: 70, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A precast yard warms {M} t of fresh concrete from {a} °C to {b} °C with steam of 100 °C. The specific heat of the concrete is {c} kJ/(kg·K). The steam condenses, and its water cools to {b} °C. Only {e}% of the heat that the steam gives reaches the concrete. Steam gives 2257 kJ/kg when it condenses, and water has a specific heat of 4.19 kJ/(kg·K). Neglect the heat that cement makes itself.',

  figure: null,
  model: steamHeat,
  live: null,

  items: [
    {
      ask: 'How much steam is needed?',
      pick: 'S', unit: 'kg', sig: 3,
      distractors: [
        { name: 'noLoss', value: (v, r) => (1000 * r.Q) / r.h },
        { name: 'waterOnly', value: (v, r) => (1e5 * r.Q) / (v.e * 4.19 * (100 - v.b)) },
        { name: 'shareTimes', value: (v, r) => (10 * r.Q * v.e) / r.h },
        { name: 'fullTemperature', value: (v, r) => (1e5 * v.M * v.c * v.b) / (v.e * r.h) },
        { name: 'lossShare', value: (v, r) => (1e5 * r.Q) / ((100 - v.e) * r.h) },
        { name: 'toHundred', value: (v, r) => (1e5 * v.M * v.c * (100 - v.a)) / (v.e * r.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `Heat for the concrete: ${g(1000 * v.M)}(${v.c})(${v.b} − ${v.a}) = ${g(1000 * r.Q)} kJ.`,
    `One kilogram of steam gives 2257 + 4.19(100 − ${v.b}) = ${g(r.h)} kJ, of which ${g((r.h * v.e) / 100)} kJ reach the concrete.`,
    `Steam: ${g(1000 * r.Q)}/${g((r.h * v.e) / 100)} = ${say(r.S)} kg. Nearly all of the heat comes from the condensing, not from the hot water. The concrete must be warmed slowly, or it cracks.`,
  ],

  refs: ['Physics: heat, latent heat'],

  // Hand-solved: 5 t, 0.9, 28 to 60 degrees, 50%: 144 000/1212.3 = 118.78.
  reference_instance: { vars: { M: 5, c: 0.9, a: 28, b: 60, e: 50 }, answers: ['119'] },

  status: 'verified',
  bank_version: null,
};
