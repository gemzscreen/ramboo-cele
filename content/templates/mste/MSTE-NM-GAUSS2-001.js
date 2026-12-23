// MSTE-NM-GAUSS2-001 — two-point Gauss quadrature for a volume of water.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gaussTwo } from '../../../js/models/gaussTwo.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-GAUSS2-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Two-point Gauss quadrature for a volume of water',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q0: { min: 20, max: 80, step: 5, unit: 'L/s' },
    T: { min: 10, max: 30, step: 2, unit: 'min' },
    b: { min: 20, max: 60, step: 5, unit: 'min' },
  },
  constraints: [
    { rule: 'the flow falls well within the time', test: (v) => v.b >= 1.4 * v.T && v.b <= 2.6 * v.T },
  ],

  stem: 'After a gate is closed, the flow that still leaves a pipe is q = {q0}e<sup>−t/{T}</sup> L/s, with t in minutes.',

  figure: null,
  model: gaussTwo,
  live: null,

  items: [
    {
      ask: 'Estimate the volume that leaves in the first {b} minutes by Gauss quadrature with two points.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedOnePoint', value: (v, r) => 0.06 * v.b * v.q0 * Math.exp(-v.b / (2 * v.T)) },
        { name: 'usedTrapezoid', value: (v, r) => 0.03 * v.b * v.q0 * (1 + Math.exp(-v.b / v.T)) },
        { name: 'leftOutHalfOfInterval', value: (v, r) => 2 * r.V },
        { name: 'forgotToShiftPoints', value: (v, r) => 0.03 * v.b * v.q0 * (Math.exp((-0.57735 * v.b) / (2 * v.T)) + Math.exp((0.57735 * v.b) / (2 * v.T))) },
        { name: 'usedLaterPointOnly', value: (v, r) => 0.06 * v.b * r.q2 },
        { name: 'usedEarlierPointOnly', value: (v, r) => 0.06 * v.b * r.q1 },
        { name: 'gaveAllTheWater', value: (v, r) => 0.06 * v.q0 * v.T },
      ],
    },
  ],

  solution: (v, r) => [
    `The points are at ±1/√3 of the half interval from the middle: t = ${g(v.b / 2)}(1 ∓ 0.57735), which is ${g(r.t1)} and ${g(r.t2)} min.`,
    `Flows there: ${g(r.q1)} and ${g(r.q2)} L/s. Both weights are 1.`,
    `Volume: (${v.b}/2)(60)(${g(r.q1)} + ${g(r.q2)})/1000 = ${say(r.V)} m³.`,
    `The exact integral gives ${g(r.exact)} m³.`,
  ],

  refs: ['Numerical methods: Gauss-Legendre quadrature'],

  // Hand-solved: points 6.340 and 23.660 min; 36.417 + 15.318 = 51.735; 0.9(51.735) = 46.6.
  reference_instance: { vars: { q0: 50, T: 20, b: 30 }, answers: ['46.6'] },

  status: 'verified',
  bank_version: null,
};
