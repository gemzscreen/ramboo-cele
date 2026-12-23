// MSTE-ECON-PAYBACK-001 — payback time of a purchase when interest is counted.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { discountedPayback } from '../../../js/models/discountedPayback.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-PAYBACK-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Payback time of a purchase when interest is counted',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 400, max: 900, step: 20, unit: 'thousand pesos' },
    A: { min: 100, max: 280, step: 10, unit: 'thousand pesos' },
    i: { min: 6, max: 14, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'it pays back in 4 to 12 years', test: (v) => { let r; try { r = discountedPayback(v); } catch { return false; } return r.n >= 4 && r.n <= 12; } },
    { rule: 'interest makes a difference', test: (v) => { let r; try { r = discountedPayback(v); } catch { return false; } return r.n >= 1.1 * r.simple; } },
  ],

  stem: 'A bar bending machine costs ₱{P:pesos}. It saves ₱{A:pesos} at the end of each year. Money is worth {i}% a year, and the machine has no salvage value.',

  figure: null,
  model: discountedPayback,
  live: null,

  items: [
    {
      ask: 'At what number of years does the present worth of the savings equal the price? Solve the annuity equation, and do not round up to a whole year.',
      pick: 'n', unit: 'years', sig: 3,
      distractors: [
        { name: 'leftOutInterest', value: (v, r) => r.simple },
        { name: 'addedInterestOnce', value: (v, r) => r.simple * (1 + v.i / 100) },
        { name: 'usedSimpleInterest', value: (v, r) => v.P / (v.A - (v.P * v.i) / 100) },
        { name: 'leftOutLogOfRate', value: (v, r) => (-Math.log(1 - (v.P * v.i) / (100 * v.A)) * 100) / v.i },
        { name: 'usedDoublingTime', value: (v, r) => 72 / v.i },
      ],
      valid: (x) => x <= 25,
    },
  ],

  solution: (v, r) => [
    `The present worth of n savings must equal the price: ${v.A}[1 − (${g(1 + v.i / 100)})⁻ⁿ]/${v.i / 100} = ${v.P}, in thousand pesos.`,
    `(${g(1 + v.i / 100)})⁻ⁿ = 1 − ${v.P}(${v.i / 100})/${v.A} = ${g(1 - (v.P * v.i) / (100 * v.A))}.`,
    `n = −ln ${g(1 - (v.P * v.i) / (100 * v.A))}/ln ${g(1 + v.i / 100)} = ${say(r.n)} years. Without interest it would be ${g(r.simple)} years.`,
  ],

  refs: ['Engineering economy: discounted payback period'],

  // Hand-solved: 1 − 800(0.1)/200 = 0.6; ln(1/0.6)/ln 1.1 = 5.36.
  reference_instance: { vars: { P: 800, A: 200, i: 10 }, answers: ['5.36'] },

  status: 'verified',
  bank_version: null,
};
