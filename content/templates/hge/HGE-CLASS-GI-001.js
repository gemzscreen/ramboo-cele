// HGE-CLASS-GI-001 — liquidity index, A-line and AASHTO group index of a fine-grained soil.
// Situation. Original scenario and wording (ROADMAP §3).
import { soilIndex } from '../../../js/models/soilIndex.js';
import { figConsistency } from '../../../js/figures/earthworks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-CLASS-GI-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.aashto',
  archetype: 'Classification of a fine-grained soil: liquidity index, A-line, AASHTO group index',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    LL: { min: 42, max: 70, step: 1, unit: '%' },
    PL: { min: 16, max: 28, step: 1, unit: '%' },
    w: { min: 25, max: 50, step: 1, unit: '%' },
    F: { min: 55, max: 95, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the soil plots 3 to 12 points above the A-line', test: (v) => { const a = soilIndex(v).above; return a >= 3 && a <= 12; } },
    { rule: 'liquidity index between 0.2 and 0.8', test: (v) => { const L = soilIndex(v).LI; return L >= 0.2 && L <= 0.8; } },
  ],

  stem: 'Tests on a clayey soil from a proposed road alignment gave a liquid limit of {LL}%, a plastic limit of {PL}% and a natural water content of {w}%. Of the soil, {F}% passes the No. 200 (0.075 mm) sieve. '
    + 'On the plasticity chart the A-line is PI = 0.73(LL − 20). The AASHTO group index is GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10), where F is the percentage passing the No. 200 sieve. The group index has no upper limit.',

  figure: figConsistency,
  model: soilIndex,
  live: null,

  items: [
    {
      ask: 'Determine the liquidity index of the soil.',
      pick: 'LI', unit: '', sig: 3,
      distractors: [
        { name: 'gaveConsistencyIndex', value: (v, r) => 1 - r.LI },
        { name: 'dividedByLiquidLimit', value: (v) => (v.w - v.PL) / v.LL },
        { name: 'forgotPlasticLimit', value: (v) => v.w / v.LL },
        { name: 'dividedWaterByPlasticityIndex', value: (v, r) => v.w / r.PI },
        { name: 'dividedByPlasticLimit', value: (v) => (v.w - v.PL) / v.PL },
      ],
    },
    {
      ask: 'By how many percentage points of plasticity index does the soil plot above the A-line?',
      pick: 'above', unit: '', sig: 3,
      distractors: [
        { name: 'gaveAlineValue', value: (v, r) => r.aLine },
        { name: 'forgotToSubtractTwenty', value: (v, r) => Math.abs(r.PI - 0.73 * v.LL) },
        { name: 'usedPlasticLimit', value: (v, r) => Math.abs(v.PL - r.aLine) },
        { name: 'usedULine', value: (v, r) => Math.abs(0.9 * (v.LL - 8) - r.PI) },
        { name: 'gavePlasticityIndex', value: (v, r) => r.PI },
      ],
    },
    {
      ask: 'Determine the group index before it is rounded to a whole number.',
      pick: 'GI', unit: '', sig: 3,
      distractors: [
        { name: 'usedPlasticLimitForPI', value: (v, r) => r.g1 + 0.01 * (v.F - 15) * (v.PL - 10) },
        { name: 'firstTermOnly', value: (v, r) => r.g1 },
        { name: 'secondTermOnly', value: (v, r) => r.g2 },
        { name: 'used15InFirstTerm', value: (v, r) => ((v.F - 15) * r.g1) / (v.F - 35) + r.g2 },
        { name: 'forgotToSubtractTen', value: (v, r) => r.g1 + 0.01 * (v.F - 15) * r.PI },
      ],
    },
  ],

  solution: (v, r) => [
    `Plasticity index: PI = LL − PL = ${v.LL} − ${v.PL} = ${r.PI}%.`,
    `Liquidity index: LI = (w − PL)/PI = (${v.w} − ${v.PL})/${r.PI} = ${f(r.LI)}. It is 0 at the plastic limit and 1 at the liquid limit.`,
    `A-line at LL = ${v.LL}: 0.73(${v.LL} − 20) = ${g(r.aLine)}. The soil plots ${r.PI} − ${g(r.aLine)} = ${f(r.above)} points above it, so it is a clay (${v.LL >= 50 ? 'CH, since LL is 50 or more' : 'CL, since LL is below 50'}).`,
    `Group index: (${v.F} − 35)[0.2 + 0.005(${v.LL} − 40)] + 0.01(${v.F} − 15)(${r.PI} − 10) = ${g(r.g1)} + ${g(r.g2)} = ${f(r.GI)}.`,
    'The higher the group index, the poorer the soil is as a subgrade. In a report it is written as a whole number.',
  ],

  refs: ['Unified Soil Classification System: A-line, PI = 0.73(LL − 20)', 'AASHTO M 145: group index'],

  // Hand-solved: PI = 28; LI = 14/28 = 0.5; A-line 21.9, 6.1 above; GI = 47(0.25) + 0.67(18) = 11.75 + 12.06 = 23.81.
  reference_instance: { vars: { LL: 50, PL: 22, w: 36, F: 82 }, answers: ['0.500', '6.10', '23.8'] },

  status: 'verified',
  bank_version: null,
};
