// MSTE-ECON-RATE-001 — effective yearly rate from a nominal rate.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { effectiveRate } from '../../../js/models/effectiveRate.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-ECON-RATE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Effective yearly rate from a nominal rate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    r: { min: 9, max: 36, step: 1, unit: '%' },
    m: { min: 2, max: 12, step: 1, unit: 'periods' },
  },
  constraints: [
    { rule: 'usual periods only', test: (v) => [2, 4, 6, 12].includes(v.m) },
    { rule: 'the two rates differ by 3% or more', test: (v) => ((1 + v.r / (100 * v.m)) ** v.m - 1) * 100 >= 1.03 * v.r },
  ],

  stem: 'A supplier charges interest at a nominal rate of {r}% a year on unpaid bills, compounded {m} times a year at equal intervals.',

  figure: null,
  model: effectiveRate,
  live: null,

  items: [
    {
      ask: 'Determine the effective yearly rate.',
      pick: 'eff', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveNominalRate', value: (v, r) => v.r },
        { name: 'compoundedContinuously', value: (v, r) => r.cont },
        { name: 'usedOnePeriod', value: (v, r) => v.r / v.m },
        { name: 'usedTwoYears', value: (v, r) => 100 * ((1 + v.r / (100 * v.m)) ** (2 * v.m) - 1) },
        { name: 'usedHalfThePeriods', value: (v, r) => 100 * ((1 + v.r / (100 * v.m)) ** (v.m / 2) - 1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Rate for each period: ${v.r}/${v.m} = ${p(Number((v.r / v.m).toFixed(4)))}%.`,
    `Effective rate: (1 + ${p(Number((v.r / 100 / v.m).toFixed(6)))})<sup>${v.m}</sup> − 1 = ${g(r.eff / 100)}, or ${f(r.eff)}%.`,
  ],

  refs: ['Effective interest rate: (1 + r/m)^m − 1'],

  // Hand-solved: 1.02^12 − 1 = 26.82%.
  reference_instance: { vars: { r: 24, m: 12 }, answers: ['26.8'] },

  status: 'verified',
  bank_version: null,
};
