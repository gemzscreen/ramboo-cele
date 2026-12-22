// MSTE-EDA-BAYES-001 — source of a defective block by Bayes’ theorem.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { bayesTwo } from '../../../js/models/bayesTwo.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-BAYES-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Bayes’ theorem with two suppliers: which one a defective piece came from',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    pA: { min: 50, max: 80, step: 5, unit: '%' },
    a: { min: 1, max: 4, step: 0.5, unit: '%' },
    b: { min: 3, max: 9, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'supplier B has a defect rate at least 2 points higher', test: (v) => v.b >= v.a + 2 },
  ],

  stem: 'A building site buys {pA}% of its concrete hollow blocks from supplier A and the rest from supplier B. On delivery, {a}% of the blocks from A and {b}% of the blocks from B are '
    + 'found cracked. The blocks are mixed in one stockpile, and a mason picks one at random and finds it cracked.',

  figure: null,
  model: bayesTwo,
  live: null,

  items: [
    {
      ask: 'Determine the probability that the cracked block came from supplier B.',
      pick: 'pB', unit: '', sig: 3,
      valid: (value) => value < 1,
      distractors: [
        { name: 'gaveSupplierAInstead', value: (v, r) => r.pAgiven },
        { name: 'ignoredTheSupplyShares', value: (v) => v.b / (v.a + v.b) },
        { name: 'gaveShareOfSupply', value: (v) => 1 - v.pA / 100 },
        { name: 'gaveChanceOfAnyCrackedBlock', value: (v, r) => r.defective },
        { name: 'swappedTheSupplyShares', value: (v) => (v.pA * v.b) / (v.pA * v.b + (100 - v.pA) * v.a) },
      ],
    },
  ],

  solution: (v, r) => [
    'Think of the whole stockpile and find what fraction of it is cracked and from each supplier.',
    `Cracked and from A: ${v.pA / 100}(${v.a / 100}) = ${g(r.fromA)}. Cracked and from B: ${g(1 - v.pA / 100)}(${v.b / 100}) = ${g(r.fromB)}.`,
    `Cracked in all: ${g(r.fromA)} + ${g(r.fromB)} = ${g(r.defective)}.`,
    `Given that the block is cracked, the chance that it is from B is ${g(r.fromB)}/${g(r.defective)} = ${f(r.pB)}.`,
  ],

  refs: ['Probability: Bayes’ theorem, P(B | D) = P(B)P(D | B)/P(D)'],

  // Hand-solved: 0.6(0.02) = 0.012; 0.4(0.05) = 0.020; 0.020/0.032 = 0.625.
  reference_instance: { vars: { pA: 60, a: 2, b: 5 }, answers: ['0.625'] },

  status: 'verified',
  bank_version: null,
};
