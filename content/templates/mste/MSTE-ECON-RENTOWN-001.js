// MSTE-ECON-RENTOWN-001 — days of use in a year at which owning a machine beats renting it.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { rentOrOwn } from '../../../js/models/rentOrOwn.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-RENTOWN-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Days of use in a year at which owning a machine beats renting it',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 1500, max: 4500, step: 100, unit: 'thousand pesos' },
    S: { min: 200, max: 800, step: 50, unit: 'thousand pesos' },
    n: { min: 5, max: 8, step: 1, unit: 'years' },
    i: { min: 8, max: 14, step: 1, unit: '%' },
    own: { min: 3, max: 7, step: 0.5, unit: 'thousand pesos' },
    rent: { min: 10, max: 20, step: 0.5, unit: 'thousand pesos' },
  },
  constraints: [
    { rule: 'the break-even use is 25 to 200 days', test: (v) => { let r; try { r = rentOrOwn(v); } catch { return false; } return r.d >= 25 && r.d <= 200; } },
    { rule: 'the resale value is 10 to 30% of the price', test: (v) => v.S >= 0.1 * v.P && v.S <= 0.3 * v.P },
  ],

  stem: 'A contractor can buy a backhoe for {P} thousand pesos and sell it after {n} years for {S} thousand pesos. Fuel, operator and upkeep of this machine cost {own} thousand pesos for each day of use. A similar machine can be rented for {rent} thousand pesos a day, with fuel and operator included. Money is worth {i}% a year.',

  figure: null,
  model: rentOrOwn,
  live: null,

  items: [
    {
      ask: 'For how many days of use in a year do both choices cost the same?',
      pick: 'd', unit: 'days', sig: 3,
      distractors: [
        { name: 'leftOutRunningCost', value: (v, r) => r.year / v.rent },
        { name: 'leftOutInterest', value: (v, r) => (v.P - v.S) / v.n / (v.rent - v.own) },
        { name: 'leftOutResale', value: (v, r) => (v.P * r.crf) / (v.rent - v.own) },
        { name: 'leftOutInterestOnResale', value: (v, r) => ((v.P - v.S) * r.crf) / (v.rent - v.own) },
        { name: 'addedCosts', value: (v, r) => r.year / (v.rent + v.own) },
        { name: 'addedSimpleInterest', value: (v, r) => ((v.P - v.S) / v.n + (v.P * v.i) / 100) / (v.rent - v.own) },
      ],
    },
  ],

  solution: (v, r) => [
    `Capital recovery factor for ${v.n} years at ${v.i}%: ${g(r.crf)}.`,
    `Yearly cost of owning, without the running cost: (${v.P} − ${v.S})(${g(r.crf)}) + ${v.S}(${v.i / 100}) = ${g(r.year)} thousand pesos.`,
    `Each day of use saves ${v.rent} − ${v.own} = ${g(v.rent - v.own)} thousand pesos of rent.`,
    `Break-even: ${g(r.year)}/${g(v.rent - v.own)} = ${say(r.d)} days a year. With more use than this, owning is cheaper.`,
  ],

  refs: ['Engineering economy: capital recovery and break-even'],

  // Hand-solved: 1600(0.26380) + 40 = 462.08; /7 = 66.0.
  reference_instance: { vars: { P: 2000, S: 400, n: 5, i: 10, own: 5, rent: 12 }, answers: ['66.0'] },

  status: 'verified',
  bank_version: null,
};
