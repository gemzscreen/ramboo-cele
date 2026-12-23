// HGE-CLASS-SANDMIX-001 — clay mixed with sand for a subgrade: group index, sand needed, group index of the mixture.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandForSubgrade } from '../../../js/models/sandForSubgrade.js';
import { figSandMix } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CLASS-SANDMIX-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.aashto',
  archetype: 'Clay mixed with sand for a subgrade: group index, sand needed, group index of the mixture',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F1: { min: 60, max: 90, step: 2, unit: '%' },
    F2: { min: 2, max: 10, step: 1, unit: '%' },
    LL: { min: 41, max: 58, step: 1, unit: '%' },
    PI: { min: 16, max: 32, step: 1, unit: '%' },
    s: { min: 60, max: 80, step: 5, unit: '%' },
    Pm: { min: 12, max: 17, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the limits suit a clay near the A-line', test: (v) => v.PI >= 0.73 * (v.LL - 20) && v.PI <= 0.9 * (v.LL - 8) && v.PI <= v.LL - 14 },
    { rule: 'both terms of the group index are within their limits', test: (v) => v.PI <= 30 },
    { rule: 'the mixture has 18 to 34% passing, below the limit for a granular material', test: (v) => { let r; try { r = sandForSubgrade(v); } catch { return false; } return r.F3 >= 18 && r.F3 <= 34; } },
    { rule: 'the mixture is less plastic than the clay', test: (v) => v.Pm <= 0.8 * v.PI },
  ],

  stem: 'The clay along a new road has a liquid limit of {LL}% and a plasticity index of {PI}%, and {F1}% of it passes the No. 200 sieve. Clean sand, of which {F2}% passes the No. 200 sieve, will be mixed into it to make a better subgrade. The AASHTO group index is GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10), where F is the percentage passing the No. 200 sieve. All shares are by dry mass.',

  figure: figSandMix,
  model: sandForSubgrade,
  live: null,

  items: [
    {
      ask: 'Determine the group index of the clay, before it is rounded to a whole number.',
      pick: 'GI', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutLiquidTerm', value: (v, r) => 0.01 * (v.F1 - 15) * (v.PI - 10) },
        { name: 'leftOutPlasticTerm', value: (v, r) => (v.F1 - 35) * (0.2 + 0.005 * (v.LL - 40)) },
        { name: 'usedLiquidLimitAlone', value: (v, r) => (v.F1 - 35) * (0.2 + 0.005 * v.LL) + 0.01 * (v.F1 - 15) * (v.PI - 10) },
        { name: 'switchedLimits', value: (v, r) => (v.F1 - 15) * (0.2 + 0.005 * (v.LL - 40)) + 0.01 * (v.F1 - 35) * (v.PI - 10) },
        { name: 'usedPlasticityAlone', value: (v, r) => (v.F1 - 35) * (0.2 + 0.005 * (v.LL - 40)) + 0.01 * (v.F1 - 15) * v.PI },
      ],
    },
    {
      ask: 'What share of the mixture must be sand, so that only 35% of the mixture passes the No. 200 sieve?',
      pick: 'x', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveClay', value: (v, r) => 100 - r.x },
        { name: 'tookSandAsClean', value: (v, r) => (100 * (v.F1 - 35)) / v.F1 },
        { name: 'tookShareOfClay', value: (v, r) => (100 * (v.F1 - 35)) / (35 - v.F2) },
        { name: 'subtractedShares', value: (v, r) => v.F1 - 35 },
        { name: 'usedPassingOfClay', value: (v, r) => (100 * 35) / v.F1 },
      ],
      valid: (x) => x < 100,
    },
    {
      ask: 'Another mixture is {s}% sand. Less than 35% of it passes the No. 200 sieve, its liquid limit is less than 40% and its plasticity index is {Pm}%, so it belongs to group A-2-6, for which only the second term of the group index counts. Determine its group index before rounding.',
      pick: 'GIm', unit: '', sig: 3,
      distractors: [
        { name: 'switchedShares', value: (v, r) => 0.01 * (v.F1 * v.s / 100 + v.F2 * (1 - v.s / 100) - 15) * (v.Pm - 10) },
        { name: 'usedThirtyFive', value: (v, r) => 0.01 * (35 - 15) * (v.Pm - 10) },
        { name: 'usedPlasticityAlone', value: (v, r) => 0.01 * (r.F3 - 15) * v.Pm },
        { name: 'leftOutFifteen', value: (v, r) => 0.01 * r.F3 * (v.Pm - 10) },
        { name: 'usedClayIndex', value: (v, r) => 0.01 * (r.F3 - 15) * (v.PI - 10) },
        { name: 'tookSandAsClean', value: (v, r) => 0.01 * Math.abs(v.F1 * (1 - v.s / 100) - 15) * (v.Pm - 10) },
      ],
    },
  ],

  solution: (v, r) => [
    `Clay: GI = (${v.F1} − 35)[0.2 + 0.005(${v.LL} − 40)] + 0.01(${v.F1} − 15)(${v.PI} − 10) = ${say(r.GI)}.`,
    `With a share x of sand: ${v.F1}(1 − x) + ${v.F2}x = 35, so x = (${v.F1} − 35)/(${v.F1} − ${v.F2}) = ${say(r.x)}%.`,
    `Mixture with ${v.s}% sand: F = ${v.F1}(${g(1 - v.s / 100)}) + ${v.F2}(${v.s / 100}) = ${g(r.F3)}%, which is not more than 35%.`,
    `GI = 0.01(${g(r.F3)} − 15)(${v.Pm} − 10) = ${say(r.GIm)}.`,
  ],

  refs: ['AASHTO M 145: group index and the partial group index for A-2-6 and A-2-7'],

  // Hand-solved: 45(0.25) + 0.01(65)(15) = 21; 45/75 = 60%; 0.01(12.5)(4) = 0.5.
  reference_instance: { vars: { F1: 80, F2: 5, LL: 50, PI: 25, s: 70, Pm: 14 }, answers: ['21.0', '60.0', '0.500'] },

  status: 'verified',
  bank_version: null,
};
