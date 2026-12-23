// MSTE-ECON-BOND-001 — price of a bond with semiannual interest for a wanted yield.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { bondPrice } from '../../../js/models/bondPrice.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-ECON-BOND-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Price of a bond with semiannual interest for a wanted yield',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 10000, max: 100000, step: 10000, unit: 'pesos' },
    rate: { min: 5, max: 10, step: 0.5, unit: '%' },
    yld: { min: 6, max: 12, step: 0.5, unit: '%' },
    years: { min: 5, max: 15, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'yield and bond rate differ by 1 to 4 percentage points', test: (v) => Math.abs(v.yld - v.rate) >= 1 && Math.abs(v.yld - v.rate) <= 4 },
  ],

  stem: 'A bond of a city has a face value of ₱{F:comma} and matures in {years} years, when the face value is paid back. It pays interest every six months at {rate}% a year, and the next payment is six months from now. A buyer wants to earn {yld}% a year, compounded semiannually.',

  figure: null,
  model: bondPrice,
  live: null,

  items: [
    {
      ask: 'What is the most that this buyer should pay for the bond?',
      pick: 'price', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'usedAnnualPeriods', value: (v, r) => (v.F * v.rate) / 100 * ((1 - (1 + v.yld / 100) ** -v.years) / (v.yld / 100)) + v.F * (1 + v.yld / 100) ** -v.years },
        { name: 'leftOutFaceValue', value: (v, r) => r.income },
        { name: 'didNotDiscountFaceValue', value: (v, r) => r.income + v.F },
        { name: 'switchedTheRates', value: (v, r) => (((v.F * v.yld) / 200) * (1 - (1 + v.rate / 200) ** -r.n)) / (v.rate / 200) + v.F * (1 + v.rate / 200) ** -r.n },
        { name: 'gaveRatioOfRates', value: (v, r) => (v.F * v.rate) / v.yld },
      ],
    },
  ],

  solution: (v, r) => [
    `Interest every six months: ${c(v.F)}(${p(v.rate / 200)}) = ${p(r.pay)} pesos, paid ${r.n} times. Yield for each period: ${p(100 * r.i)}%.`,
    `Present worth of the interest: ${p(r.pay)}[1 − (1 + ${p(r.i)})<sup>−${r.n}</sup>]/${p(r.i)} = ${g(r.income)} pesos.`,
    `Present worth of the face value: ${c(v.F)}(1 + ${p(r.i)})<sup>−${r.n}</sup> = ${g(r.back)} pesos.`,
    `Price: ${g(r.income)} + ${g(r.back)} = ${f(r.price)} pesos.`,
  ],

  refs: ['Engineering economy: present worth of an annuity and of a single amount'],

  // Hand-solved: face 10 000: 400(12.46221) + 3768.89 = 8753.8.
  reference_instance: { vars: { F: 10000, rate: 8, yld: 10, years: 10 }, answers: ['8750'] },

  status: 'verified',
  bank_version: null,
};
