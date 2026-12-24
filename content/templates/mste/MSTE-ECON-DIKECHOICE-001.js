// MSTE-ECON-DIKECHOICE-001 — higher or lower dike: flood damage at which the higher one pays.
// Single item. Original scenario and wording (ROADMAP §3).
import { dikeChoice } from '../../../js/models/dikeChoice.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-DIKECHOICE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Higher or lower dike: flood damage at which the higher one pays',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    C: { min: 10, max: 60, step: 1, unit: 'million pesos' },
    m: { min: 0.1, max: 0.8, step: 0.05, unit: 'million pesos' },
    i: { min: 6, max: 12, step: 1, unit: '%' },
    n: { min: 20, max: 50, step: 5, unit: 'years' },
    T1: { min: 5, max: 20, step: 5, unit: 'years' },
    T2: { min: 25, max: 100, step: 5, unit: 'years' },
  },
  constraints: [
    { rule: 'the higher dike is much safer', test: (v) => v.T2 >= 2.5 * v.T1 && v.T2 <= 8 * v.T1 },
  ],

  stem: 'A town can build a low dike, which a flood passes once in {T1} years on average, or a high dike, which a flood passes once in {T2} years on average. The high dike costs ₱{C} million more to build and ₱{m} million a year more to maintain. Both last {n} years, and money costs {i}% a year. Each flood that passes a dike does the same damage.',

  figure: null,
  model: dikeChoice,
  live: null,

  items: [
    {
      ask: 'For what damage per flood, in million pesos, do the two dikes cost the same?',
      pick: 'D', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'noUpkeep', value: (v, r) => (r.A - v.m) / r.p },
        { name: 'noInterest', value: (v, r) => (v.C / v.n + v.m) / r.p },
        { name: 'interestOnly', value: (v, r) => ((v.C * v.i) / 100 + v.m) / r.p },
        { name: 'lowDikeOnly', value: (v, r) => r.A * v.T1 },
        { name: 'sumOfChances', value: (v, r) => r.A / (1 / v.T1 + 1 / v.T2) },
        { name: 'byYears', value: (v, r) => r.A * (v.T2 - v.T1) },
        { name: 'highDikeOnly', value: (v, r) => r.A * v.T2 },
        { name: 'costOnly', value: (v, r) => v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `The extra cost a year of the high dike is ${v.C}(${g(r.cr)}) + ${v.m} = ${g(r.A)} million pesos, with the capital recovery factor i/[1 − (1 + i)<sup>−n</sup>]. In an average year it saves the damage D(1/${v.T1} − 1/${v.T2}) = ${g(r.p)}D. Set both equal: D = ${g(r.A)}/${g(r.p)} = ${say(r.D)} million pesos. If a flood does more damage than this, the high dike is the cheaper choice. This sum counts money only. Danger to people is one more reason for the high dike.`,
  ],

  refs: ['Engineering economy: break-even with yearly risk'],

  // Hand-solved: 25 and 0.4 million, 10%, 30 years: 0.1060792: 3.051981; 0.1 - 0.025 = 0.075: 40.693.
  reference_instance: { vars: { C: 25, m: 0.4, i: 10, n: 30, T1: 10, T2: 40 }, answers: ['40.7'] },

  status: 'verified',
  bank_version: null,
};
