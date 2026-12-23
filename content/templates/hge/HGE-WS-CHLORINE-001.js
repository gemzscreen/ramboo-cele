// HGE-WS-CHLORINE-001 — town that grows in a straight line: population, water on the largest day, chlorine powder.
// Situation. Original scenario and wording (ROADMAP §3).
import { chlorineTown } from '../../../js/models/chlorineTown.js';
import { figChlorineTown } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-CHLORINE-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Town that grows in a straight line: population, water on the largest day, chlorine powder',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P1: { min: 6000, max: 20000, step: 500, unit: 'persons' },
    P2: { min: 8000, max: 30000, step: 500, unit: 'persons' },
    n: { min: 5, max: 12, step: 1, unit: 'years' },
    m: { min: 5, max: 20, step: 1, unit: 'years' },
    q: { min: 100, max: 220, step: 10, unit: 'L' },
    k: { min: 1.2, max: 1.6, step: 0.1, unit: '' },
    c: { min: 1, max: 3.5, step: 0.5, unit: 'mg/L' },
    s: { min: 30, max: 70, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the town grows by 10 to 60% between the censuses', test: (v) => v.P2 >= 1.1 * v.P1 && v.P2 <= 1.6 * v.P1 },
    { rule: 'the growth is 5% a year or less', test: (v) => (v.P2 / v.P1) ** (1 / v.n) <= 1.05 },
  ],

  stem: 'A town had {P1:comma} people at one census and {P2:comma} people {n} years later. Assume that it keeps growing by the same number of people each year. A person uses {q} liters of water a day on average. On the day of largest use, the town needs {k} times the mean daily amount. The water gets a chlorine dose of {c} mg/L from a powder with {s}% available chlorine by mass.',

  figure: figChlorineTown,
  model: chlorineTown,
  live: null,

  items: [
    {
      ask: 'How many people will the town have {m} years after the second census?',
      pick: 'P', unit: 'persons', sig: 3,
      distractors: [
        { name: 'usedGrowthRate', value: (v, r) => v.P2 * (v.P2 / v.P1) ** (v.m / v.n) },
        { name: 'startedAtFirstCensus', value: (v, r) => v.P1 + r.a * v.m },
        { name: 'usedSimplePercent', value: (v, r) => v.P2 + (v.P2 * (v.P2 - v.P1) * v.m) / (v.P1 * v.n) },
        { name: 'addedOneGrowth', value: (v, r) => 2 * v.P2 - v.P1 },
        { name: 'gaveSecondCensus', value: (v, r) => v.P2 },
        { name: 'countedAllYears', value: (v, r) => v.P2 + r.a * (v.n + v.m) },
      ],
    },
    {
      ask: 'Determine the water needed on the day of largest use in that year.',
      pick: 'Q', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.Q / v.k },
        { name: 'usedSecondCensus', value: (v, r) => (v.P2 * v.q * v.k) / 1000 },
        { name: 'usedGrowthRate', value: (v, r) => (v.P2 * (v.P2 / v.P1) ** (v.m / v.n) * v.q * v.k) / 1000 },
        { name: 'usedFactorTwice', value: (v, r) => r.Q * v.k },
        { name: 'dividedByFactor', value: (v, r) => r.Q / v.k ** 2 },
        { name: 'usedAllYears', value: (v, r) => ((v.P2 + r.a * (v.n + v.m)) * v.q * v.k) / 1000 },
      ],
    },
    {
      ask: 'How much powder is needed on that day?',
      pick: 'W', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutStrength', value: (v, r) => r.Cl },
        { name: 'multipliedByStrength', value: (v, r) => (r.Cl * v.s) / 100 },
        { name: 'leftOutFactor', value: (v, r) => r.W / v.k },
        { name: 'usedRestOfPowder', value: (v, r) => (100 * r.Cl) / (100 - v.s) },
        { name: 'addedStrength', value: (v, r) => r.Cl * (1 + v.s / 100) },
        { name: 'usedFactorTwice', value: (v, r) => r.W * v.k },
        { name: 'addedRest', value: (v, r) => r.Cl * (2 - v.s / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Growth: (${v.P2} − ${v.P1})/${v.n} = ${g(r.a)} persons a year.`,
    `After ${v.m} more years: ${v.P2} + ${g(r.a)}(${v.m}) = ${say(r.P)} persons.`,
    `Largest day: ${g(r.P)}(${v.q})(${v.k})/1000 = ${say(r.Q)} m³.`,
    `1 mg/L is 1 g for each cubic meter, so the chlorine needed is ${g(r.Q)}(${v.c})/1000 = ${g(r.Cl)} kg.`,
    `Powder: ${g(r.Cl)}/${v.s / 100} = ${say(r.W)} kg.`,
  ],

  refs: ['Water supply: arithmetic growth, maximum daily demand, chlorine dose'],

  // Hand-solved: 15000 + 300(15) = 19500; 19500(0.150)(1.5) = 4387.5; 4387.5(2)/1000/0.65 = 13.5.
  reference_instance: { vars: { P1: 12000, P2: 15000, n: 10, m: 15, q: 150, k: 1.5, c: 2, s: 65 }, answers: ['19500', '4390', '13.5'] },

  status: 'verified',
  bank_version: null,
};
