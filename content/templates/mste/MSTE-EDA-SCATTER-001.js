// MSTE-EDA-SCATTER-001 — standard error of estimate of a fitted line.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { scatterOfLine } from '../../../js/models/scatterOfLine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-SCATTER-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.regression',
  archetype: 'Standard error of estimate of a fitted line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 8, max: 24, step: 1, unit: 'cylinders' },
    sy: { min: 2, max: 6, step: 0.2, unit: 'MPa' },
    r: { min: 0.6, max: 0.94, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'the choices stay apart', test: (v) => v.n <= 24 },
  ],

  stem: 'The strength of {n} concrete cylinders is plotted against their cement content, and a straight line is fitted by least squares. The strengths have a sample standard deviation of {sy} MPa. The correlation coefficient of the pairs is {r}.',

  figure: null,
  model: scatterOfLine,
  live: null,

  items: [
    {
      ask: 'Determine the standard error of estimate, that is, the standard deviation of the strengths about the line, with n − 2 degrees of freedom.',
      pick: 'Se', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutSquare', value: (v, r) => v.sy * Math.sqrt(1 - v.r) },
        { name: 'gaveExplainedPart', value: (v, r) => v.sy * v.r },
        { name: 'gaveAllScatter', value: (v, r) => v.sy },
        { name: 'leftOutRoot', value: (v, r) => v.sy * (1 - v.r ** 2) },
        { name: 'usedOneLessR', value: (v, r) => v.sy * (1 - v.r) },
        { name: 'addedSquare', value: (v, r) => v.sy * Math.sqrt(1 + v.r ** 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Sum of squares about the mean: (n − 1)s² = ${v.n - 1}(${v.sy})² = ${g(r.Syy)}.`,
    `The line explains r² = ${g(r.R2)} of it. The rest, ${g(1 - r.R2)}(${g(r.Syy)}) = ${g(r.Syy * (1 - r.R2))}, is scatter about the line.`,
    `Standard error: √[${g(r.Syy * (1 - r.R2))}/(${v.n} − 2)] = ${say(r.Se)} MPa.`,
  ],

  refs: ['Statistics: linear regression, standard error of estimate'],

  // Hand-solved: 11(25) = 275; 275(0.36)/10 = 9.9; √9.9 = 3.146.
  reference_instance: { vars: { n: 12, sy: 5, r: 0.8 }, answers: ['3.15'] },

  status: 'verified',
  bank_version: null,
};
