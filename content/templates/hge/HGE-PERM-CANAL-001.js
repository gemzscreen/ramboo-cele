// HGE-PERM-CANAL-001 — seepage from a canal to a river through a layer of sand: flow, speed in the pores, days on the way.
// Situation. Original scenario and wording (ROADMAP §3).
import { canalToRiver } from '../../../js/models/canalToRiver.js';
import { figCanalRiver } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-CANAL-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Seepage from a canal to a river through a layer of sand: flow, speed in the pores, days on the way',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    k: { min: 4, max: 45, step: 1, unit: 'm/day' },
    b: { min: 2, max: 9, step: 0.5, unit: 'm' },
    L: { min: 100, max: 600, step: 20, unit: 'm' },
    h: { min: 1.5, max: 9, step: 0.5, unit: 'm' },
    n: { min: 25, max: 40, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the gradient is 0.008 to 0.05', test: (v) => v.h / v.L >= 0.008 && v.h / v.L <= 0.05 },
  ],

  stem: 'A canal and a river run side by side, {L} m apart. A level layer of sand {b} m thick joins them, with clay above and below it that lets no water through. The sand is full of water. Its coefficient of permeability is {k} m/day and its porosity is {n}%. The water in the canal stands {h} m higher than in the river.',

  figure: figCanalRiver,
  model: canalToRiver,
  live: null,

  items: [
    {
      ask: 'How much water does the canal lose to the river in a day along each 100 m of its length?',
      pick: 'Q', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'multipliedByPorosity', value: (v, r) => (r.Q * v.n) / 100 },
        { name: 'dividedByPorosity', value: (v, r) => (100 * r.Q) / v.n },
        { name: 'gaveLossForOneMeter', value: (v, r) => r.Q / 100 },
        { name: 'usedHeadForThickness', value: (v, r) => (100 * v.k * v.h * v.h) / v.L },
        { name: 'tookHalfOfHead', value: (v, r) => r.Q / 2 },
        { name: 'leftOutThickness', value: (v, r) => r.Q / v.b },
      ],
      valid: (x) => x > 0.5,
    },
    {
      ask: 'How fast does the water move through the pores of the sand?',
      pick: 'v', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'gaveDischargeVelocity', value: (v, r) => r.q },
        { name: 'multipliedByPorosity', value: (v, r) => (r.q * v.n) / 100 },
        { name: 'usedSolids', value: (v, r) => r.q / (1 - v.n / 100) },
        { name: 'usedVoidRatio', value: (v, r) => (r.q * (100 - v.n)) / v.n },
        { name: 'doubledSpeed', value: (v, r) => 2 * r.v },
        { name: 'doubledDischargeVelocity', value: (v, r) => (r.v * v.n) / 50 },
      ],
    },
    {
      ask: 'How many days does the water take from the canal to the river?',
      pick: 'T', unit: 'days', sig: 3,
      distractors: [
        { name: 'usedDischargeVelocity', value: (v, r) => v.L / r.q },
        { name: 'usedPermeabilityAsSpeed', value: (v, r) => v.L / v.k },
        { name: 'usedSolids', value: (v, r) => (v.L * (1 - v.n / 100)) / r.q },
        { name: 'usedPorosityTwice', value: (v, r) => (r.T * v.n) / 100 },
        { name: 'tookHalf', value: (v, r) => r.T / 2 },
        { name: 'usedVoidRatio', value: (v, r) => (v.L * v.n) / (100 - v.n) / r.q },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Hydraulic gradient: ${v.h}/${v.L} = ${g(r.i)}.`,
    `Discharge velocity: ${v.k}(${g(r.i)}) = ${g(r.q)} m/day. Along 100 m of canal the flow passes an area of ${g(100 * v.b)} m²: Q = ${g(r.q)}(${g(100 * v.b)}) = ${say(r.Q)} m³/day.`,
    `Water moves only through the pores, so its speed there is ${g(r.q)}/${v.n / 100} = ${say(r.v)} m/day.`,
    `Time: ${v.L}/${g(r.v)} = ${say(r.T)} days.`,
  ],

  refs: ['Soil mechanics: Darcy’s law, seepage velocity'],

  // Hand-solved: 4/200 = 0.02; 0.4(500) = 200; 0.4/0.25 = 1.60; 200/1.6 = 125.
  reference_instance: { vars: { k: 20, b: 5, L: 200, h: 4, n: 25 }, answers: ['200', '1.60', '125'] },

  status: 'verified',
  bank_version: null,
};
