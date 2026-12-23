// MSTE-CALC-LIMIT-001 — limit of an indeterminate form with a cosine.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cosineLimit } from '../../../js/models/cosineLimit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-LIMIT-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Limit of an indeterminate form with a cosine',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 2, max: 9, step: 1, unit: '' },
    b: { min: 2, max: 9, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a and b differ', test: (v) => v.a !== v.b },
  ],

  stem: 'Consider the function f(x) = (1 − cos {a}x)/({b}x²), which is not defined at x = 0.',

  figure: null,
  model: cosineLimit,
  live: null,

  items: [
    {
      ask: 'Determine the limit of f(x) as x approaches zero.',
      pick: 'L', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => (v.a * v.a) / v.b },
        { name: 'stoppedAfterOneDerivative', value: (v, r) => v.a / (2 * v.b) },
        { name: 'leftOutSquareAndHalf', value: (v, r) => v.a / v.b },
        { name: 'leftOutDivisor', value: (v, r) => (v.a * v.a) / 2 },
        { name: 'invertedTheRatio', value: (v, r) => (2 * v.b) / (v.a * v.a) },
      ],
    },
  ],

  solution: (v, r) => [
    `Both parts go to zero, so use L’Hôpital’s rule. First derivatives: ${v.a} sin ${v.a}x over ${2 * v.b}x, still 0/0.`,
    `Second derivatives: ${v.a}² cos ${v.a}x over ${2 * v.b}. At x = 0 this is ${v.a * v.a}/${2 * v.b} = ${say(r.L)}.`,
  ],

  refs: ['L’Hôpital’s rule'],

  // Hand-solved: 36/10 = 3.6.
  reference_instance: { vars: { a: 6, b: 5 }, answers: ['3.60'] },

  status: 'verified',
  bank_version: null,
};
