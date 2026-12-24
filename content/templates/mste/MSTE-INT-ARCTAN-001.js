// MSTE-INT-ARCTAN-001 — total of a leak whose rate falls: integral that gives an arctangent.
// Single item. Original scenario and wording (ROADMAP §3).
import { arctanTotal } from '../../../js/models/arctanTotal.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-INT-ARCTAN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Total of a leak whose rate falls: integral that gives an arctangent',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q0: { min: 40, max: 200, step: 10, unit: 'L/h' },
    c: { min: 2, max: 6, step: 0.5, unit: 'h' },
    T: { min: 3, max: 12, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the leak runs 1 to 3 times the time of the half rate', test: (v) => v.T >= v.c && v.T <= 3 * v.c },
  ],

  stem: 'A tank starts to leak. As it empties, the leak slows down. After t hours its rate is q = {q0}/[1 + (t/{c})²] liters per hour. It is closed after {T} hours.',

  figure: null,
  model: arctanTotal,
  live: null,

  items: [
    {
      ask: 'How many liters were lost?',
      pick: 'V', unit: 'L', sig: 3,
      distractors: [
        { name: 'steadyRate', value: (v, r) => v.q0 * v.T },
        { name: 'leftOutScale', value: (v, r) => v.q0 * Math.atan(r.u) },
        { name: 'neverStops', value: (v, r) => r.Vm },
        { name: 'usedLogarithm', value: (v, r) => (v.q0 * v.c * Math.log(1 + r.u * r.u)) / 2 },
        { name: 'trapezoid', value: (v, r) => (v.q0 * v.T * (1 + 1 / (1 + r.u * r.u))) / 2 },
        { name: 'rateAtEnd', value: (v, r) => (v.q0 * v.T) / (1 + r.u * r.u) },
        { name: 'dividedByScale', value: (v, r) => (v.q0 * Math.atan(r.u)) / v.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Let u = t/${v.c}, so dt = ${v.c} du. The integral of du/(1 + u²) is arctan u.`,
    `V = ${v.q0}(${v.c}) arctan(${v.T}/${v.c}) = ${v.q0 * v.c}(${g(Math.atan(r.u))}) = ${say(r.V)} L. The angle must be in radians.`,
  ],

  refs: ['Calculus: integrals that give inverse trigonometric functions'],

  // Hand-solved: 400 (pi/4) = 314.16.
  reference_instance: { vars: { q0: 100, c: 4, T: 4 }, answers: ['314'] },

  status: 'verified',
  bank_version: null,
};
