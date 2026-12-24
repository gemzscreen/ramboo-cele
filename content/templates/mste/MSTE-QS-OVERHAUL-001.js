// MSTE-QS-OVERHAUL-001 — earthwork with a long haul: total payment.
// Single item. Original scenario and wording (ROADMAP §3).
import { longHaul } from '../../../js/models/longHaul.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-OVERHAUL-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Earthwork with a long haul: total payment',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 2000, max: 12000, step: 500, unit: 'm³' },
    D: { min: 300, max: 900, step: 10, unit: 'm' },
    F: { min: 100, max: 200, step: 50, unit: 'm' },
    u: { min: 5, max: 15, step: 0.5, unit: 'pesos' },
    e: { min: 80, max: 200, step: 5, unit: 'pesos' },
  },
  constraints: [
    { rule: 'the overhaul matters', test: (v) => (v.u * (v.D - v.F)) / 100 >= 0.15 * v.e },
  ],

  stem: 'On a road job, {V} m³ of soil, measured in the cut, is moved to a fill. The haul distance between the centers of the cut and the fill is {D} m. The price for the excavation is {e} pesos for each cubic meter and includes a free haul of {F} m. Each cubic meter that is hauled farther is paid {u} pesos more for each 100 m beyond the free haul, in proportion.',

  figure: null,
  model: longHaul,
  live: null,

  items: [
    {
      ask: 'What is the total payment, in thousand pesos?',
      pick: 'Tk', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'noFreeHaul', value: (v, r) => (v.V * v.e + (v.V * v.D * v.u) / 100) / 1000 },
        { name: 'excavationOnly', value: (v, r) => (v.V * v.e) / 1000 },
        { name: 'overhaulOnly', value: (v, r) => r.O / 1000 },
        { name: 'freeHaulPaid', value: (v, r) => (v.V * v.e + (v.V * v.F * v.u) / 100) / 1000 },
        { name: 'oneStep', value: (v, r) => (v.V * (v.e + v.u)) / 1000 },
        { name: 'halfHaul', value: (v, r) => (v.V * v.e + r.O / 2) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Tk) >= 0.03 * r.Tk,
    },
  ],

  solution: (v, r) => [
    `Haul beyond the free part: ${v.D} − ${v.F} = ${v.D - v.F} m, or ${g((v.D - v.F) / 100)} times 100 m.`,
    `Overhaul: ${v.V}(${g((v.D - v.F) / 100)})(${v.u}) = ${g(r.O)} pesos.`,
    `Excavation: ${v.V}(${v.e}) = ${g(v.V * v.e)} pesos. Total: ${g(r.T)} pesos, or ${say(r.Tk)} thousand pesos.`,
  ],

  refs: ['Quantity surveying: earthwork, overhaul'],

  // Hand-solved: 600 + 120.
  reference_instance: { vars: { V: 5000, D: 450, F: 150, u: 8, e: 120 }, answers: ['720'] },

  status: 'verified',
  bank_version: null,
};
