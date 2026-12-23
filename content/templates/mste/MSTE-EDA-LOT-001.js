// MSTE-EDA-LOT-001 — sampling without replacement: chance of a defective piece.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lotSampling } from '../../../js/models/lotSampling.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-EDA-LOT-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Sampling without replacement: chance of a defective piece',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 15, max: 40, step: 1, unit: 'bolts' },
    D: { min: 2, max: 6, step: 1, unit: 'bolts' },
    n: { min: 2, max: 5, step: 1, unit: 'bolts' },
  },
  constraints: [
    { rule: '10 to 25% of the bolts are defective', test: (v) => v.D >= 0.1 * v.N && v.D <= 0.25 * v.N },
    { rule: 'the two ways of sampling differ', test: (v) => { const r = lotSampling(v); return Math.abs(r.some / (1 - (1 - v.D / v.N) ** v.n) - 1) >= 0.021; } },
  ],

  stem: 'A box holds {N} anchor bolts, and {D} of them have a cracked thread. An inspector takes {n} bolts at random, without putting any back.',

  figure: null,
  model: lotSampling,
  live: null,

  items: [
    {
      ask: 'Determine the probability that at least one of the bolts taken has a cracked thread.',
      pick: 'some', unit: '', sig: 3,
      distractors: [
        { name: 'gaveNone', value: (v, r) => r.none },
        { name: 'gaveExactlyOne', value: (v, r) => r.one },
        { name: 'sampledWithReplacement', value: (v, r) => 1 - (1 - v.D / v.N) ** v.n },
        { name: 'addedTheChances', value: (v, r) => (v.n * v.D) / v.N },
        { name: 'gaveOneBolt', value: (v, r) => v.D / v.N },
      ],
      valid: (value) => value < 1,
    },
  ],

  solution: (v, r) => [
    `Find the chance that all ${v.n} are sound first. ${v.N - v.D} bolts are sound.`,
    `P(none) = C(${v.N - v.D}, ${v.n})/C(${v.N}, ${v.n}) = ${c(Math.round(r.good))}/${c(Math.round(r.ways))} = ${g(r.none)}.`,
    `P(at least one) = 1 − ${g(r.none)} = ${say(r.some)}.`,
  ],

  refs: ['Hypergeometric probability and the complement rule'],

  // Hand-solved: 1 − 560/1140 = 0.5088.
  reference_instance: { vars: { N: 20, D: 4, n: 3 }, answers: ['0.509'] },

  status: 'verified',
  bank_version: null,
};
