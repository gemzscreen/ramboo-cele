// MSTE-QS-HAUL-001 — cost of hauling a cubic meter by dump truck.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { haulCost } from '../../../js/models/haulCost.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-HAUL-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Cost of hauling a cubic meter by dump truck',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 6, max: 16, step: 1, unit: 'm³' },
    L: { min: 3, max: 15, step: 1, unit: 'km' },
    v1: { min: 20, max: 35, step: 5, unit: 'km/h' },
    v2: { min: 30, max: 50, step: 5, unit: 'km/h' },
    f: { min: 6, max: 14, step: 1, unit: 'min' },
    R: { min: 1500, max: 2800, step: 100, unit: 'pesos' },
  },
  constraints: [
    { rule: 'the empty truck is faster', test: (v) => v.v2 >= v.v1 + 5 },
    { rule: 'the cost is 50 to 400 pesos', test: (v) => { let r; try { r = haulCost(v); } catch { return false; } return r.cost >= 50 && r.cost <= 400; } },
  ],

  stem: 'A dump truck carries {C} m³ of gravel over {L} km. It averages {v1} km/h loaded and {v2} km/h on the empty way back. Loading, dumping and turning take {f} minutes a trip. The truck with its driver and fuel costs ₱{R:comma} an hour, and in each paid hour it works 50 minutes.',

  figure: null,
  model: haulCost,
  live: null,

  items: [
    {
      ask: 'Determine the cost of hauling one cubic meter of gravel.',
      pick: 'cost', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'usedSixtyMinutes', value: (v, r) => (r.cost * 50) / 60 },
        { name: 'leftOutReturn', value: (v, r) => (v.R * (r.go + v.f)) / (50 * v.C) },
        { name: 'leftOutFixedTime', value: (v, r) => (v.R * (r.go + r.back)) / (50 * v.C) },
        { name: 'usedLoadedSpeedOnly', value: (v, r) => (v.R * (2 * r.go + v.f)) / (50 * v.C) },
        { name: 'gaveCostOfTonKilometer', value: (v, r) => r.cost / v.L },
      ],
    },
  ],

  solution: (v, r) => [
    `Loaded: 60(${v.L})/${v.v1} = ${g(r.go)} min. Empty: 60(${v.L})/${v.v2} = ${g(r.back)} min.`,
    `Cycle: ${g(r.go)} + ${g(r.back)} + ${v.f} = ${g(r.cycle)} min.`,
    `In a paid hour the truck makes 50/${g(r.cycle)} = ${g(50 / r.cycle)} trips and hauls ${g(50 / r.cycle)}(${v.C}) = ${g(r.out)} m³.`,
    `Cost: ${v.R}/${g(r.out)} = ₱${say(r.cost)} for each cubic meter.`,
  ],

  refs: ['Construction cost estimating: truck cycle time and hourly output'],

  // Hand-solved: 16 + 12 + 8 = 36 min; 13.889 m³/h; 2000/13.889 = 144.
  reference_instance: { vars: { C: 10, L: 8, v1: 30, v2: 40, f: 8, R: 2000 }, answers: ['144'] },

  status: 'verified',
  bank_version: null,
};
