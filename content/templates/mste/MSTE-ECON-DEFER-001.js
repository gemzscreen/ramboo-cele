// MSTE-ECON-DEFER-001 — present worth of payments that start later.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { deferredAnnuity } from '../../../js/models/deferredAnnuity.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-ECON-DEFER-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Present worth of payments that start later',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 40, max: 200, step: 10, unit: 'thousand pesos' },
    i: { min: 6, max: 14, step: 1, unit: '%' },
    n: { min: 5, max: 12, step: 1, unit: 'years' },
    k: { min: 2, max: 6, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the number of payments and the years of waiting differ', test: (v) => v.n !== v.k },
  ],

  stem: 'The guarantee on a pumping station covers all repairs in the first {k} years. After that, the owner expects to pay ₱{A:pesos} for repairs at the end of each year, for {n} years. Money is worth {i}% a year.',

  figure: null,
  model: deferredAnnuity,
  live: null,

  items: [
    {
      ask: 'Determine the present worth of the repairs at the start of the guarantee.',
      pick: 'P', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutWaiting', value: (v, r) => r.atK },
        { name: 'waitedOneYearMore', value: (v, r) => r.P / (1 + v.i / 100) },
        { name: 'waitedOneYearLess', value: (v, r) => r.P * (1 + v.i / 100) },
        { name: 'leftOutInterest', value: (v, r) => v.A * v.n },
        { name: 'countedAllYears', value: (v, r) => (v.A * (1 - (1 + v.i / 100) ** -(v.n + v.k))) / (v.i / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `The first payment is at the end of year ${v.k + 1}. The uniform-series factor brings the payments to one year before it, the end of year ${v.k}.`,
    `Factor: [1 − (${p(1 + v.i / 100)})<sup>−${v.n}</sup>]/${p(v.i / 100)} = ${g(r.factor)}, so the worth then is ${v.A}(${g(r.factor)}) = ${g(r.atK)} thousand pesos.`,
    `At the start: ${g(r.atK)}/(${p(1 + v.i / 100)})<sup>${v.k}</sup> = ${say(r.P)} thousand pesos.`,
  ],

  refs: ['Deferred annuity: P = A(P/A, i, n)(P/F, i, k)'],

  // Hand-solved: 50(6.71008) = 335.504; ÷ 1.08⁴ = 246.6.
  reference_instance: { vars: { A: 50, i: 8, n: 10, k: 4 }, answers: ['247'] },

  status: 'verified',
  bank_version: null,
};
