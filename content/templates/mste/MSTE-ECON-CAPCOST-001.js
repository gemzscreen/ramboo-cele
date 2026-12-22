// MSTE-ECON-CAPCOST-001 — capitalized cost with upkeep and periodic replacement.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { capitalizedCost } from '../../../js/models/capitalizedCost.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-ECON-CAPCOST-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Capitalized cost: first cost, perpetual annual upkeep and periodic replacement',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 1000, max: 5000, step: 100, unit: 'thousand pesos' },
    A: { min: 40, max: 200, step: 10, unit: 'thousand pesos' },
    Rn: { min: 300, max: 2000, step: 50, unit: 'thousand pesos' },
    n: { min: 5, max: 15, step: 1, unit: 'years' },
    i: { min: 8, max: 14, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a replacement costs less than the first cost', test: (v) => v.Rn <= 0.7 * v.C },
    { rule: 'upkeep and renewals each matter', test: (v) => { const r = capitalizedCost(v); return r.renew >= 0.06 * r.total && r.upkeep >= 0.06 * r.total; } },
  ],

  stem: 'A town will build a small steel footbridge for {C} thousand pesos. Upkeep will cost {A} thousand pesos at the end of every year, and the deck must be replaced every {n} years at a cost of {Rn} thousand pesos each time. The bridge is to be kept in service forever, and money is worth {i}% a year.',

  figure: null,
  model: capitalizedCost,
  live: null,

  items: [
    {
      ask: 'Determine the capitalized cost of the bridge.',
      pick: 'total', unit: 'thousand pesos', sig: 4,
      distractors: [
        { name: 'ignoredReplacements', value: (v, r) => v.C + r.upkeep },
        { name: 'ignoredUpkeep', value: (v, r) => v.C + r.renew },
        { name: 'tookOneReplacementOnly', value: (v, r) => v.C + r.upkeep + v.Rn / (r.sink + 1) },
        { name: 'treatedReplacementAsYearly', value: (v, r) => v.C + r.upkeep + v.Rn / v.n / (v.i / 100) },
        { name: 'gaveFutureCostsOnly', value: (v, r) => r.upkeep + r.renew },
        { name: 'addedReplacementUndiscounted', value: (v, r) => v.C + r.upkeep + v.Rn },
      ],
    },
  ],

  solution: (v, r) => [
    'The capitalized cost is the sum that, invested today, would pay for everything forever.',
    `Upkeep forever: A/i = ${v.A}/${v.i / 100} = ${g(r.upkeep)}.`,
    `Replacements every ${v.n} years forever: R/[(1 + i)ⁿ − 1] = ${v.Rn}/(${1 + v.i / 100}<sup>${v.n}</sup> − 1) = ${v.Rn}/${g(r.sink)} = ${g(r.renew)}.`,
    `Total: ${v.C} + ${g(r.upkeep)} + ${g(r.renew)} = ${formatSig(r.total, 4)} thousand pesos.`,
  ],

  refs: ['Engineering economy: capitalized cost = C + A/i + R/[(1 + i)ⁿ − 1]'],

  // Hand-solved: 2000 + 80/0.1 = 800; 1.1^5 - 1 = 0.61051, 600/0.61051 = 982.785; total 3782.8.
  reference_instance: { vars: { C: 2000, A: 80, Rn: 600, n: 5, i: 10 }, answers: ['3783'] },

  status: 'draft',
  bank_version: null,
};
