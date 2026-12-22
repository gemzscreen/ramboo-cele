// MSTE-EDA-REG-001 — least-squares line used to predict a settlement reading.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lineFit4 } from '../../../js/models/lineFit4.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-REG-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.regression',
  archetype: 'Least-squares line through four readings, used to predict a later one',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y1: { min: 5, max: 9, step: 1, unit: 'mm' },
    y2: { min: 10, max: 14, step: 1, unit: 'mm' },
    y3: { min: 14, max: 18, step: 1, unit: 'mm' },
    y4: { min: 17, max: 23, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'readings rise from month to month', test: (v) => v.y1 < v.y2 && v.y2 < v.y3 && v.y3 < v.y4 },
  ],

  stem: 'Settlement readings on a fuel tank foundation at the end of months 1, 2, 3 and 4 are {y1}, {y2}, {y3} and {y4} mm. The engineer fits a straight line '
    + 'to the readings by the method of least squares and extends it.',

  figure: null,
  model: lineFit4,
  live: null,

  items: [
    {
      ask: 'Determine the settlement the line predicts for the end of month 6.',
      pick: 'y6', unit: 'mm', sig: 3,
      distractors: [
        { name: 'forgotTheIntercept', value: (v, r) => 6 * r.slope },
        { name: 'addedSlopeToTheMean', value: (v, r) => r.yMean + 6 * r.slope },
        { name: 'evaluatedAtMonthFive', value: (v, r) => r.intercept + 5 * r.slope },
        { name: 'extendedTheLastStep', value: (v) => v.y4 + 2 * (v.y4 - v.y3) },
        { name: 'scaledTheLastReading', value: (v) => (v.y4 * 6) / 4 },
        { name: 'evaluatedAtMonthFour', value: (v, r) => r.intercept + 4 * r.slope },
      ],
    },
  ],

  solution: (v, r) => [
    `Means: x̄ = (1 + 2 + 3 + 4)/4 = 2.5 and ȳ = (${v.y1} + ${v.y2} + ${v.y3} + ${v.y4})/4 = ${g(r.yMean)} mm.`,
    `Σ(x − x̄)² = 2.25 + 0.25 + 0.25 + 2.25 = 5. Σ(x − x̄)(y − ȳ) = −1.5(${v.y1}) − 0.5(${v.y2}) + 0.5(${v.y3}) + 1.5(${v.y4}) = ${g(r.Sxy)}.`,
    `Slope: b = ${g(r.Sxy)}/5 = ${g(r.slope)} mm per month.`,
    `The line passes through (x̄, ȳ), so at month 6: y = ${g(r.yMean)} + ${g(r.slope)}(6 − 2.5) = ${f(r.y6)} mm.`,
    'A straight line only describes the early trend. Real consolidation slows down with time, so such a forecast is on the high side.',
  ],

  refs: ['Statistics: least-squares line, b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²'],

  // Hand-solved: mean = 51/4 = 12.75; Sxy = -9 - 5.5 + 7.5 + 28.5 = 21.5; b = 4.3; y6 = 12.75 + 4.3(3.5) = 27.8.
  reference_instance: { vars: { y1: 6, y2: 11, y3: 15, y4: 19 }, answers: ['27.8'] },

  status: 'verified',
  bank_version: null,
};
