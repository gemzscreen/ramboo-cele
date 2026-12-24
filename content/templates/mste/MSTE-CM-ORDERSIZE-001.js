// MSTE-CM-ORDERSIZE-001 — cement orders: number of bags in an order that costs the least.
// Single item. Original scenario and wording (ROADMAP §3).
import { orderSize } from '../../../js/models/orderSize.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-ORDERSIZE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Cement orders: number of bags in an order that costs the least',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 10000, max: 40000, step: 1000, unit: 'bags' },
    A: { min: 500, max: 2000, step: 100, unit: 'pesos' },
    H: { min: 8, max: 24, step: 1, unit: 'pesos' },
  },
  constraints: [
    { rule: '5 to 40 orders a year', test: (v) => { let r; try { r = orderSize(v); } catch { return false; } return r.N >= 5 && r.N <= 40; } },
  ],

  stem: 'A block plant uses {D} bags of cement a year at a steady rate. Each order costs {A} pesos for papers and delivery, whatever its size. To store one bag for a year costs {H} pesos. A new order arrives just when the store is empty.',

  figure: null,
  model: orderSize,
  live: null,

  items: [
    {
      ask: 'About how many bags should each order have so that the yearly cost of ordering and storing is the least?',
      pick: 'Q', unit: 'bags', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'usedFour', value: (v, r) => r.Q * Math.SQRT2 },
        { name: 'usedMonthlyUse', value: (v, r) => v.D / 12 },
        { name: 'gaveMeanStock', value: (v, r) => r.Q / 2 },
        { name: 'usedWeeklyUse', value: (v, r) => v.D / 52 },
        { name: 'doubledIt', value: (v, r) => 2 * r.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
  ],

  solution: (v, r) => [
    `The mean stock is half of an order, Q/2. Yearly cost: C = ${v.D}(${v.A})/Q + ${v.H}Q/2.`,
    `dC/dQ = 0 gives Q² = 2(${v.D})(${v.A})/${v.H} = ${g(2 * v.D * v.A / v.H)}.`,
    `Q = ${say(r.Q)} bags, about ${g(r.N)} orders a year. The cost is then ${g(r.C)} pesos a year, half of it for orders and half for storage.`,
  ],

  refs: ['Construction management: economic order quantity'],

  // Hand-solved: √3 600 000 = 1897.
  reference_instance: { vars: { D: 20000, A: 900, H: 10 }, answers: ['1900'] },

  status: 'verified',
  bank_version: null,
};
