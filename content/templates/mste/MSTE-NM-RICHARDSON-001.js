// MSTE-NM-RICHARDSON-001 — better integral from two trapezoidal results.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { richardsonTrapezoid } from '../../../js/models/richardsonTrapezoid.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-RICHARDSON-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Better integral from two trapezoidal results',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    T1: { min: 12, max: 90, step: 0.2, unit: '' },
    T2: { min: 12, max: 90, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the two results differ by 5 to 20%', test: (v) => Math.abs(v.T1 / v.T2 - 1) >= 0.05 && Math.abs(v.T1 / v.T2 - 1) <= 0.2 },
  ],

  stem: 'The volume of water that a storm brings to a reservoir is the area under its inflow curve. The area is found by the trapezoidal rule. With the readings of every second hour it is {T1} thousand m³, and with the readings of every hour it is {T2} thousand m³. The error of the rule goes down with the square of the step.',

  figure: null,
  model: richardsonTrapezoid,
  live: null,

  items: [
    {
      ask: 'Use the two results to get a better value of the volume by Richardson extrapolation.',
      pick: 'I', unit: 'thousand m³', sig: 3,
      distractors: [
        { name: 'tookMean', value: (v, r) => (v.T1 + v.T2) / 2 },
        { name: 'addedWholeDifference', value: (v, r) => 2 * v.T2 - v.T1 },
        { name: 'subtractedShift', value: (v, r) => v.T2 - r.shift },
        { name: 'usedSixteenth', value: (v, r) => v.T2 + (v.T2 - v.T1) / 15 },
        { name: 'weightedOtherWay', value: (v, r) => v.T1 - r.shift },
        { name: 'gaveSecondResult', value: (v, r) => v.T2 },
        { name: 'addedHalfOfDifference', value: (v, r) => v.T2 + (v.T2 - v.T1) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `With half the step the error is only a quarter as large. So the change from ${v.T1} to ${v.T2} removed three quarters of the first error.`,
    `What is left is one third of that change: (${v.T2} − ${v.T1})/3 = ${g(r.shift)}.`,
    `Better value: ${v.T2} ${r.shift < 0 ? '−' : '+'} ${g(Math.abs(r.shift))} = ${say(r.I)} thousand m³. This is the same as (4 × ${v.T2} − ${v.T1})/3, the result of Simpson’s rule.`,
  ],

  refs: ['Numerical methods: Richardson extrapolation (Romberg)'],

  // Hand-solved: 18.5 − 1.5/3 = 18.0.
  reference_instance: { vars: { T1: 20, T2: 18.5 }, answers: ['18.0'] },

  status: 'verified',
  bank_version: null,
};
