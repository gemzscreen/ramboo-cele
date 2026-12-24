// MSTE-EDA-ALLPASS-001 — anchor bolts that must all pass a proof test: number to test.
// Single item. Original scenario and wording (ROADMAP §3).
import { zeroFailures } from '../../../js/models/zeroFailures.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-ALLPASS-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Anchor bolts that must all pass a proof test: number to test',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 88, max: 97, step: 1, unit: '%' },
    C: { min: 80, max: 97.5, step: 2.5, unit: '%' },
  },
  constraints: [
    { rule: 'a sample of 8 to 120 bolts', test: (v) => { let r; try { r = zeroFailures(v); } catch { return false; } return r.n >= 8 && r.n <= 120 && r.x - Math.floor(r.x) >= 0.08; } },
    { rule: 'the two percentages differ', test: (v) => v.R !== v.C },
  ],

  stem: 'A contractor wants to show that at least {R}% of a very large lot of drilled anchor bolts can carry the proof load. Bolts are chosen at random and tested. If all of them pass, the claim is accepted. When exactly {R}% of the lot is good, the chance that all tested bolts pass must be so small that the confidence is {C}%: at most 1 minus {C}%.',

  figure: null,
  model: zeroFailures,
  live: null,

  items: [
    {
      ask: 'What is the least number of bolts to test?',
      pick: 'n', unit: 'bolts', sig: 3,
      distractors: [
        { name: 'swapped', value: (v, r) => Math.ceil(Math.log(1 - v.R / 100) / Math.log(v.C / 100)) },
        { name: 'oneFailureExpected', value: (v, r) => Math.ceil(100 / (100 - v.R)) },
        { name: 'confidenceNotTurned', value: (v, r) => Math.ceil(Math.log(v.C / 100) / Math.log(v.R / 100)) + 1 },
        { name: 'proportion', value: (v, r) => Math.ceil(v.C / (100 - v.R)) },
        { name: 'commonLogMixed', value: (v, r) => Math.ceil((r.x) / Math.LN10) },
        { name: 'squared', value: (v, r) => Math.ceil(2 * r.x) },
        { name: 'badPart', value: (v, r) => Math.ceil(Math.log(1 - v.C / 100) / Math.log(v.R / 100) + 100 / (100 - v.R)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.05 * r.n,
    },
  ],

  solution: (v, r) => [
    `If ${v.R}% of the lot is good, one bolt passes with a chance of ${v.R / 100}, and n bolts all pass with a chance of ${v.R / 100}ⁿ.`,
    `This chance may be at most 1 − ${v.C / 100} = ${g(1 - v.C / 100)}: ${v.R / 100}ⁿ ≤ ${g(1 - v.C / 100)}.`,
    `n ≥ ln ${g(1 - v.C / 100)}/ln ${v.R / 100} = ${g(r.x)}, so ${r.n} bolts must be tested, and all of them must pass.`,
  ],

  refs: ['Engineering data analysis: probability of independent events'],

  // Hand-solved: ln 0.05/ln 0.9 = 28.43: 29.
  reference_instance: { vars: { R: 90, C: 95 }, answers: ['29.0'] },

  status: 'verified',
  bank_version: null,
};
