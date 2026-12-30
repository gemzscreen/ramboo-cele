// MSTE-CM-RESTPACE-001 — job over its budget so far: cost performance that the rest of the work needs.
// Single item. Original scenario and wording (ROADMAP §3).
import { toComplete } from '../../../js/models/toComplete.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-RESTPACE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Job over its budget so far: cost performance that the rest of the work needs',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 30, max: 180, step: 2, unit: 'million pesos' },
    A: { min: 8, max: 120, step: 1, unit: 'million pesos' },
    p: { min: 25, max: 70, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'some money lost, but still to be saved', test: (v) => { let r; try { r = toComplete(v); } catch { return false; } return r.k >= 0.8 && r.k <= 0.96 && r.T <= 1.35; } },
  ],

  stem: 'A job has a budget of {B} million pesos. It is {p}% complete, measured by the budgeted cost of the work, and {A} million pesos have been spent. The manager still wants to finish within the budget. The cost performance is the budgeted cost of some work divided by its actual cost.',

  figure: null,
  model: toComplete,
  live: null,

  items: [
    {
      ask: 'What cost performance must the rest of the work reach?',
      pick: 'T', unit: '', sig: 3,
      distractors: [
        { name: 'soFar', value: (v, r) => r.k },
        { name: 'turnedSoFar', value: (v, r) => 1 / r.k },
        { name: 'turned', value: (v, r) => 1 / r.T },
        { name: 'whole', value: (v, r) => (v.B - v.A) / v.B + (v.B - r.E) / v.B },
        { name: 'needPlusLoss', value: (v, r) => 1 + (r.T - 1) / 2 },
        { name: 'doubleLoss', value: (v, r) => 1 + 2 * (r.T - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.012 * r.T,
    },
  ],

  solution: (v, r) => [
    `Budgeted cost of the work done: ${v.p / 100}(${v.B}) = ${g(r.E)} million pesos. So far the performance is ${g(r.E)}/${v.A} = ${g(r.k)}.`,
    `Work left: ${v.B} − ${g(r.E)} = ${g(v.B - r.E)} million pesos. Money left: ${v.B} − ${v.A} = ${g(v.B - v.A)} million pesos.`,
    `Needed: ${g(v.B - r.E)}/${g(v.B - v.A)} = ${say(r.T)}. ${r.T >= 1.12 ? 'A job that has run at ' + g(r.k) + ' will hardly reach this, so the budget should be reviewed now.' : 'This is a clear change from ' + g(r.k) + ', so the reasons for the loss must be found first.'}`,
  ],

  refs: ['Construction management: earned value'],

  // Hand-solved: 50, 22 spent, 40%: 1.0714.
  reference_instance: { vars: { B: 50, A: 22, p: 40 }, answers: ['1.07'] },

  status: 'verified',
  bank_version: null,
};
