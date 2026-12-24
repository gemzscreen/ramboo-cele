// MSTE-ECON-PRICECUT-001 — lower price: rise of the number sold that keeps the profit.
// Single item. Original scenario and wording (ROADMAP §3).
import { priceCut } from '../../../js/models/priceCut.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-PRICECUT-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Lower price: rise of the number sold that keeps the profit',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 200, max: 500, step: 10, unit: 'pesos' },
    V: { min: 100, max: 350, step: 10, unit: 'pesos' },
    c: { min: 5, max: 15, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the margin falls by a fifth to three fifths', test: (v) => { const k = (v.P * v.c) / 100 / (v.P - v.V); return k >= 0.2 && k <= 0.6; } },
  ],

  stem: 'A plant sells a concrete product at {P} pesos. Each piece costs {V} pesos to make and deliver, and the fixed costs do not change with the number sold. To meet a new competitor, the plant wants to lower the price by {c}%.',

  figure: null,
  model: priceCut,
  live: null,

  items: [
    {
      ask: 'By how many percent must the number sold rise to keep the same profit?',
      pick: 'x', unit: '%', sig: 3,
      distractors: [
        { name: 'usedOldMargin', value: (v, r) => (v.P * v.c) / r.m0 },
        { name: 'sameAsCut', value: (v, r) => v.c },
        { name: 'priceOnly', value: (v, r) => (100 * v.c) / (100 - v.c) },
        { name: 'ratioOfMargins', value: (v, r) => (100 * r.m0) / r.m1 },
        { name: 'usedCost', value: (v, r) => (v.P * v.c) / v.V },
        { name: 'halfOnly', value: (v, r) => r.x / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `Each piece now leaves ${v.P} − ${v.V} = ${r.m0} pesos for fixed costs and profit. At the new price it leaves ${g(v.P * (1 - v.c / 100))} − ${v.V} = ${g(r.m1)} pesos.`,
    `The number sold must grow in the ratio ${r.m0}/${g(r.m1)} = ${g(r.m0 / r.m1)}, a rise of ${say(r.x)}%. A small cut of the price can need a large rise in sales.`,
  ],

  refs: ['Engineering economy: break-even, contribution margin'],

  // Hand-solved: 40/30 - 1.
  reference_instance: { vars: { P: 300, V: 200, c: 10 }, answers: ['42.9'] },

  status: 'verified',
  bank_version: null,
};
