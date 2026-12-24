// MSTE-EDA-SUMLOAD-001 — total mass of many bags: margin for the variation.
// Single item. Original scenario and wording (ROADMAP §3).
import { bagLoads } from '../../../js/models/bagLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-SUMLOAD-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Total mass of many bags: margin for the variation',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 60, max: 400, step: 10, unit: 'bags' },
    s: { min: 0.4, max: 1.6, step: 0.1, unit: 'kg' },
    p: { min: 1, max: 5, step: 4, unit: '%' },
  },
  constraints: [
  ],

  stem: 'The mass of a bag of cement from a packing machine is normally distributed with a standard deviation of {s} kg. The masses of the bags are independent of each other. A truck carries {n} bags.',

  figure: null,
  model: bagLoads,
  live: null,

  items: [
    {
      ask: 'How far above the mean total is the total mass that only {p}% of such loads exceed?',
      pick: 'M', unit: 'kg', sig: 3,
      distractors: [
        { name: 'allTogether', value: (v, r) => r.z * v.n * v.s },
        { name: 'oneBag', value: (v, r) => r.z * v.s },
        { name: 'twoSides', value: (v, r) => (v.p === 1 ? 2.576 : 1.96) * r.st },
        { name: 'oneDeviation', value: (v, r) => r.st },
        { name: 'otherTail', value: (v, r) => (v.p === 1 ? 1.645 : 2.326) * r.st },
        { name: 'meanOfBags', value: (v, r) => (r.z * v.s) / Math.sqrt(v.n) },
        { name: 'threeDeviations', value: (v, r) => 3 * r.st },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * r.M,
    },
  ],

  solution: (v, r) => [
    `Variances add up: the standard deviation of the total is √${v.n}(${v.s}) = ${g(r.st)} kg.`,
    `With ${v.p}% in the upper tail, z = ${r.z}.`,
    `Margin: ${r.z}(${g(r.st)}) = ${say(r.M)} kg. Heavy and light bags partly cancel, so the margin is far below ${v.n} times that of one bag.`,
  ],

  refs: ['Probability: sum of independent normal variables'],

  // Hand-solved: 1.645(8).
  reference_instance: { vars: { n: 100, s: 0.8, p: 5 }, answers: ['13.2'] },

  status: 'verified',
  bank_version: null,
};
