// MSTE-SURV-WEIGHT-001 — two results with different probable errors: error of the weighted mean.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { weightedPair } from '../../../js/models/weightedPair.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-WEIGHT-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Two results with different probable errors: error of the weighted mean',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x1: { min: 400, max: 400.2, step: 0.01, unit: 'm' },
    x2: { min: 400.02, max: 400.28, step: 0.01, unit: 'm' },
    E1: { min: 4, max: 20, step: 1, unit: 'mm' },
    E2: { min: 6, max: 30, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the second result is 20 to 90 mm longer', test: (v) => v.x2 - v.x1 >= 0.02 && v.x2 - v.x1 <= 0.09 },
    { rule: 'the gap suits the two probable errors', test: (v) => 1000 * (v.x2 - v.x1) <= 3 * Math.hypot(v.E1, v.E2) },
    { rule: 'the second party is less precise', test: (v) => v.E2 >= 1.3 * v.E1 && v.E2 <= 3 * v.E1 },
  ],

  stem: 'Two parties measured the same line. The first found {x1:cm} m with a probable error of ±{E1} mm. The second found {x2:cm} m with a probable error of ±{E2} mm. The two results are combined with weights that go with the inverse squares of their probable errors.',

  figure: null,
  model: weightedPair,
  live: null,

  items: [
    {
      ask: 'Determine the probable error of the combined length, from the two given probable errors.',
      pick: 'E', unit: 'mm', sig: 3,
      distractors: [
        { name: 'addedSquares', value: (v, r) => Math.hypot(v.E1, v.E2) },
        { name: 'averagedErrors', value: (v, r) => (v.E1 + v.E2) / 2 },
        { name: 'halvedTheRoot', value: (v, r) => Math.hypot(v.E1, v.E2) / 2 },
        { name: 'gaveSmaller', value: (v, r) => v.E1 },
        { name: 'addedAsParallel', value: (v, r) => (v.E1 * v.E2) / (v.E1 + v.E2) },
        { name: 'dividedByRootTwo', value: (v, r) => v.E1 / Math.SQRT2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Weights: 1/${v.E1}² and 1/${v.E2}², or ${g(r.w)} to 1.`,
    `The combined length is ${v.x1.toFixed(2)} m plus ${g(r.mm)} mm. It lies nearer to the more precise result.`,
    `The weights add up: 1/E² = 1/${v.E1}² + 1/${v.E2}².`,
    `E = (${v.E1})(${v.E2})/√(${v.E1}² + ${v.E2}²) = ±${say(r.E)} mm, which is less than either error alone.`,
  ],

  refs: ['Theory of errors: weighted mean'],

  // Hand-solved: 200/√500 = 8.94.
  reference_instance: { vars: { x1: 400.05, x2: 400.11, E1: 10, E2: 20 }, answers: ['8.94'] },

  status: 'verified',
  bank_version: null,
};
