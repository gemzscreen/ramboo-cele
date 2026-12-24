// MSTE-DE-BERNOULLI-001 — bernoulli equation: value of the solution at a point.
// Single item. Original scenario and wording (ROADMAP §3).
import { bernoulliCurve } from '../../../js/models/bernoulliCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-BERNOULLI-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Bernoulli equation: value of the solution at a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 0.4, max: 1, step: 0.1, unit: '' },
    Q: { min: 0.05, max: 0.4, step: 0.05, unit: '' },
    y0: { min: 1, max: 4, step: 0.5, unit: '' },
    x: { min: 0.5, max: 2.5, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the squared term matters', test: (v) => v.Q * v.y0 >= 0.3 * v.P && v.Q * v.y0 <= 0.8 * v.P },
    { rule: 'the value changes clearly', test: (v) => { let r; try { r = bernoulliCurve(v); } catch { return false; } return r.y >= 0.15 && r.y <= 0.85 * v.y0; } },
  ],

  stem: 'A quantity y follows dy/dx + {P}y = {Q}y², and y = {y0} at x = 0.',

  figure: null,
  model: bernoulliCurve,
  live: null,

  items: [
    {
      ask: 'What is y at x = {x}?',
      pick: 'y', unit: '', sig: 3,
      distractors: [
        { name: 'linearOnly', value: (v, r) => v.y0 * Math.exp(-v.P * v.x) },
        { name: 'signOfPower', value: (v, r) => 1 / (v.Q / v.P + r.c * Math.exp(-v.P * v.x)) },
        { name: 'leftReciprocal', value: (v, r) => r.u },
        { name: 'signOfQ', value: (v, r) => 1 / (-v.Q / v.P + (1 / v.y0 + v.Q / v.P) * Math.exp(v.P * v.x)) },
        { name: 'leftOutConstant', value: (v, r) => 1 / (r.c * Math.exp(v.P * v.x)) },
        { name: 'straightStep', value: (v, r) => v.y0 + v.x * (v.Q * v.y0 ** 2 - v.P * v.y0) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `Divide by y² and let u = 1/y, so du/dx = −(1/y²)dy/dx. The equation becomes linear: du/dx − ${v.P}u = −${v.Q}.`,
    `Solution: u = ${v.Q}/${v.P} + Ce<sup>${v.P}x</sup>. At x = 0, u = 1/${v.y0}, so C = ${g(r.c)}.`,
    `At x = ${v.x}: u = ${g(v.Q / v.P)} + ${g(r.c)}e<sup>${g(v.P * v.x)}</sup> = ${g(r.u)}, and y = 1/u = ${say(r.y)}.`,
  ],

  refs: ['Differential equations: Bernoulli equation'],

  // Hand-solved: u = 0.4 + 0.1e.
  reference_instance: { vars: { P: 0.5, Q: 0.2, y0: 2, x: 2 }, answers: ['1.49'] },

  status: 'verified',
  bank_version: null,
};
