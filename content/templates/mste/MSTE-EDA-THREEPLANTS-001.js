// MSTE-EDA-THREEPLANTS-001 — concrete from three plants: F value of an analysis of variance.
// Single item. Original scenario and wording (ROADMAP §3).
import { threeGroups } from '../../../js/models/threeGroups.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-THREEPLANTS-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Concrete from three plants: F value of an analysis of variance',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    n: { min: 4, max: 8, step: 1, unit: '' },
    a: { min: 27, max: 34, step: 0.5, unit: 'MPa' },
    b: { min: 27, max: 34, step: 0.5, unit: 'MPa' },
    c: { min: 27, max: 34, step: 0.5, unit: 'MPa' },
    sa: { min: 1.2, max: 3, step: 0.2, unit: 'MPa' },
    sb: { min: 1.2, max: 3, step: 0.2, unit: 'MPa' },
    sc: { min: 1.2, max: 3, step: 0.2, unit: 'MPa' },
  },
  constraints: [
    { rule: 'F is 1.5 to 12', test: (v) => { let r; try { r = threeGroups(v); } catch { return false; } return r.F >= 1.5 && r.F <= 12; } },
    { rule: 'the means differ', test: (v) => v.a !== v.b && v.b !== v.c && v.a !== v.c },
  ],

  stem: 'Concrete of the same design comes from three plants. From each plant {n} cylinders are tested. The mean strengths are {a}, {b} and {c} MPa, and the sample standard deviations are {sa}, {sb} and {sc} MPa in the same order. An analysis of variance will show whether the plants differ.',

  figure: null,
  model: threeGroups,
  live: null,

  items: [
    {
      ask: 'Determine the F value, the mean square between the plants divided by the mean square within the plants.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'noSize', value: (v, r) => r.F / v.n },
        { name: 'dividedByThree', value: (v, r) => (2 * r.F) / 3 },
        { name: 'sumOfSquares', value: (v, r) => (2 * r.B) / (r.dw * r.W) },
        { name: 'meanDeviation', value: (v, r) => r.B / ((v.sa + v.sb + v.sc) / 3) },
        { name: 'summedVariances', value: (v, r) => r.F / 3 },
        { name: 'usedNMinusOne', value: (v, r) => (r.F * (v.n - 1)) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `The mean of all is ${g(r.m)} MPa. Between the plants: ${v.n}[(${g(v.a - r.m)})² + (${g(v.b - r.m)})² + (${g(v.c - r.m)})²]/(3 − 1) = ${g(r.B)} MPa².`,
    `Within the plants, for groups of equal size: (${v.sa}² + ${v.sb}² + ${v.sc}²)/3 = ${g(r.W)} MPa², with ${r.dw} degrees of freedom.`,
    `F = ${g(r.B)}/${g(r.W)} = ${say(r.F)}. It is compared with the table value for 2 and ${r.dw} degrees of freedom. If F is larger than the table value, the plants differ.`,
  ],

  refs: ['Engineering data analysis: one-way analysis of variance'],

  // Hand-solved: means 28, 30, 33.5: m = 30.5; 6(6.25 + 0.25 + 9)/2 = 46.5; (4 + 4 + 6.25)/3 -> with 2, 2, 2.4: 13.76/3 = 4.58667; 10.138.
  reference_instance: { vars: { n: 6, a: 28, b: 30, c: 33.5, sa: 2, sb: 2, sc: 2.4 }, answers: ['10.1'] },

  status: 'verified',
  bank_version: null,
};
