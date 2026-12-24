// MSTE-ECON-REPLACE-001 — machine with rising running cost: year in which it is best replaced.
// Single item. Original scenario and wording (ROADMAP §3).
import { machineLife } from '../../../js/models/machineLife.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-REPLACE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Machine with rising running cost: year in which it is best replaced',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 600, max: 3000, step: 50, unit: 'thousand pesos' },
    a: { min: 80, max: 300, step: 10, unit: 'thousand pesos' },
    g: { min: 30, max: 120, step: 5, unit: 'thousand pesos' },
  },
  constraints: [
    { rule: 'the best life is 5 to 10 years and clear', test: (v) => { let r; try { r = machineLife(v); } catch { return false; } return r.n >= 5 && r.n <= 10 && Math.abs(r.x * r.x - r.n * (r.n + 1)) > 1.5 && Math.abs(r.x * r.x - r.n * (r.n - 1)) > 1.5; } },
  ],

  stem: 'A concrete mixer costs {P} thousand pesos and has no resale value once it is used. It costs {a} thousand pesos to run and repair in the first year, and {g} thousand pesos more in each later year than in the year before. Interest is not counted.',

  figure: null,
  model: machineLife,
  live: null,

  items: [
    {
      ask: 'After how many whole years of use should it be replaced, so that its mean cost per year is the least?',
      pick: 'n', unit: 'years', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => Math.round(r.x / Math.SQRT2) },
        { name: 'oneYearMore', value: (v, r) => r.n + 1 },
        { name: 'oneYearLess', value: (v, r) => r.n - 1 },
        { name: 'twoYearsMore', value: (v, r) => r.n + 2 },
        { name: 'twoYearsLess', value: (v, r) => r.n - 2 },
        { name: 'usedFirstYearCost', value: (v, r) => Math.round(v.P / v.a) },
        { name: 'usedFour', value: (v, r) => Math.round(r.x * Math.SQRT2) },
        { name: 'threeYearsMore', value: (v, r) => r.n + 3 },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && x !== r.n,
    },
  ],

  solution: (v, r) => [
    `Mean yearly cost for n years: C = ${v.P}/n + ${v.a} + ${v.g}(n − 1)/2 thousand pesos.`,
    `The least value of the curve is where ${v.P}/n² = ${v.g}/2, so n = √(2 × ${v.P}/${v.g}) = ${g(r.x)} years.`,
    `Compare the whole years next to it: ${[r.n - 1, r.n, r.n + 1].map((n) => `${n} years give ${g(v.P / n + v.a + (v.g * (n - 1)) / 2)}`).join(', ')} thousand pesos a year. The best is ${r.n} years.`,
  ],

  refs: ['Engineering economy: economic life of equipment'],

  // Hand-solved: √45 = 6.71; 6 years 370, 7 years 368.6.
  reference_instance: { vars: { P: 900, a: 120, g: 40 }, answers: ['7'] },

  status: 'verified',
  bank_version: null,
};
