// MSTE-TRANS-DELAY-001 — signal: mean uniform delay of a vehicle.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { uniformDelay } from '../../../js/models/uniformDelay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-DELAY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Signal: mean uniform delay of a vehicle',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 60, max: 120, step: 5, unit: 's' },
    g: { min: 20, max: 50, step: 1, unit: 's' },
    X: { min: 0.5, max: 0.95, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the green is 25 to 55% of the cycle', test: (v) => v.g >= 0.25 * v.C && v.g <= 0.55 * v.C },
  ],

  stem: 'One approach of a signalized intersection has an effective green of {g} s in a cycle of {C} s. Its flow is {X} of its capacity, and the vehicles arrive evenly. Use the uniform delay d = 0.5C(1 − g/C)²/[1 − X(g/C)].',

  figure: null,
  model: uniformDelay,
  live: null,

  items: [
    {
      ask: 'Determine the mean uniform delay of a vehicle on this approach.',
      pick: 'd', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutDenominator', value: (v, r) => (0.5 * v.C * (1 - v.g / v.C) ** 2) },
        { name: 'leftOutSquare', value: (v, r) => (0.5 * v.C * (1 - v.g / v.C)) / (1 - (v.X * v.g) / v.C) },
        { name: 'gaveHalfRed', value: (v, r) => (v.C - v.g) / 2 },
        { name: 'usedGreenShare', value: (v, r) => (0.5 * v.C * (v.g / v.C) ** 2) / (1 - (v.X * v.g) / v.C) },
        { name: 'usedFlowOnly', value: (v, r) => (0.5 * v.C * (1 - v.g / v.C) ** 2) / (1 - v.X) },
        { name: 'usedRedInDenominator', value: (v, r) => (0.5 * v.C * (1 - v.g / v.C) ** 2) / (1 - v.X * (1 - v.g / v.C)) },
        { name: 'gaveRed', value: (v, r) => v.C - v.g },
      ],
      valid: (x) => x < 120,
    },
  ],

  solution: (v, r) => [
    `g/C = ${v.g}/${v.C} = ${g(v.g / v.C)}.`,
    `d = 0.5(${v.C})(1 − ${g(v.g / v.C)})²/[1 − ${v.X}(${g(v.g / v.C)})] = ${say(r.d)} s.`,
  ],

  refs: ['Traffic engineering: uniform delay at a signal'],

  // Hand-solved: 45(0.36)/0.68 = 23.8.
  reference_instance: { vars: { C: 90, g: 36, X: 0.8 }, answers: ['23.8'] },

  status: 'verified',
  bank_version: null,
};
