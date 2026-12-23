// MSTE-QS-BIDPRICE-001 — bid price built up from the direct cost.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { bidPrice } from '../../../js/models/bidPrice.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5);
const model = (v) => bidPrice({ ...v, t: 12 });

export default {
  id: 'MSTE-QS-BIDPRICE-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Build-up of a bid price: overhead, profit and value-added tax on the direct cost',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    DC: { min: 4, max: 60, step: 0.5, unit: 'million pesos' },
    o: { min: 8, max: 15, step: 1, unit: '%' },
    p: { min: 8, max: 12, step: 1, unit: '%' },
  },
  constraints: [],

  stem: 'The direct cost of a covered court is estimated at {DC} million pesos. The estimator adds {o}% of the direct cost for overhead and contingencies and {p}% of the direct cost for profit. A value-added tax of 12% is then applied to the sum.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the total bid price.',
      pick: 'total', unit: 'million pesos', sig: 4,
      distractors: [
        { name: 'forgotTheTax', value: (v, r) => r.sub },
        { name: 'taxedDirectCostOnly', value: (v, r) => r.sub + 0.12 * v.DC },
        { name: 'forgotBothMarkups', value: (v, r) => 1.12 * v.DC },
        { name: 'forgotTheProfit', value: (v, r) => (v.DC + r.over) * 1.12 },
        { name: 'forgotTheOverhead', value: (v, r) => (v.DC + r.profit) * 1.12 },
        { name: 'addedTheTaxTwice', value: (v, r) => (r.total * r.total) / r.sub },
      ],
    },
  ],

  solution: (v, r) => [
    `Overhead and contingencies: ${v.o}% of ${v.DC} = ${g(r.over)} million. Profit: ${v.p}% of ${v.DC} = ${g(r.profit)} million.`,
    `Sum before tax: ${v.DC} + ${g(r.over)} + ${g(r.profit)} = ${g(r.sub)} million pesos.`,
    `VAT: 12% of ${g(r.sub)} = ${g(r.tax)} million.`,
    `Bid price: ${formatSig(r.total, 4)} million pesos.`,
  ],

  refs: ['Cost estimating: bid price = (direct cost + overhead + profit) × (1 + VAT)'],

  // Hand-solved: 10(1 + 0.12 + 0.10) = 12.2; x 1.12 = 13.664.
  reference_instance: { vars: { DC: 10, o: 12, p: 10 }, answers: ['13.66'] },

  status: 'verified',
  bank_version: null,
};
