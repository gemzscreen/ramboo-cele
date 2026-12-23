// MSTE-ECON-TWORATES-001 — savings with a second deposit and a change of the interest rate.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { mixedRates } from '../../../js/models/mixedRates.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-TWORATES-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Savings with a second deposit and a change of the interest rate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 100, max: 900, step: 10, unit: 'thousand pesos' },
    Q: { min: 50, max: 600, step: 10, unit: 'thousand pesos' },
    i: { min: 3, max: 10, step: 0.5, unit: '%' },
    j: { min: 3, max: 10, step: 0.5, unit: '%' },
    n: { min: 2, max: 7, step: 1, unit: 'years' },
    m: { min: 2, max: 7, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the two rates and the two periods differ', test: (v) => Math.abs(v.i - v.j) >= 2 && v.n !== v.m },
  ],

  stem: 'A small firm puts ₱{P:pesos} into a fund that pays {i}% per year, compounded yearly. After {n} years it adds ₱{Q:pesos}. From that day the fund pays {j}% per year, compounded yearly.',

  figure: null,
  model: mixedRates,
  live: null,

  items: [
    {
      ask: 'How much is in the fund, in thousand pesos, {m} years after the second deposit?',
      pick: 'F', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutSecondDeposit', value: (v, r) => r.A * (1 + v.j / 100) ** v.m },
        { name: 'growsSecondFromStart', value: (v, r) => (v.P + v.Q) * (1 + v.i / 100) ** v.n * (1 + v.j / 100) ** v.m },
        { name: 'leftSecondWithoutInterest', value: (v, r) => r.A * (1 + v.j / 100) ** v.m + v.Q },
        { name: 'stoppedAtChange', value: (v, r) => r.A + v.Q },
        { name: 'usedOnlySecondRate', value: (v, r) => v.P * (1 + v.j / 100) ** (v.n + v.m) + v.Q * (1 + v.j / 100) ** v.m },
        { name: 'usedOnlyFirstRate', value: (v, r) => v.P * (1 + v.i / 100) ** (v.n + v.m) + v.Q * (1 + v.i / 100) ** v.m },
        { name: 'usedSimpleInterest', value: (v, r) => (v.P * (1 + (v.i * v.n) / 100) + v.Q) * (1 + (v.j * v.m) / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * r.F,
    },
  ],

  solution: (v, r) => [
    `Just before the second deposit: ${v.P}(1 + ${v.i / 100})<sup>${v.n}</sup> = ${g(r.A)} thousand pesos.`,
    `With the second deposit: ${g(r.A)} + ${v.Q} = ${g(r.A + v.Q)} thousand.`,
    `After ${v.m} more years: ${g(r.A + v.Q)}(1 + ${v.j / 100})<sup>${v.m}</sup> = ${say(r.F)} thousand pesos, of which ${g(r.gain)} thousand is interest.`,
  ],

  refs: ['Engineering economy: compound interest with a change of rate'],

  // Hand-solved: 200(1.05)³ = 231.5; 331.5(1.08)² = 387.
  reference_instance: { vars: { P: 200, Q: 100, i: 5, j: 8, n: 3, m: 2 }, answers: ['387'] },

  status: 'verified',
  bank_version: null,
};
