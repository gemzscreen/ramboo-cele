// HGE-SOIL-LIQUIDITY-001 — clay with coarse sand: water content of the fine part, liquidity index, water content at the plastic limit.
// Situation. Original scenario and wording (ROADMAP §3).
import { finePartLimits } from '../../../js/models/finePartLimits.js';
import { figLimitScale } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-LIQUIDITY-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.index-properties',
  archetype: 'Clay with coarse sand: water content of the fine part, liquidity index, water content at the plastic limit',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w: { min: 15, max: 40, step: 1, unit: '%' },
    C: { min: 10, max: 45, step: 1, unit: '%' },
    LL: { min: 40, max: 75, step: 1, unit: '%' },
    PL: { min: 16, max: 30, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a plastic clay', test: (v) => v.LL - v.PL >= 15 },
    { rule: 'the fine part is between its limits', test: (v) => { let r; try { r = finePartLimits(v); } catch { return false; } return r.LI >= 0.1 && r.LI <= 0.95; } },
    { rule: 'the sand matters', test: (v) => (v.w - v.PL) / (v.LL - v.PL) <= 0.85 * (((100 * v.w) / (100 - v.C) - v.PL) / (v.LL - v.PL)) },
  ],

  stem: 'A clay from a building site has coarse sand grains in it. The natural water content of the whole soil is {w}%. By dry mass, {C}% of the soil stays on the No. 40 sieve. The limits are measured on the part that passes this sieve: the liquid limit is {LL}% and the plastic limit is {PL}%. The coarse grains hold no water.',

  figure: figLimitScale,
  model: finePartLimits,
  live: null,

  items: [
    {
      ask: 'Determine the natural water content of the part that passes the No. 40 sieve.',
      pick: 'f', unit: '%', sig: 3,
      distractors: [
        { name: 'whole', value: (v, r) => v.w },
        { name: 'multiplied', value: (v, r) => (v.w * (100 - v.C)) / 100 },
        { name: 'coarsePart', value: (v, r) => (100 * v.w) / v.C },
        { name: 'added', value: (v, r) => v.w + v.C },
        { name: 'plusShare', value: (v, r) => v.w * (1 + v.C / 100) },
        { name: 'halfShare', value: (v, r) => (100 * v.w) / (100 - v.C / 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the liquidity index of this part.',
      pick: 'LI', unit: '', sig: 3,
      distractors: [
        { name: 'wholeSoil', value: (v, r) => (v.w - v.PL) / r.PI },
        { name: 'consistency', value: (v, r) => 1 - r.LI },
        { name: 'overLiquid', value: (v, r) => (r.f - v.PL) / v.LL },
        { name: 'overPlastic', value: (v, r) => (r.f - v.PL) / v.PL },
        { name: 'ratio', value: (v, r) => r.f / v.LL },
        { name: 'noPlastic', value: (v, r) => r.f / r.PI },
        { name: 'multiplied', value: (v, r) => ((v.w * (100 - v.C)) / 100) / r.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.LI) >= Math.max(0.02, 0.03 * r.LI),
    },
    {
      ask: 'The soil dries. At what water content of the whole soil is the fine part at its plastic limit?',
      pick: 'w0', unit: '%', sig: 3,
      distractors: [
        { name: 'plasticLimit', value: (v, r) => v.PL },
        { name: 'divided', value: (v, r) => (100 * v.PL) / (100 - v.C) },
        { name: 'coarseShare', value: (v, r) => (v.PL * v.C) / 100 },
        { name: 'scaled', value: (v, r) => (v.PL * v.PL) / r.f },
        { name: 'liquid', value: (v, r) => (v.LL * (100 - v.C)) / 100 },
        { name: 'difference', value: (v, r) => r.f - v.PL },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w0) >= 0.03 * r.w0,
    },
  ],

  solution: (v, r) => [
    `Take 100 g of dry soil. It has ${v.w} g of water, and all of it is in the ${100 - v.C} g that pass the sieve. w = 100(${v.w})/${100 - v.C} = ${say(r.f)}%.`,
    `The plasticity index is ${v.LL} − ${v.PL} = ${r.PI}. LI = (${g(r.f)} − ${v.PL})/${r.PI} = ${say(r.LI)}. The clay is between its limits, so it is plastic. With the water content of the whole soil the index would come out too low, and the clay would look stiffer than it is.`,
    `At the plastic limit the fine part holds ${v.PL}% of its own dry mass: ${v.PL}(${100 - v.C})/100 = ${g(r.w0)} g of water in 100 g of dry soil. w = ${say(r.w0)}%. Below this value the clay crumbles when it is worked.`,
  ],

  refs: ['Soil mechanics: Atterberg limits, liquidity index'],

  // Hand-solved: 24%, 20%, 50 and 22: 30%; 8/28 = 0.285714; 17.6%.
  reference_instance: { vars: { w: 24, C: 20, LL: 50, PL: 22 }, answers: ['30.0', '0.286', '17.6'] },

  status: 'verified',
  bank_version: null,
};
