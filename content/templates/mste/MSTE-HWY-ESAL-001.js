// MSTE-HWY-ESAL-001 — standard axle loads over the life of a pavement.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { axleLoads } from '../../../js/models/axleLoads.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-HWY-ESAL-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Standard axle loads over the life of a pavement',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 150, max: 900, step: 25, unit: 'trucks/day' },
    F: { min: 0.8, max: 2.4, step: 0.1, unit: 'axles' },
    g: { min: 2, max: 8, step: 1, unit: '%' },
    n: { min: 10, max: 25, step: 5, unit: 'years' },
  },
  constraints: [
  ],

  stem: 'In its first year, the design lane of a new road will carry an average of {T} trucks a day. The number of trucks will then grow by {g}% every year. One truck does the damage of {F} standard axles of 80 kN. The pavement is designed for {n} years.',

  figure: null,
  model: axleLoads,
  live: null,

  items: [
    {
      ask: 'Determine the number of standard axles the design lane carries in the design life, in millions.',
      pick: 'W', unit: 'million axles', sig: 3,
      distractors: [
        { name: 'leftOutGrowth', value: (v, r) => (r.first * v.n) / 1e6 },
        { name: 'leftOutTruckFactor', value: (v, r) => r.W / v.F },
        { name: 'usedLastYearTraffic', value: (v, r) => (r.first * v.n * (1 + v.g / 100) ** (v.n - 1)) / 1e6 },
        { name: 'usedPresentWorthFactor', value: (v, r) => (r.first * (1 - (1 + v.g / 100) ** -v.n)) / (v.g / 100) / 1e6 },
        { name: 'usedSimpleGrowth', value: (v, r) => (r.first * v.n * (1 + (v.g / 100) * v.n)) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `First year: 365(${v.T})(${v.F}) = ${c(Math.round(r.first))} standard axles.`,
    `Growth factor: [(1 + ${p(v.g / 100)})<sup>${v.n}</sup> − 1]/${p(v.g / 100)} = ${g(r.factor)}.`,
    `Total: ${c(Math.round(r.first))}(${g(r.factor)}) = ${c(Math.round(r.W * 1e6))}, or ${f(r.W)} million standard axles.`,
  ],

  refs: ['AASHTO: equivalent single axle loads with a growth factor'],

  // Hand-solved: 233 600(29.7781) = 6 956 000.
  reference_instance: { vars: { T: 400, F: 1.6, g: 4, n: 20 }, answers: ['6.96'] },

  status: 'verified',
  bank_version: null,
};
