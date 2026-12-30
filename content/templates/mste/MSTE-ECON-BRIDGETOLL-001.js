// MSTE-ECON-BRIDGETOLL-001 — toll bridge: toll for each vehicle that pays back the cost.
// Single item. Original scenario and wording (ROADMAP §3).
import { bridgeToll } from '../../../js/models/bridgeToll.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-BRIDGETOLL-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Toll bridge: toll for each vehicle that pays back the cost',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 200, max: 2000, step: 50, unit: 'million pesos' },
    U: { min: 4, max: 40, step: 1, unit: 'million pesos' },
    n: { min: 15, max: 30, step: 1, unit: 'years' },
    i: { min: 6, max: 12, step: 0.5, unit: '%' },
    V: { min: 3000, max: 24000, step: 500, unit: '' },
  },
  constraints: [
    { rule: 'a toll that drivers may pay', test: (v) => { let r; try { r = bridgeToll(v); } catch { return false; } return r.T >= 15 && r.T <= 120; } },
    { rule: 'upkeep of a usual size', test: (v) => v.U >= 0.01 * v.C && v.U <= 0.04 * v.C },
  ],

  stem: 'A bridge costs {C} million pesos and needs {U} million a year for upkeep. The cost shall be paid back by tolls within {n} years, with interest of {i}% a year. {V} vehicles cross the bridge each day, 365 days a year. Treat the tolls and the upkeep as paid at the end of each year.',

  figure: null,
  model: bridgeToll,
  live: null,

  items: [
    {
      ask: 'What toll must each vehicle pay?',
      pick: 'T', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'noUpkeep', value: (v, r) => (1e6 * r.A) / (365 * v.V) },
        { name: 'noInterest', value: (v, r) => (1e6 * (v.C / v.n + v.U)) / (365 * v.V) },
        { name: 'interestOnly', value: (v, r) => (1e6 * ((v.C * v.i) / 100 + v.U)) / (365 * v.V) },
        { name: 'simple', value: (v, r) => (1e6 * (v.C / v.n + (v.C * v.i) / 100 + v.U)) / (365 * v.V) },
        { name: 'sinkingFund', value: (v, r) => (1e6 * (r.A - (v.C * v.i) / 100 + v.U)) / (365 * v.V) },
        { name: 'workdays', value: (v, r) => (1e6 * (r.A + v.U)) / (300 * v.V) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.025 * r.T,
    },
  ],

  solution: (v, r) => [
    `Equal yearly payments for the bridge: ${v.C}(${v.i / 100})/[1 − ${g(1 + v.i / 100)}<sup>−${v.n}</sup>] = ${g(r.A)} million pesos.`,
    `With the upkeep ${g(r.A)} + ${v.U} = ${g(r.A + v.U)} million pesos a year. Vehicles in a year: 365(${v.V}) = ${g((365 * v.V) / 1e6)} million.`,
    `Toll: ${g(r.A + v.U)}/${g((365 * v.V) / 1e6)} = ${say(r.T)} pesos. A higher toll also sends some drivers to another road, so the number of vehicles must be estimated for this toll.`,
  ],

  refs: ['Engineering economics: capital recovery'],

  // Hand-solved: 800, 10, 20 years, 8%, 8000: 31.33.
  reference_instance: { vars: { C: 800, U: 10, n: 20, i: 8, V: 8000 }, answers: ['31.3'] },

  status: 'verified',
  bank_version: null,
};
