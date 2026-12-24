// MSTE-EDA-PAIRED-001 — two test methods on the same cylinders: value of the paired t test.
// Single item. Original scenario and wording (ROADMAP §3).
import { pairedTest } from '../../../js/models/pairedTest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-PAIRED-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Two test methods on the same cylinders: value of the paired t test',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 0.5, max: 2, step: 0.1, unit: 'MPa' },
    s: { min: 0.8, max: 2.4, step: 0.1, unit: 'MPa' },
    n: { min: 8, max: 15, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the test value is 1.2 to 5', test: (v) => { let r; try { r = pairedTest(v); } catch { return false; } return r.t >= 1.2 && r.t <= 5; } },
  ],

  stem: 'A laboratory cuts {n} concrete cores in half. It tests one half of each core on an old machine and the other half on a new one. The new machine reads {d} MPa more on average. The {n} differences have a sample standard deviation of {s} MPa.',

  figure: null,
  model: pairedTest,
  live: null,

  items: [
    {
      ask: 'Take each difference as new minus old. What is the value of the test statistic t for the claim that the machines do not differ?',
      pick: 't', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutRoot', value: (v, r) => v.d / v.s },
        { name: 'degreesInRoot', value: (v, r) => (v.d * Math.sqrt(v.n - 1)) / v.s },
        { name: 'timesNumber', value: (v, r) => (v.d * v.n) / v.s },
        { name: 'twoSamples', value: (v, r) => r.t / Math.SQRT2 },
        { name: 'variance', value: (v, r) => (v.d * v.n) / (v.s * v.s) / 1.5 },
        { name: 'upsideDown', value: (v, r) => (v.s * Math.sqrt(v.n)) / v.d },
        { name: 'doubled', value: (v, r) => 2 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Each core gives one difference, so there are ${v.n} values and not ${2 * v.n}.`,
    `Standard error: ${v.s}/√${v.n} = ${g(r.se)} MPa.`,
    `t = ${v.d}/${g(r.se)} = ${say(r.t)}, with ${v.n - 1} degrees of freedom. Pairs take the scatter from core to core out of the comparison.`,
  ],

  refs: ['Statistics: paired t test'],

  // Hand-solved: 2.4.
  reference_instance: { vars: { d: 1.2, s: 2, n: 9 }, answers: ['1.80'] },

  status: 'verified',
  bank_version: null,
};
