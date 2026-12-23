// MSTE-EDA-CORR-001 — correlation coefficient of five pairs of readings.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { fiveCorrelation } from '../../../js/models/fiveCorrelation.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-CORR-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.regression',
  archetype: 'Correlation coefficient of five pairs of readings',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y1: { min: 10, max: 30, step: 1, unit: '' },
    y2: { min: 14, max: 40, step: 1, unit: '' },
    y3: { min: 18, max: 50, step: 1, unit: '' },
    y4: { min: 22, max: 60, step: 1, unit: '' },
    y5: { min: 26, max: 70, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the mean is a whole number', test: (v) => (v.y1 + v.y2 + v.y3 + v.y4 + v.y5) % 5 === 0 },
    { rule: 'the costs rise in general, and r is 0.75 to 0.96', test: (v) => { let r; try { r = fiveCorrelation(v); } catch { return false; } return r.r >= 0.75 && r.r <= 0.96 && v.y5 > v.y1 + 5; } },
  ],

  stem: 'The yearly repair cost of a road grader, in thousand pesos, was {y1} in its first year of service, {y2} in the second, {y3} in the third, {y4} in the fourth and {y5} in the fifth.',

  figure: null,
  model: fiveCorrelation,
  live: null,

  items: [
    {
      ask: 'Determine the correlation coefficient between the age of the grader in years and its yearly repair cost.',
      pick: 'r', unit: '', sig: 3,
      distractors: [
        { name: 'squared', value: (v, r) => r.r ** 2 },
        { name: 'mixedDivisors', value: (v, r) => 0.8 * r.r },
        { name: 'tookRoot', value: (v, r) => Math.sqrt(r.r) },
        { name: 'gaveUnexplainedPart', value: (v, r) => 1 - r.r ** 2 },
        { name: 'dividedByOneSpread', value: (v, r) => r.Sxy / r.Syy },
      ],
    },
  ],

  solution: (v, r) => [
    `Means: x̄ = 3 and ȳ = ${g(r.m)}. The deviations of x are −2, −1, 0, 1 and 2, so S<sub>xx</sub> = 10.`,
    `S<sub>xy</sub> = −2(${v.y1}) − ${v.y2} + ${v.y4} + 2(${v.y5}) = ${g(r.Sxy)}.`,
    `S<sub>yy</sub>, the sum of (y − ȳ)², is ${g(r.Syy)}.`,
    `r = S<sub>xy</sub>/√(S<sub>xx</sub>S<sub>yy</sub>) = ${g(r.Sxy)}/√(10 × ${g(r.Syy)}) = ${say(r.r)}.`,
    `r² = ${g(r.r ** 2)} is the share of the variation that a straight line explains.`,
  ],

  refs: ['Statistics: Pearson correlation coefficient'],

  // Hand-solved: mean 30; −40 − 28 + 38 + 80 = 50; 100 + 4 + 36 + 64 + 100 = 304; 50/√3040 = 0.9068.
  reference_instance: { vars: { y1: 20, y2: 28, y3: 24, y4: 38, y5: 40 }, answers: ['0.907'] },

  status: 'verified',
  bank_version: null,
};
