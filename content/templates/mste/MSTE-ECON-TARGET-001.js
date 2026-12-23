// MSTE-ECON-TARGET-001 — output for a wanted profit after tax.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { targetProfit } from '../../../js/models/targetProfit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-TARGET-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Output for a wanted profit after tax',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 150, max: 500, step: 25, unit: 'thousand pesos' },
    p: { min: 20, max: 30, step: 1, unit: 'pesos' },
    c: { min: 11, max: 20, step: 1, unit: 'pesos' },
    G: { min: 60, max: 240, step: 15, unit: 'thousand pesos' },
    t: { min: 20, max: 25, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'each block earns 5 to 12 pesos', test: (v) => v.p - v.c >= 5 && v.p - v.c <= 12 },
    { rule: 'the profit is at least 0.3 of the fixed cost', test: (v) => v.G >= 0.3 * v.F && v.G <= v.F },
  ],

  stem: 'A plant makes concrete hollow blocks that sell for ₱{p} each. Materials, labor and power cost ₱{c} for each block, and the fixed costs are ₱{F:pesos} a month. Income tax takes {t}% of the profit.',

  figure: null,
  model: targetProfit,
  live: null,

  items: [
    {
      ask: 'About how many blocks must be sold in a month for a profit of ₱{G:pesos} after tax?',
      pick: 'n', unit: 'blocks', sig: 3,
      distractors: [
        { name: 'leftOutTax', value: (v, r) => (1000 * (v.F + v.G)) / (v.p - v.c) },
        { name: 'gaveBreakEven', value: (v, r) => r.n0 },
        { name: 'reducedTheProfit', value: (v, r) => (1000 * (v.F + v.G * (1 - v.t / 100))) / (v.p - v.c) },
        { name: 'taxedTheFixedCost', value: (v, r) => (1000 * (v.F + v.G)) / (1 - v.t / 100) / (v.p - v.c) },
        { name: 'leftOutFixedCost', value: (v, r) => (1000 * r.before) / (v.p - v.c) },
      ],
    },
  ],

  solution: (v, r) => [
    `The profit before tax must be ${v.G}/(1 − ${v.t / 100}) = ${g(r.before)} thousand pesos.`,
    `Each block leaves ${v.p} − ${v.c} = ₱${v.p - v.c} for fixed costs and profit.`,
    `Blocks = 1000(${v.F} + ${g(r.before)})/${v.p - v.c} = ${say(r.n)}, to three figures.`,
    `The plant breaks even at about ${g(Math.round(r.n0))} blocks.`,
  ],

  refs: ['Engineering economy: break-even analysis with tax'],

  // Hand-solved: 90/0.75 = 120; 420 000/8 = 52 500.
  reference_instance: { vars: { F: 300, p: 25, c: 17, G: 90, t: 25 }, answers: ['52500'] },

  status: 'verified',
  bank_version: null,
};
