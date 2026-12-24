// MSTE-EDA-MACHINESUP-001 — mixers that break down and are repaired: mean number that works in the long run.
// Single item. Original scenario and wording (ROADMAP §3).
import { machinesUp } from '../../../js/models/machinesUp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-MACHINESUP-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Mixers that break down and are repaired: mean number that works in the long run',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 12, max: 40, step: 1, unit: '' },
    p: { min: 6, max: 24, step: 1, unit: '%' },
    q: { min: 30, max: 75, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the repair is faster than the breakdown', test: (v) => v.q >= 2 * v.p },
  ],

  stem: 'A company owns {n} concrete mixers. A mixer that works on one day is broken on the next day with a chance of {p}%. A mixer that is broken on one day works again on the next day with a chance of {q}%. The chances are the same every day, and the mixers do not affect one another.',

  figure: null,
  model: machinesUp,
  live: null,

  items: [
    {
      ask: 'In the long run, how many mixers work on an average day?',
      pick: 'w', unit: '', sig: 3,
      distractors: [
        { name: 'breakdownOnly', value: (v, r) => (v.n * (100 - v.p)) / 100 },
        { name: 'repairOnly', value: (v, r) => (v.n * v.q) / 100 },
        { name: 'brokenOnes', value: (v, r) => v.n - r.w },
        { name: 'ratio', value: (v, r) => v.n * (1 - v.p / v.q) },
        { name: 'repairedNextDay', value: (v, r) => v.n * (1 - (v.p * (100 - v.q)) / 1e4) },
        { name: 'bothChances', value: (v, r) => (v.n * (100 - v.p) * v.q) / 1e4 },
        { name: 'difference', value: (v, r) => (v.n * (v.q - v.p)) / 100 },
        { name: 'allRepaired', value: (v, r) => v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.02 * r.w,
    },
  ],

  solution: (v, r) => [
    `In the long run, as many mixers break down on an average day as are repaired: ${v.p / 100}s = ${v.q / 100}(1 − s), where s is the share that works.`,
    `s = ${v.q}/(${v.p} + ${v.q}) = ${g(r.s)}.`,
    `${v.n}(${g(r.s)}) = ${say(r.w)} mixers on an average day. It does not matter how many worked on the first day.`,
  ],

  refs: ['Data analysis: Markov chains, steady state'],

  // Hand-solved: 40/(12 + 40) = 0.76923; 25: 19.231.
  reference_instance: { vars: { n: 25, p: 12, q: 40 }, answers: ['19.2'] },

  status: 'verified',
  bank_version: null,
};
