// MSTE-ECON-SOLARROOF-001 — solar roof with savings that grow every year: years until it is paid back, with interest.
// Single item. Original scenario and wording (ROADMAP §3).
import { solarYears } from '../../../js/models/solarYears.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-SOLARROOF-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Solar roof with savings that grow every year: years until it is paid back, with interest',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 300, max: 900, step: 20, unit: 'thousand pesos' },
    S: { min: 50, max: 180, step: 5, unit: 'thousand pesos' },
    g: { min: 2, max: 5, step: 1, unit: '%' },
    i: { min: 8, max: 12, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'paid back within the life of the panels', test: (v) => { let r; try { r = solarYears(v); } catch { return false; } return r.n >= 4 && r.n <= 16; } },
  ],

  stem: 'Solar panels for a warehouse cost {P} thousand pesos. At the end of the first year they have saved {S} thousand pesos of electricity. As the price of electricity rises, each later saving is {g}% larger than the one before. Money costs {i}% a year. Set the present worth of the savings equal to the price and solve for the number of years, with its decimals.',

  figure: null,
  model: solarYears,
  live: null,

  items: [
    {
      ask: 'For how many years must the savings run to pay back the panels and the interest?',
      pick: 'n', unit: 'years', sig: 3,
      distractors: [
        { name: 'noInterest', value: (v, r) => v.P / v.S },
        { name: 'noGrowth', value: (v, r) => v.P * v.i < 100 * v.S ? -Math.log(1 - (v.P * v.i) / (100 * v.S)) / Math.log(1 + v.i / 100) : 0 },
        { name: 'rateDifference', value: (v, r) => -Math.log(r.a) / Math.log(1 + (v.i - v.g) / 100) },
        { name: 'interestOnPrice', value: (v, r) => (v.P * (1 + v.i / 100)) / v.S },
        { name: 'growthOnly', value: (v, r) => Math.log(1 + (v.P * v.g) / (100 * v.S)) / Math.log(1 + v.g / 100) },
        { name: 'interestRate', value: (v, r) => -Math.log(r.a) / Math.log(1 + v.i / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.025 * r.n,
    },
  ],

  solution: (v, r) => [
    `Present worth of savings that grow by g: P = S[1 − ((1 + g)/(1 + i))ⁿ]/(i − g).`,
    `${v.P}(${g((v.i - v.g) / 100)})/${v.S} = ${g(1 - r.a)}, so (${g(1 + v.g / 100)}/${g(1 + v.i / 100)})ⁿ = 1 − ${g(1 - r.a)} = ${g(r.a)}.`,
    `n = ln ${g(r.a)}/ln ${g((1 + v.g / 100) / (1 + v.i / 100))} = ${say(r.n)} years. Without interest and growth it would seem to be ${g(v.P / v.S)} years. As the savings are counted at the ends of the years, the last year must be complete. The panels must last clearly longer than this, and their output falls a little every year.`,
  ],

  refs: ['Engineering economy: geometric gradient, payback'],

  // Hand-solved: 500, 90, 4%, 10%: ln 0.666667/ln 0.945455 = 7.2289.
  reference_instance: { vars: { P: 500, S: 90, g: 4, i: 10 }, answers: ['7.23'] },

  status: 'verified',
  bank_version: null,
};
