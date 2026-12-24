// MSTE-ECON-BALLOON-001 — loan for a truck with a large last payment: monthly payment.
// Single item. Original scenario and wording (ROADMAP §3).
import { balloonLoan } from '../../../js/models/balloonLoan.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-BALLOON-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Loan for a truck with a large last payment: monthly payment',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 800, max: 3000, step: 100, unit: '× 10³ ₱' },
    B: { min: 200, max: 1200, step: 50, unit: '× 10³ ₱' },
    j: { min: 9, max: 18, step: 1, unit: '%' },
    n: { min: 24, max: 60, step: 12, unit: 'months' },
  },
  constraints: [
    { rule: 'the last payment is 20 to 45 percent', test: (v) => v.B >= 0.2 * v.P && v.B <= 0.45 * v.P },
    { rule: 'the rate is not 12%', test: (v) => v.j !== 12 },
  ],

  stem: 'A hauler borrows {P} thousand pesos for a dump truck at {j}% a year, compounded monthly. The loan is repaid in {n} equal monthly payments, the first one a month after the loan. Together with the last of them, the hauler also pays a lump sum of {B} thousand pesos.',

  figure: null,
  model: balloonLoan,
  live: null,

  items: [
    {
      ask: 'How large is each monthly payment?',
      pick: 'A', unit: '× 10³ ₱', sig: 3,
      distractors: [
        { name: 'noLumpSum', value: (v, r) => r.full },
        { name: 'lumpNotDiscounted', value: (v, r) => ((v.P - v.B) * r.i * r.q) / (r.q - 1) },
        { name: 'noInterest', value: (v, r) => (v.P - v.B) / v.n },
        { name: 'interestAdded', value: (v, r) => (v.P - v.B) / v.n + v.P * r.i },
        { name: 'sinkingFund', value: (v, r) => ((v.P - r.pw) * r.i) / (r.q - 1) },
        { name: 'interestOnly', value: (v, r) => v.P * r.i },
        { name: 'lumpGrown', value: (v, r) => ((v.P * r.q - v.B * r.q) * r.i) / (r.q - 1) - v.B * r.i },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.025 * r.A,
    },
  ],

  solution: (v, r) => [
    `The rate per month is i = ${v.j}/12 = ${g(100 * r.i)}%. The lump sum is worth ${v.B}/(${(1 + r.i).toFixed(7)})<sup>${v.n}</sup> = ${g(r.pw)} thousand pesos today.`,
    `The monthly payments must cover the rest: ${v.P} − ${g(r.pw)} = ${g(v.P - r.pw)} thousand pesos.`,
    `A = ${g(v.P - r.pw)}i/[1 − (1 + i)<sup>−${v.n}</sup>] = ${say(r.A)} thousand pesos. Without the lump sum it would be ${g(r.full)} thousand pesos.`,
  ],

  refs: ['Engineering economics: annuities'],

  // Hand-solved: 1500, 500, 15 percent, 36 months: 1.0125^36 = 1.563944; 319.704; 1180.296(0.0125)(1.563944)/0.563944 = 40.915.
  reference_instance: { vars: { P: 1500, B: 500, j: 15, n: 36 }, answers: ['40.9'] },

  status: 'verified',
  bank_version: null,
};
