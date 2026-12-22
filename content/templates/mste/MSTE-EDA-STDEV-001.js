// MSTE-EDA-STDEV-001 — sample standard deviation of five cylinder strengths.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sampleStdev5 } from '../../../js/models/sampleStdev5.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-STDEV-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Sample standard deviation of five test results',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    x1: { min: 24, max: 36, step: 1, unit: 'MPa' },
    x2: { min: 24, max: 36, step: 1, unit: 'MPa' },
    x3: { min: 24, max: 36, step: 1, unit: 'MPa' },
    x4: { min: 24, max: 36, step: 1, unit: 'MPa' },
    x5: { min: 24, max: 36, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'standard deviation between 1.5 and 5 MPa', test: (v) => { const s = sampleStdev5(v).s; return s >= 1.5 && s <= 5; } },
    { rule: 'no two readings are equal', test: (v) => new Set(Object.values(v)).size === 5 },
  ],

  stem: 'Five concrete cylinders taken from one pour of a slab gave 28-day strengths of {x1}, {x2}, {x3}, {x4} and {x5} MPa. The engineer treats them as a sample of all the concrete in the pour.',

  figure: null,
  model: sampleStdev5,
  live: null,

  items: [
    {
      ask: 'Determine the sample standard deviation.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'dividedByN', value: (v, r) => r.pop },
        { name: 'gaveVariance', value: (v, r) => r.variance },
        { name: 'usedMeanAbsoluteDeviation', value: (v, r) => r.mad },
        { name: 'usedHalfTheRange', value: (v, r) => r.range / 2 },
        { name: 'forgotToDivide', value: (v, r) => Math.sqrt(r.ss) },
      ],
    },
  ],

  solution: (v, r) => [
    `Mean: (${v.x1} + ${v.x2} + ${v.x3} + ${v.x4} + ${v.x5})/5 = ${g(r.mean)} MPa.`,
    `Sum of squared deviations from the mean: ${g(r.ss)} MPa².`,
    `Because the mean itself comes from the sample, divide by n − 1 = 4: s = √(${g(r.ss)}/4) = ${f(r.s)} MPa.`,
    `Dividing by 5 would give ${f(r.pop)} MPa, which is right only when the five results are the whole population.`,
  ],

  refs: ['Statistics: sample standard deviation s = √[Σ(x − x̄)²/(n − 1)]'],

  // Hand-solved: mean 29.6; squares 6.76 + 0.36 + 1.96 + 2.56 + 11.56 = 23.2; sqrt(5.8) = 2.408.
  reference_instance: { vars: { x1: 27, x2: 29, x3: 31, x4: 28, x5: 33 }, answers: ['2.41'] },

  status: 'verified',
  bank_version: null,
};
