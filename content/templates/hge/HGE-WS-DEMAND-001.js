// HGE-WS-DEMAND-001 — population forecast, water demand and reservoir size for a town.
// Situation. Original scenario and wording (ROADMAP §3).
import { waterDemand } from '../../../js/models/waterDemand.js';
import { figPopulation } from '../../../js/figures/fluids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-WS-DEMAND-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Geometric population forecast, average daily demand, reservoir volume',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P1: { min: 15000, max: 40000, step: 1000, unit: '' },
    P2: { min: 20000, max: 60000, step: 1000, unit: '' },
    n: { min: 15, max: 25, step: 5, unit: 'years' },
    q: { min: 120, max: 200, step: 10, unit: 'L' },
    kd: { min: 1.3, max: 1.6, step: 0.1, unit: '' },
    s: { min: 20, max: 30, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'growth of 20% to 45% in ten years', test: (v) => v.P2 / v.P1 >= 1.2 && v.P2 / v.P1 <= 1.45 },
  ],

  stem: 'A town had {P1} people at one census and {P2} people at the next, ten years later. A water system is to be designed for the population expected {n} years after the second census, '
    + 'assuming geometric growth at the same yearly rate. The average use is {q} L per person per day. The maximum-day demand is {kd} times the average daily demand, and the reservoir must hold {s}% of the maximum-day demand.',

  figure: figPopulation,
  model: waterDemand,
  live: null,

  items: [
    {
      ask: 'Determine the design population.',
      pick: 'P', unit: 'people', sig: 3,
      distractors: [
        { name: 'usedArithmeticGrowth', value: (v, r) => r.linear },
        { name: 'startedFromFirstCensus', value: (v, r) => v.P1 * r.ratio ** (v.n / 10) },
        { name: 'usedSimpleYearlyRate', value: (v, r) => v.P2 * (1 + (r.ratio - 1) / 10) ** v.n },
        { name: 'countedYearsFromFirstCensus', value: (v, r) => v.P2 * r.ratio ** ((v.n + 10) / 10) },
        { name: 'grewForTenYearsOnly', value: (v, r) => v.P2 * r.ratio },
      ],
    },
    {
      ask: 'Determine the average daily demand in the design year.',
      pick: 'avg', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'gaveMaximumDay', value: (v, r) => r.maxDay },
        { name: 'usedPresentPopulation', value: (v) => (v.P2 * v.q) / 1000 },
        { name: 'usedArithmeticGrowth', value: (v, r) => (r.linear * v.q) / 1000 },
        { name: 'startedFromFirstCensus', value: (v, r) => (v.P1 * r.ratio ** (v.n / 10) * v.q) / 1000 },
        { name: 'dividedByPeakFactor', value: (v, r) => r.avg / v.kd },
      ],
    },
    {
      ask: 'Determine the volume of the reservoir.',
      pick: 'storage', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedAverageDay', value: (v, r) => (r.avg * v.s) / 100 },
        { name: 'usedPresentPopulation', value: (v) => (v.P2 * v.q * v.kd * v.s) / 1e5 },
        { name: 'usedArithmeticGrowth', value: (v, r) => (r.linear * v.q * v.kd * v.s) / 1e5 },
        { name: 'gaveMaximumDay', value: (v, r) => r.maxDay },
        { name: 'appliedPeakFactorTwice', value: (v, r) => r.storage * v.kd },
      ],
    },
  ],

  solution: (v, r) => [
    `In geometric growth the population is multiplied by the same factor every year. Over ten years the factor is ${v.P2}/${v.P1} = ${g(r.ratio)}, so the yearly factor is ${g(r.ratio)}<sup>1/10</sup> = ${g(1 + r.rate)}.`,
    `Design population: P = ${v.P2}(${g(r.ratio)})<sup>${v.n}/10</sup> = ${say(r.P)} people.`,
    `Average daily demand: ${g(r.P)}(${v.q})/1000 = ${say(r.avg)} m³/day.`,
    `Maximum-day demand: ${v.kd}(${g(r.avg)}) = ${g(r.maxDay)} m³/day.`,
    `Reservoir volume: ${v.s / 100}(${g(r.maxDay)}) = ${say(r.storage)} m³.`,
  ],

  refs: ['Water supply: geometric growth, P = P₀(1 + r)ⁿ', 'Average daily demand = population × use per person'],

  // Hand-solved: 1.25^1.5 = 1.397542; x 25000 = 34938.6; x 0.15 = 5240.8 m3/day; x 1.3 = 6813.0; x 0.25 = 1703.3 m3.
  reference_instance: { vars: { P1: 20000, P2: 25000, n: 15, q: 150, kd: 1.3, s: 25 }, answers: ['34900', '5240', '1700'] },

  status: 'verified',
  bank_version: null,
};
