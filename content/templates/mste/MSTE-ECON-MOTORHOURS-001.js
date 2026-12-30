// MSTE-ECON-MOTORHOURS-001 — motor with a better efficiency and a higher price: hours a year at which it pays.
// Single item. Original scenario and wording (ROADMAP §3).
import { motorHours } from '../../../js/models/motorHours.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-MOTORHOURS-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Motor with a better efficiency and a higher price: hours a year at which it pays',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 15, max: 75, step: 5, unit: 'kW' },
    a: { min: 86, max: 90, step: 1, unit: '%' },
    b: { min: 91, max: 94, step: 1, unit: '%' },
    X: { min: 20, max: 180, step: 10, unit: 'thousand pesos' },
    c: { min: 10, max: 14, step: 0.5, unit: 'pesos' },
    n: { min: 6, max: 12, step: 1, unit: 'years' },
    i: { min: 8, max: 14, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the hours fit in a year', test: (v) => { let r; try { r = motorHours(v); } catch { return false; } return r.h >= 400 && r.h <= 4000; } },
    { rule: 'a price that fits the size', test: (v) => v.X >= v.P && v.X <= 2.6 * v.P },
  ],

  stem: 'A pump needs {P} kW at the shaft of its motor. A plain motor has an efficiency of {a}%. A better one with an efficiency of {b}% costs ₱{X} thousand more. Both last {n} years and are then worth nothing. Electricity costs ₱{c} per kilowatt-hour, and money costs {i}% a year.',

  figure: null,
  model: motorHours,
  live: null,

  items: [
    {
      ask: 'For how many hours a year must the pump run so that the better motor just pays for itself?',
      pick: 'h', unit: 'hours', sig: 3,
      distractors: [
        { name: 'noInterest', value: (v, r) => (1000 * v.X) / v.n / (r.s * v.c) },
        { name: 'interestOnly', value: (v, r) => (10 * v.X * v.i) / (r.s * v.c) },
        { name: 'efficienciesSubtracted', value: (v, r) => (1000 * r.A) / (((v.P * (v.b - v.a)) / 100) * v.c) },
        { name: 'interestAdded', value: (v, r) => (1000 * v.X * (1 / v.n + v.i / 100)) / (r.s * v.c) },
        { name: 'dividedOnce', value: (v, r) => (1000 * r.A) / (((v.P * (v.b - v.a)) / v.b) * v.c) },
        { name: 'sinkingFund', value: (v, r) => (1000 * (r.A - (v.X * v.i) / 100)) / (r.s * v.c) },
        { name: 'wholePrice', value: (v, r) => (1000 * v.X) / (r.s * v.c) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `Power drawn from the line: ${v.P}/${v.a / 100} = ${g((100 * v.P) / v.a)} kW and ${v.P}/${v.b / 100} = ${g((100 * v.P) / v.b)} kW. The better motor saves ${g(r.s)} kW.`,
    `Yearly cost of the extra price: A = ${v.X}(${v.i / 100})/[1 − ${g(1 + v.i / 100)}<sup>−${v.n}</sup>] = ${g(r.A)} thousand pesos.`,
    `The energy saved must pay this: ${g(r.s)}(${v.c})h = ${g(1000 * r.A)}, so h = ${say(r.h)} hours a year. If the pump runs longer than this, the better motor is the cheaper one.`,
  ],

  refs: ['Engineering economy: break-even analysis, capital recovery'],

  // Hand-solved: 40 kW, 88 and 94%, 100 thousand, P12, 10 years, 10%: 2.90135 kW; 16.27454; 467.44.
  reference_instance: { vars: { P: 40, a: 88, b: 94, X: 100, c: 12, n: 10, i: 10 }, answers: ['467'] },

  status: 'verified',
  bank_version: null,
};
