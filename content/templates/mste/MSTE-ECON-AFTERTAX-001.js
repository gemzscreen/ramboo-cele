// MSTE-ECON-AFTERTAX-001 — present worth of a purchase after income tax.
// Single item. Original scenario and wording (ROADMAP §3).
import { afterTaxWorth } from '../../../js/models/afterTaxWorth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-AFTERTAX-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Present worth of a purchase after income tax',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 1200, max: 4000, step: 100, unit: 'thousand pesos' },
    R: { min: 700, max: 1800, step: 50, unit: 'thousand pesos' },
    C: { min: 200, max: 700, step: 50, unit: 'thousand pesos' },
    n: { min: 5, max: 10, step: 1, unit: 'years' },
    t: { min: 20, max: 30, step: 5, unit: '%' },
    i: { min: 8, max: 14, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the purchase pays', test: (v) => { let r; try { r = afterTaxWorth(v); } catch { return false; } return r.W >= 0.1 * v.P && r.W <= 0.6 * v.P && r.tax > 0; } },
  ],

  stem: 'A contractor may buy a batching plant for {P} thousand pesos. It would bring in {R} thousand pesos a year and cost {C} thousand pesos a year to run, for {n} years, and would then have no value. Income tax is {t}% of the income left after expenses and straight-line depreciation. The contractor wants a return of {i}% a year after tax.',

  figure: null,
  model: afterTaxWorth,
  live: null,

  items: [
    {
      ask: 'Determine the net present worth of the purchase after tax.',
      pick: 'W', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutTax', value: (v, r) => (v.R - v.C) * r.f - v.P },
        { name: 'leftOutDepreciation', value: (v, r) => (v.R - v.C) * (1 - v.t / 100) * r.f - v.P },
        { name: 'gaveWorthOfIncome', value: (v, r) => r.net * r.f },
        { name: 'subtractedDepreciation', value: (v, r) => (r.net - r.D) * r.f },
        { name: 'leftOutInterest', value: (v, r) => r.net * v.n - v.P },
        { name: 'gaveAnnualWorth', value: (v, r) => r.net - v.P / r.f },
        { name: 'tookTaxOfDepreciationTwice', value: (v, r) => (r.net + (v.t / 100) * r.D) * r.f - v.P },
        { name: 'taxedTwice', value: (v, r) => (r.net - r.tax) * r.f - v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.05 * Math.abs(r.W),
    },
  ],

  solution: (v, r) => [
    `Depreciation: ${v.P}/${v.n} = ${g(r.D)} thousand pesos a year. It is not paid in cash, but it lowers the tax.`,
    `Tax: ${v.t / 100}(${v.R} − ${v.C} − ${g(r.D)}) = ${g(r.tax)} thousand pesos a year.`,
    `Cash left each year: ${v.R} − ${v.C} − ${g(r.tax)} = ${g(r.net)} thousand pesos.`,
    `Present worth: ${g(r.net)}[1 − ${1 + v.i / 100}<sup>−${v.n}</sup>]/${v.i / 100} − ${v.P} = ${g(r.net)}(${g(r.f)}) − ${v.P} = ${say(r.W)} thousand pesos.`,
  ],

  refs: ['Engineering economy: after-tax cash flow'],

  // Hand-solved: 437.5(5.3349) - 2000 = 334.
  reference_instance: { vars: { P: 2000, R: 900, C: 400, n: 8, t: 25, i: 10 }, answers: ['334'] },

  status: 'verified',
  bank_version: null,
};
