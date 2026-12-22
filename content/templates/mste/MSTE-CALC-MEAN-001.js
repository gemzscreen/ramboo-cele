// MSTE-CALC-MEAN-001 — average of a varying discharge over a day.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sineMean } from '../../../js/models/sineMean.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-MEAN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Average value of a function: daily mean of a discharge with a sine wave',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A: { min: 8, max: 40, step: 1, unit: 'L/s' },
    B: { min: 5, max: 30, step: 1, unit: 'L/s' },
  },
  constraints: [
    { rule: 'the wave is 30% to 90% of the base flow', test: (v) => v.B >= 0.3 * v.A && v.B <= 0.9 * v.A },
  ],

  stem: 'The flow of a spring that feeds a village changes through the day as q = {A} + {B} sin(πt/24), where q is in L/s and t is the time in hours from 0 to 24.',

  figure: null,
  model: sineMean,
  live: null,

  items: [
    {
      ask: 'Determine the average flow over the 24 hours.',
      pick: 'mean', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'averagedBaseAndPeak', value: (v, r) => v.A + v.B / 2 },
        { name: 'gavePeakFlow', value: (v, r) => r.peak },
        { name: 'gaveBaseFlow', value: (v, r) => v.A },
        { name: 'forgotTheTwo', value: (v, r) => v.A + v.B / Math.PI },
        { name: 'usedRootMeanSquare', value: (v, r) => v.A + v.B / Math.SQRT2 },
      ],
    },
  ],

  solution: (v, r) => [
    'The average of a function is its integral divided by the length of the interval: (1/24)∫q dt from 0 to 24.',
    `The constant part gives ${v.A} L/s.`,
    `The sine part gives (${v.B}/24)[−(24/π) cos(πt/24)] from 0 to 24 = (${v.B}/π)(1 + 1) = ${g(r.wave)} L/s.`,
    `Average: ${v.A} + ${g(r.wave)} = ${f(r.mean)} L/s.`,
  ],

  refs: ['Calculus: average value of a function, (1/(b − a))∫f dx'],

  // Hand-solved: 20 + 24/pi = 27.639.
  reference_instance: { vars: { A: 20, B: 12 }, answers: ['27.6'] },

  status: 'verified',
  bank_version: null,
};
