// MSTE-EDA-CHISQ-001 — chi-square statistic for counts that should be equal.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { evenCounts } from '../../../js/models/evenCounts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-CHISQ-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Chi-square statistic for counts that should be equal',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 20, max: 70, step: 1, unit: '' },
    b: { min: 20, max: 70, step: 1, unit: '' },
    c: { min: 20, max: 70, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the counts add up to a multiple of three', test: (v) => (v.a + v.b + v.c) % 3 === 0 },
    { rule: 'the statistic is 1 to 15', test: (v) => { let r; try { r = evenCounts(v); } catch { return false; } return r.X >= 1 && r.X <= 15; } },
  ],

  stem: 'Over some years a contractor recorded {a} accidents in the morning shift, {b} in the afternoon shift and {c} in the night shift. The three shifts worked the same number of hours. An engineer tests the hypothesis that the accidents are spread evenly over the shifts.',

  figure: null,
  model: evenCounts,
  live: null,

  items: [
    {
      ask: 'Determine the chi-square statistic of this test.',
      pick: 'X', unit: '', sig: 3,
      distractors: [
        { name: 'dividedByObserved', value: (v, r) => (v.a - r.E) ** 2 / v.a + (v.b - r.E) ** 2 / v.b + (v.c - r.E) ** 2 / v.c },
        { name: 'leftOutSquare', value: (v, r) => (Math.abs(v.a - r.E) + Math.abs(v.b - r.E) + Math.abs(v.c - r.E)) / r.E },
        { name: 'dividedByThree', value: (v, r) => r.X / 3 },
        { name: 'dividedByFreedom', value: (v, r) => r.X / 2 },
        { name: 'tookLargestPart', value: (v, r) => Math.max(r.qa, r.qb, r.qc) },
        { name: 'dividedByTotalOnly', value: (v, r) => 3 * r.X },
        { name: 'tookRoot', value: (v, r) => Math.sqrt(r.X) },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `With an even spread each shift would have (${v.a} + ${v.b} + ${v.c})/3 = ${r.E} accidents.`,
    `Each shift adds (observed − expected)²/expected: ${g(r.qa)}, ${g(r.qb)} and ${g(r.qc)}.`,
    `χ² = ${say(r.X)}. At the 5% level the critical value for 3 − 1 = 2 degrees of freedom is 5.99, so the hypothesis of an even spread is ${r.X > 5.991 ? 'rejected' : 'not rejected'}.`,
  ],

  refs: ['Statistics: chi-square test of goodness of fit'],

  // Hand-solved: E = 40; (100 + 4 + 144)/40 = 6.20.
  reference_instance: { vars: { a: 30, b: 38, c: 52 }, answers: ['6.20'] },

  status: 'verified',
  bank_version: null,
};
