// MSTE-EDA-FIRSTFIND-001 — test drilling for water: chance of a find within a few holes.
// Single item. Original scenario and wording (ROADMAP §3).
import { firstHit } from '../../../js/models/firstHit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-FIRSTFIND-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Test drilling for water: chance of a find within a few holes',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 10, max: 40, step: 5, unit: '%' },
    n: { min: 3, max: 8, step: 1, unit: 'holes' },
  },
  constraints: [
    { rule: 'the plain sum stays below 100%, or the chance is clear', test: (v) => v.p * v.n <= 180 },
  ],

  stem: 'In one province, about {p}% of the test holes for wells find enough water. A town drills one hole after another, far apart, and stops at the first one that finds enough. It has money for {n} holes. Take the holes as independent.',

  figure: null,
  model: firstHit,
  live: null,

  items: [
    {
      ask: 'What is the chance that the town finds enough water?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'plainSum', value: (v, r) => Math.min(v.p * v.n, 100) },
        { name: 'allFail', value: (v, r) => 100 - r.P },
        { name: 'onlyLast', value: (v, r) => r.last },
        { name: 'oneMore', value: (v, r) => 100 * (1 - r.q ** (v.n + 1)) },
        { name: 'oneLess', value: (v, r) => 100 * (1 - r.q ** (v.n - 1)) },
        { name: 'exactlyOne', value: (v, r) => v.n * r.last },
        { name: 'oneHole', value: (v, r) => v.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The town fails only if every hole is dry.`,
    `The chance of that is (1 − ${v.p / 100})^${v.n} = ${g(r.q ** v.n)}.`,
    `P = 1 − ${g(r.q ** v.n)} = ${g(r.P / 100)}. That is ${say(r.P)}%. On average it takes about ${r.m.toFixed(1)} holes to find water, but bad luck can last much longer.`,
  ],

  refs: ['Statistics: independent events, geometric distribution'],

  // Hand-solved: 1 - 0.75^5 = 0.7627.
  reference_instance: { vars: { p: 25, n: 5 }, answers: ['76.3'] },

  status: 'verified',
  bank_version: null,
};
