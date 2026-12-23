// MSTE-PHYS-PUMPBILL-001 — electric pump: cost of the energy in a month.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pumpBill } from '../../../js/models/pumpBill.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-PHYS-PUMPBILL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Electric pump: cost of the energy in a month',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 20, max: 100, step: 5, unit: 'm³/h' },
    H: { min: 10, max: 35, step: 1, unit: 'm' },
    eff: { min: 50, max: 80, step: 5, unit: '%' },
    h: { min: 3, max: 10, step: 1, unit: 'hours' },
    c: { min: 9, max: 14, step: 0.5, unit: 'pesos' },
  },
  constraints: [
  ],

  stem: 'An electric pump delivers {Q} m³ of water an hour against a total head of {H} m. The pump and motor together have an efficiency of {eff}%. The pump runs {h} hours a day, and electricity costs ₱{c} per kilowatt-hour. Water weighs 9.81 kN/m³.',

  figure: null,
  model: pumpBill,
  live: null,

  items: [
    {
      ask: 'Determine the cost of the electricity for 30 days.',
      pick: 'cost', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'leftOutEfficiency', value: (v, r) => r.useful * v.h * 30 * v.c },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.useful * v.eff * v.h * 30 * v.c) / 100 },
        { name: 'gaveEnergy', value: (v, r) => r.E },
        { name: 'ranAllDay', value: (v, r) => r.P * 24 * 30 * v.c },
        { name: 'leftOutGravity', value: (v, r) => r.cost / 9.81 },
      ],
    },
  ],

  solution: (v, r) => [
    `Useful power: γQH = 9.81(${v.Q}/3600)(${v.H}) = ${g(r.useful)} kW. Electric power: ${g(r.useful)}/${p(v.eff / 100)} = ${g(r.P)} kW.`,
    `Energy: ${g(r.P)}(${v.h})(30) = ${g(r.E)} kWh. Cost: ${g(r.E)}(${v.c}) = ₱${c(Math.round(r.cost))}, or about ₱${f(r.cost)}.`,
  ],

  refs: ['Power = γQH/efficiency; energy = power × time'],

  // Hand-solved: 3.27/0.7 = 4.6714 kW; × 180 h = 840.86 kWh; × 12 = 10 090.
  reference_instance: { vars: { Q: 60, H: 20, eff: 70, h: 6, c: 12 }, answers: ['10100'] },

  status: 'verified',
  bank_version: null,
};
