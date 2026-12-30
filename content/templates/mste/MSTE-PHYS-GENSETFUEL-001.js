// MSTE-PHYS-GENSETFUEL-001 — diesel generator of a site: fuel for a day from its efficiency.
// Single item. Original scenario and wording (ROADMAP §3).
import { gensetFuel } from '../../../js/models/gensetFuel.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-GENSETFUEL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Diesel generator of a site: fuel for a day from its efficiency',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 20, max: 140, step: 5, unit: 'kW' },
    t: { min: 6, max: 14, step: 1, unit: 'h' },
    e: { min: 26, max: 38, step: 1, unit: '%' },
    q: { min: 35, max: 37, step: 0.5, unit: 'MJ/L' },
  },
  constraints: [
  ],

  stem: 'A generator supplies a building site with a mean electric power of {P} kW for {t} hours a day. It turns {e}% of the heat of its fuel into electric energy. One liter of diesel gives {q} MJ of heat.',

  figure: null,
  model: gensetFuel,
  live: null,

  items: [
    {
      ask: 'How many liters of diesel does it need a day?',
      pick: 'V', unit: 'L', sig: 3,
      distractors: [
        { name: 'noEfficiency', value: (v, r) => r.E / v.q },
        { name: 'efficiencyTimes', value: (v, r) => (r.E * v.e) / (100 * v.q) },
        { name: 'lossShare', value: (v, r) => r.E / (v.q * (1 - v.e / 100)) },
        { name: 'noHours', value: (v, r) => (100 * v.P * v.t) / (v.e * v.q) },
        { name: 'twice', value: (v, r) => 2 * r.V },
        { name: 'lossAdded', value: (v, r) => (r.E * (2 - v.e / 100)) / v.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Electric energy: ${v.P} kW × ${v.t} h = ${g(v.P * v.t)} kWh = ${g(r.E)} MJ.`,
    `Heat from the fuel: ${g(r.E)}/${v.e / 100} = ${g(r.H)} MJ.`,
    `Fuel: ${g(r.H)}/${v.q} = ${say(r.V)} L. The other ${100 - v.e}% leaves with the exhaust and the cooling air. A generator that is much too large runs at a lower efficiency still.`,
  ],

  refs: ['Physics: energy, efficiency'],

  // Hand-solved: 60 kW, 10 h, 30%, 36 MJ: 7200/36 = 200.
  reference_instance: { vars: { P: 60, t: 10, e: 30, q: 36 }, answers: ['200'] },

  status: 'verified',
  bank_version: null,
};
