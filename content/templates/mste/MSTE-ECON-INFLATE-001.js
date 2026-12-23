// MSTE-ECON-INFLATE-001 — real rate of return when prices rise.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { realRate } from '../../../js/models/realRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-INFLATE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Real rate of return when prices rise',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    i: { min: 12, max: 30, step: 0.5, unit: '%' },
    f: { min: 3, max: 7, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the real rate is 6% or more', test: (v) => { let r; try { r = realRate(v); } catch { return false; } return r.real >= 6; } },
  ],

  stem: 'A contractor puts money in equipment that earns {i}% a year. Prices in general rise by {f}% a year.',

  figure: null,
  model: realRate,
  live: null,

  items: [
    {
      ask: 'What is the exact rate that the investment earns in money of constant buying power?',
      pick: 'real', unit: '%', sig: 3,
      distractors: [
        { name: 'subtractedRates', value: (v, r) => v.i - v.f },
        { name: 'gaveCombinedRate', value: (v, r) => v.i + v.f + (v.i * v.f) / 100 },
        { name: 'addedRates', value: (v, r) => v.i + v.f },
        { name: 'dividedByEarnedFactor', value: (v, r) => (v.i - v.f) / (1 + v.i / 100) },
        { name: 'reducedRateOnly', value: (v, r) => v.i / (1 + v.f / 100) },
        { name: 'subtractedTwice', value: (v, r) => v.i - 2 * v.f },
      ],
      valid: (x) => x > 2,
    },
  ],

  solution: (v, r) => [
    `In one year ₱1.00 grows to ₱${g(1 + v.i / 100)}, but what cost ₱1.00 now costs ₱${g(1 + v.f / 100)}.`,
    `Buying power grows by the factor ${g(1 + v.i / 100)}/${g(1 + v.f / 100)} = ${g(1 + r.real / 100)}.`,
    `The real rate is ${say(r.real)}%. Plain subtraction, ${g(v.i - v.f)}%, is only a rough value.`,
  ],

  refs: ['Engineering economy: inflation, real rate of return'],

  // Hand-solved: 1.20/1.05 = 1.142857: 14.3%.
  reference_instance: { vars: { i: 20, f: 5 }, answers: ['14.3'] },

  status: 'verified',
  bank_version: null,
};
