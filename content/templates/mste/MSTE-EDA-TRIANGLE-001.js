// MSTE-EDA-TRIANGLE-001 — cost with a lowest, a most likely and a highest value: chance to pass the budget.
// Single item. Original scenario and wording (ROADMAP §3).
import { triangleCost } from '../../../js/models/triangleCost.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-TRIANGLE-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Cost with a lowest, a most likely and a highest value: chance to pass the budget',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 8, max: 14, step: 1, unit: 'million' },
    c: { min: 12, max: 20, step: 1, unit: 'million' },
    b: { min: 20, max: 34, step: 1, unit: 'million' },
    x: { min: 15, max: 28, step: 1, unit: 'million' },
  },
  constraints: [
    { rule: 'the values are in order', test: (v) => v.c >= v.a + 2 && v.b >= v.c + 5 && v.x > v.c && v.x <= v.b - 2 },
    { rule: 'the chance is 5 to 45%', test: (v) => { let r; try { r = triangleCost(v); } catch { return false; } return r.p >= 5 && r.p <= 45; } },
    { rule: 'the long tail lies on the high side', test: (v) => v.b - v.c > v.c - v.a },
  ],

  stem: 'An estimator expects a bridge repair to cost at least ₱{a} million, most likely ₱{c} million, and at most ₱{b} million. The cost is taken to follow a triangular distribution with these three values. The budget is ₱{x} million.',

  figure: null,
  model: triangleCost,
  live: null,

  items: [
    {
      ask: 'What is the chance that the repair costs more than the budget?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'even', value: (v, r) => (100 * (v.b - v.x)) / (v.b - v.a) },
        { name: 'notSquared', value: (v, r) => (100 * (v.b - v.x)) / (v.b - v.c) },
        { name: 'withinBudget', value: (v, r) => 100 - r.p },
        { name: 'wholeBase', value: (v, r) => (100 * (v.b - v.x) ** 2) / (v.b - v.a) ** 2 },
        { name: 'highSideOnly', value: (v, r) => (100 * (v.b - v.x) ** 2) / (v.b - v.c) ** 2 },
        { name: 'halfOnly', value: (v, r) => r.p / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.p },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.p) >= 0.04 * r.p,
    },
  ],

  solution: (v, r) => [
    `The triangle has an area of 1, so its top is 2/(${v.b} − ${v.a}) = ${g(2 / (v.b - v.a))} at ₱${v.c} million.`,
    `Beyond the budget lies a smaller triangle with a base of ${v.b - v.x} and a height of ${g(2 / (v.b - v.a))}(${v.b - v.x}/${v.b - v.c}) = ${g((2 * (v.b - v.x)) / ((v.b - v.a) * (v.b - v.c)))}.`,
    `Its area is ${g(r.p / 100)}. In percent, the chance is ${say(r.p)}%. The mean cost is ₱${g(r.m)} million, above the most likely value.`,
  ],

  refs: ['Probability: triangular distribution'],

  // Hand-solved: 20%.
  reference_instance: { vars: { a: 10, c: 12, b: 20, x: 16 }, answers: ['20.0'] },

  status: 'verified',
  bank_version: null,
};
