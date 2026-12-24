// MSTE-CM-MACHINEHOUR-001 — cost of an hour of an owned machine: depreciation, interest and fuel.
// Single item. Original scenario and wording (ROADMAP §3).
import { machineHour } from '../../../js/models/machineHour.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-MACHINEHOUR-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Cost of an hour of an owned machine: depreciation, interest and fuel',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 3000, max: 8000, step: 200, unit: 'thousand pesos' },
    S: { min: 500, max: 1500, step: 100, unit: 'thousand pesos' },
    n: { min: 4, max: 8, step: 1, unit: 'years' },
    h: { min: 1200, max: 2200, step: 100, unit: 'h' },
    i: { min: 8, max: 15, step: 1, unit: '%' },
    q: { min: 8, max: 22, step: 1, unit: 'L/h' },
    c: { min: 55, max: 70, step: 1, unit: 'pesos' },
  },
  constraints: [
    { rule: 'the resale value is 10 to 30% of the price', test: (v) => v.S >= 0.1 * v.P && v.S <= 0.3 * v.P },
  ],

  stem: 'A contractor buys a wheel loader for {P} thousand pesos and expects to sell it after {n} years for {S} thousand pesos. It works {h} hours a year and burns {q} liters of diesel an hour at {c} pesos a liter. Use straight-line depreciation. Interest is {i}% a year on the mean of the book values at the start of each year.',

  figure: null,
  model: machineHour,
  live: null,

  items: [
    {
      ask: 'Determine the cost of the machine for one hour of work, without the operator and repairs.',
      pick: 'C', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'leftOutInterest', value: (v, r) => r.d + r.fuel },
        { name: 'leftOutFuel', value: (v, r) => r.d + r.int },
        { name: 'interestOnPrice', value: (v, r) => r.d + r.fuel + (10 * v.P * v.i) / v.h },
        { name: 'leftOutResale', value: (v, r) => (1000 * v.P) / v.n / v.h + r.int + r.fuel },
        { name: 'gaveFuelOnly', value: (v, r) => r.fuel },
        { name: 'forgotYearsInInterest', value: (v, r) => r.d + r.fuel + r.int * v.n },
        { name: 'leftOutDepreciation', value: (v, r) => r.int + r.fuel },
        { name: 'interestOnDepreciation', value: (v, r) => r.d * (1 + v.i / 100) + r.fuel },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `Depreciation: (${v.P} − ${v.S})/${v.n} = ${g(r.dep)} thousand pesos a year, or ${g(1000 * r.dep)}/${v.h} = ${g(r.d)} pesos an hour.`,
    `The book value at the start of the last year is ${v.P} − ${v.n - 1}(${g(r.dep)}) = ${g(v.P - (v.n - 1) * r.dep)}. The mean is (${v.P} + ${g(v.P - (v.n - 1) * r.dep)})/2 = ${g(r.mean)} thousand pesos.`,
    `Interest: ${g(1000 * r.mean)}(${v.i / 100})/${v.h} = ${g(r.int)} pesos an hour. Fuel: ${v.q}(${v.c}) = ${g(r.fuel)} pesos an hour.`,
    `Total: ${g(r.d)} + ${g(r.int)} + ${g(r.fuel)} = ${say(r.C)} pesos an hour.`,
  ],

  refs: ['Construction equipment: owning and operating cost'],

  // Hand-solved: 320 + 163.2 + 900 = 1383.
  reference_instance: { vars: { P: 4000, S: 800, n: 5, h: 2000, i: 12, q: 15, c: 60 }, answers: ['1380'] },

  status: 'verified',
  bank_version: null,
};
