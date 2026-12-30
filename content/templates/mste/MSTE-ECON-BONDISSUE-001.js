// MSTE-ECON-BONDISSUE-001 — bonds for a public market: yearly money for the interest and for the redemption fund.
// Single item. Original scenario and wording (ROADMAP §3).
import { bondIssue } from '../../../js/models/bondIssue.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-BONDISSUE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Bonds for a public market: yearly money for the interest and for the redemption fund',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 40, max: 200, step: 5, unit: 'million pesos' },
    r: { min: 7, max: 11, step: 0.5, unit: '%' },
    i: { min: 3, max: 6, step: 0.5, unit: '%' },
    n: { min: 8, max: 15, step: 1, unit: 'years' },
  },
  constraints: [
  ],

  stem: 'A city sells bonds for ₱{F} million to build a public market. It pays the holders {r}% interest on the full amount at the end of each year and redeems all bonds after {n} years. For this it puts the same amount into a fund at the end of each year. The fund earns {i}% a year.',

  figure: null,
  model: bondIssue,
  live: null,

  items: [
    {
      ask: 'How much must the city set aside each year for the interest and the fund together?',
      pick: 'Y', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'loanAtBondRate', value: (v, r) => (v.F * (v.r / 100)) / (1 - (1 + v.r / 100) ** -v.n) },
        { name: 'loanAtFundRate', value: (v, r) => r.D + (v.F * v.i) / 100 },
        { name: 'noFundInterest', value: (v, r) => r.I + v.F / v.n },
        { name: 'interestOnly', value: (v, r) => r.I },
        { name: 'recoveryAdded', value: (v, r) => r.I + r.D + (v.F * v.i) / 100 },
        { name: 'fundOnly', value: (v, r) => r.D },
        { name: 'depositAtStart', value: (v, r) => r.I + r.D / (1 + v.i / 100) ** v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.025 * r.Y,
    },
  ],

  solution: (v, r) => [
    `Interest: ${v.F}(${v.r / 100}) = ${g(r.I)} million pesos a year. It never gets smaller, because no bond is redeemed early.`,
    `Deposit: ${v.F}(${v.i / 100})/(${g(1 + v.i / 100)}<sup>${v.n}</sup> − 1) = ${g(r.D)} million pesos a year.`,
    `Together ${say(r.Y)} million pesos a year. This is more than for a loan paid back in equal parts at ${v.r}%, because the fund earns less than the bonds cost.`,
  ],

  refs: ['Engineering economy: bonds and sinking funds'],

  // Hand-solved: 120 million, 8%, 5%, 10 years: 9.6 + 9.54055 = 19.1405.
  reference_instance: { vars: { F: 120, r: 8, i: 5, n: 10 }, answers: ['19.1'] },

  status: 'verified',
  bank_version: null,
};
