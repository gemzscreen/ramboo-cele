// HGE-SOIL-LIMIT-001 — two trials in the Casagrande cup: flow index, plasticity index, toughness index.
// Situation. Original scenario and wording (ROADMAP §3).
import { liquidLimitTwo } from '../../../js/models/liquidLimitTwo.js';
import { figLiquidLimit } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-LIMIT-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.index-properties',
  archetype: 'Two trials in the Casagrande cup: flow index, plasticity index, toughness index',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N1: { min: 15, max: 21, step: 1, unit: 'blows' },
    w1: { min: 40, max: 64, step: 0.5, unit: '%' },
    N2: { min: 29, max: 35, step: 1, unit: 'blows' },
    w2: { min: 36, max: 60, step: 0.5, unit: '%' },
    PL: { min: 18, max: 30, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the water contents differ by 2.5 to 6 points', test: (v) => v.w1 - v.w2 >= 2.5 && v.w1 - v.w2 <= 6 },
    { rule: 'toughness index from 0.6 to 3', test: (v) => { let r; try { r = liquidLimitTwo(v); } catch { return false; } return r.It >= 0.6 && r.It <= 3; } },
    { rule: 'plasticity index from 12 to 35', test: (v) => { let r; try { r = liquidLimitTwo(v); } catch { return false; } return r.PI >= 12 && r.PI <= 35; } },
  ],

  stem: 'Two trials were made on a clay in the Casagrande cup. In the first, the groove closed after {N1} blows at a water content of {w1}%. In the second, it closed after {N2} blows at a water content of {w2}%. The plastic limit of the clay is {PL}%. Take the flow curve as a straight line on a plot of water content against the logarithm of the number of blows.',

  figure: figLiquidLimit,
  model: liquidLimitTwo,
  live: null,

  items: [
    {
      ask: 'Determine the flow index of the clay, in percent per log cycle.',
      pick: 'If', unit: '%', sig: 3,
      distractors: [
        { name: 'usedNaturalLog', value: (v, r) => (v.w1 - v.w2) / Math.log(v.N2 / v.N1) },
        { name: 'usedLogOfDifference', value: (v, r) => (v.w1 - v.w2) / Math.log10(v.N2 - v.N1) },
        { name: 'gaveDifference', value: (v, r) => v.w1 - v.w2 },
        { name: 'gaveLiquidLimit', value: (v, r) => r.LL },
      ],
    },
    {
      ask: 'Determine the plasticity index of the clay.',
      pick: 'PI', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveLiquidLimit', value: (v, r) => r.LL },
        { name: 'usedFirstTrial', value: (v, r) => v.w1 - v.PL },
        { name: 'usedSecondTrial', value: (v, r) => v.w2 - v.PL },
        { name: 'gavePlasticLimit', value: (v, r) => v.PL },
      ],
    },
    {
      ask: 'Determine the toughness index of the clay.',
      pick: 'It', unit: '', sig: 3,
      distractors: [
        { name: 'invertedTheRatio', value: (v, r) => r.If / r.PI },
        { name: 'usedLiquidLimit', value: (v, r) => r.LL / r.If },
        { name: 'usedPlasticLimit', value: (v, r) => v.PL / r.If },
        { name: 'usedNaturalLog', value: (v, r) => (r.PI * Math.log(v.N2 / v.N1)) / (v.w1 - v.w2) },
        { name: 'usedHalf', value: (v, r) => r.It / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Flow index: the slope of the flow line. I<sub>f</sub> = (${v.w1} − ${v.w2})/log(${v.N2}/${v.N1}) = ${g(v.w1 - v.w2)}/${g(Math.log10(v.N2 / v.N1))} = ${say(r.If)}%.`,
    `Liquid limit, at 25 blows: LL = ${v.w1} − ${g(r.If)} log(25/${v.N1}) = ${g(r.LL)}%.`,
    `Plasticity index: PI = LL − PL = ${g(r.LL)} − ${v.PL} = ${say(r.PI)}%.`,
    `Toughness index: I<sub>t</sub> = PI/I<sub>f</sub> = ${g(r.PI)}/${g(r.If)} = ${say(r.It)}.`,
  ],

  refs: ['Liquid limit by the Casagrande cup: the water content at 25 blows', 'Flow index and toughness index of a clay'],

  // Hand-solved: 5/0.30103 = 16.61; 54 - 16.61(0.16749) = 51.22, less 27 = 24.22; 24.22/16.61 = 1.458.
  reference_instance: { vars: { N1: 17, w1: 54, N2: 34, w2: 49, PL: 27 }, answers: ['16.6', '24.2', '1.46'] },

  status: 'verified',
  bank_version: null,
};
