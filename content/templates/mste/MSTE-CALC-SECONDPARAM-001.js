// MSTE-CALC-SECONDPARAM-001 — second derivative of y by x for a curve given with a parameter.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { parametricSlope } from '../../../js/models/parametricSlope.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-SECONDPARAM-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Second derivative of y by x for a curve given with a parameter',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 2, max: 4, step: 1, unit: '' },
    b: { min: 2, max: 4, step: 1, unit: '' },
    c: { min: 2, max: 12, step: 1, unit: '' },
    T: { min: 1, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'no coefficient of 1 in the slope', test: (v) => 3 * v.b !== 2 * v.a },
    { rule: 'the curve is not level there', test: (v) => Math.abs(3 * v.b * v.T * v.T - v.c) >= 1 },
  ],

  stem: 'A curve is given by x = {a}t² and y = {b}t³ − {c}t.',

  figure: null,
  model: parametricSlope,
  live: null,

  items: [
    {
      ask: 'Determine d²y/dx² at t = {T}.',
      pick: 'q', unit: '', sig: 3,
      distractors: [
        { name: 'dividedSecondDerivatives', value: (v, r) => (6 * v.b * v.T) / (2 * v.a) },
        { name: 'gaveSlope', value: (v, r) => r.p },
        { name: 'leftOutLastDivision', value: (v, r) => r.dp },
        { name: 'multipliedByDerivativeOfX', value: (v, r) => r.dp * r.xt },
        { name: 'leftOutConstantTerm', value: (v, r) => (3 * v.b) / (2 * v.a) / r.xt },
        { name: 'gaveSecondDerivativeByParameter', value: (v, r) => 6 * v.b * v.T },
        { name: 'dividedSlopeAgain', value: (v, r) => Math.abs(r.p) / r.xt },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.05 * r.q,
    },
  ],

  solution: (v, r) => [
    `dx/dt = ${2 * v.a}t and dy/dt = ${3 * v.b}t² − ${v.c}, so dy/dx = (${3 * v.b}t² − ${v.c})/(${2 * v.a}t) = ${g((3 * v.b) / (2 * v.a))}t − ${g(v.c / (2 * v.a))}/t.`,
    `The second derivative is the derivative of dy/dx by t, divided by dx/dt once more.`,
    `d(dy/dx)/dt = ${g((3 * v.b) / (2 * v.a))} + ${g(v.c / (2 * v.a))}/t² = ${g(r.dp)} at t = ${v.T}.`,
    `d²y/dx² = ${g(r.dp)}/${g(r.xt)} = ${say(r.q)}. The quotient of the two second derivatives by t is not the second derivative by x.`,
  ],

  refs: ['Calculus: derivatives of curves with a parameter'],

  // Hand-solved: 1.5 + 0.75/4 = 1.6875; 1.6875/8 = 0.211.
  reference_instance: { vars: { a: 2, b: 2, c: 3, T: 2 }, answers: ['0.211'] },

  status: 'verified',
  bank_version: null,
};
