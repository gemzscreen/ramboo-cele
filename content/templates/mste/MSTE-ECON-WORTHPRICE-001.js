// MSTE-ECON-WORTHPRICE-001 — bar-cutting machine that saves labor: highest price worth paying.
// Single item. Original scenario and wording (ROADMAP §3).
import { worthPrice } from '../../../js/models/worthPrice.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-WORTHPRICE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Bar-cutting machine that saves labor: highest price worth paying',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 80, max: 300, step: 10, unit: 'thousand' },
    S: { min: 40, max: 200, step: 10, unit: 'thousand' },
    i: { min: 8, max: 18, step: 1, unit: '%' },
    n: { min: 4, max: 10, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'resale and saving differ', test: (v) => v.S !== v.A },
    { rule: 'the resale is worth less than two years of saving', test: (v) => v.S <= 2 * v.A && v.S >= 0.3 * v.A },
  ],

  stem: 'A machine that cuts and bends bars would save a contractor ₱{A} thousand a year, counted at the end of each year. After {n} years the contractor could sell it for ₱{S} thousand. The contractor wants a return of at least {i}% a year.',

  figure: null,
  model: worthPrice,
  live: null,

  items: [
    {
      ask: 'What is the highest price that is worth paying for the machine today?',
      pick: 'P', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutResale', value: (v, r) => v.A * r.a },
        { name: 'resaleNotDiscounted', value: (v, r) => v.A * r.a + v.S },
        { name: 'plainSum', value: (v, r) => v.A * v.n + v.S },
        { name: 'resaleSubtracted', value: (v, r) => v.A * r.a - v.S / r.q },
        { name: 'futureValue', value: (v, r) => r.P * r.q },
        { name: 'perpetual', value: (v, r) => (100 * v.A) / v.i },
        { name: 'oneYearLess', value: (v, r) => (v.A * (r.a - 1 / r.q)) + v.S / r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.02 * r.P,
    },
  ],

  solution: (v, r) => [
    `Savings: ${v.A}[1 − ${g(1 + v.i / 100)}^−${v.n}]/${v.i / 100} = ${v.A}(${g(r.a)}) = ${g(v.A * r.a)} thousand.`,
    `Resale: ${v.S}/${g(1 + v.i / 100)}^${v.n} = ${g(v.S / r.q)} thousand today.`,
    `${g(v.A * r.a)} + ${g(v.S / r.q)} = ${say(r.P)} thousand pesos. At a lower price the machine earns more than ${v.i}% a year.`,
  ],

  refs: ['Engineering economics: present worth of savings and salvage value'],

  // Hand-solved: 150(4.35526) + 100/1.771561 = 709.7 thousand.
  reference_instance: { vars: { A: 150, S: 100, i: 10, n: 6 }, answers: ['710'] },

  status: 'verified',
  bank_version: null,
};
