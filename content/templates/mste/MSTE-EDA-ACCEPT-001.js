// MSTE-EDA-ACCEPT-001 — sample from a large lot: chance that the lot is accepted.
// Single item. Original scenario and wording (ROADMAP §3).
import { lotAccepted } from '../../../js/models/lotAccepted.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-ACCEPT-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Sample from a large lot: chance that the lot is accepted',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 2, max: 12, step: 1, unit: '%' },
    n: { min: 8, max: 25, step: 1, unit: 'bolts' },
  },
  constraints: [
    { rule: 'the chance is 25 to 92%', test: (v) => { let r; try { r = lotAccepted(v); } catch { return false; } return r.A >= 25 && r.A <= 92; } },
  ],

  stem: 'An inspector picks {n} bolts at random from a very large delivery and tests them. The delivery is accepted if at most one of them fails. In fact {p}% of all the bolts in the delivery are bad.',

  figure: null,
  model: lotAccepted,
  live: null,

  items: [
    {
      ask: 'What is the chance that the delivery is accepted?',
      pick: 'A', unit: '%', sig: 3,
      distractors: [
        { name: 'onlyNone', value: (v, r) => r.p0 },
        { name: 'onlyOne', value: (v, r) => r.p1 },
        { name: 'gaveRejected', value: (v, r) => 100 - r.A },
        { name: 'atLeastOne', value: (v, r) => 100 - r.p0 },
        { name: 'leftOutNumber', value: (v, r) => r.p0 + r.p1 / v.n },
        { name: 'usedShare', value: (v, r) => 100 - v.p },
        { name: 'subtractedExpected', value: (v, r) => 100 - (v.n * v.p) / 2 },
        { name: 'usedWrongPower', value: (v, r) => r.p0 + (r.p1 * (100 - v.p)) / 100 },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.A) >= 0.04 * r.A,
    },
  ],

  solution: (v, r) => [
    `The delivery is accepted with no bad bolt or with exactly one in the sample. Each bolt is good with a chance of ${(100 - v.p) / 100}.`,
    `None: ${(100 - v.p) / 100}<sup>${v.n}</sup> = ${g(r.p0 / 100)}. One: ${v.n}(${v.p / 100})(${(100 - v.p) / 100}<sup>${v.n - 1}</sup>) = ${g(r.p1 / 100)}.`,
    `Accepted: ${g(r.p0 / 100)} + ${g(r.p1 / 100)} = ${g(r.A / 100)}, or ${say(r.A)}%.`,
  ],

  refs: ['Probability: binomial distribution, acceptance sampling'],

  // Hand-solved: 35.8 + 37.7 = 73.6.
  reference_instance: { vars: { p: 5, n: 20 }, answers: ['73.6'] },

  status: 'verified',
  bank_version: null,
};
