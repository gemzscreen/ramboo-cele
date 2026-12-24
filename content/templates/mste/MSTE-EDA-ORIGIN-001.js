// MSTE-EDA-ORIGIN-001 — stiffness of a spring: best line that passes through zero.
// Single item. Original scenario and wording (ROADMAP §3).
import { springLine } from '../../../js/models/springLine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-ORIGIN-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.regression',
  archetype: 'Stiffness of a spring: best line that passes through zero',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x1: { min: 8, max: 14, step: 1, unit: 'mm' },
    x2: { min: 20, max: 28, step: 1, unit: 'mm' },
    x3: { min: 34, max: 44, step: 1, unit: 'mm' },
    y1: { min: 30, max: 80, step: 1, unit: 'N' },
    y2: { min: 90, max: 160, step: 1, unit: 'N' },
    y3: { min: 160, max: 240, step: 1, unit: 'N' },
  },
  constraints: [
    { rule: 'the readings scatter, but follow one line', test: (v) => { const a = [v.y1 / v.x1, v.y2 / v.x2, v.y3 / v.x3]; let r; try { r = springLine(v); } catch { return false; } return a.every((k) => Math.abs(k / r.k - 1) <= 0.12) && Math.abs(r.o / r.k - 1) >= 0.03 && Math.abs(a[0] / r.k - 1) >= 0.03; } },
  ],

  stem: 'A spring was stretched by {x1}, {x2} and {x3} mm, and the pull was {y1}, {y2} and {y3} N in this order. With no pull there is no stretch, so the line must pass through zero: y = kx.',

  figure: null,
  model: springLine,
  live: null,

  items: [
    {
      ask: 'Determine the stiffness k by least squares.',
      pick: 'k', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'ordinaryLine', value: (v, r) => r.o },
        { name: 'firstReading', value: (v, r) => v.y1 / v.x1 },
        { name: 'lastTwo', value: (v, r) => (v.y3 - v.y2) / (v.x3 - v.x2) },
        { name: 'firstTwo', value: (v, r) => (v.y2 - v.y1) / (v.x2 - v.x1) },
        { name: 'halfSum', value: (v, r) => r.a / (2 * r.b) },
        { name: 'inverse', value: (v, r) => r.b / r.a },
        { name: 'ends', value: (v, r) => (v.y3 - v.y1) / (v.x3 - v.x1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.02 * r.k,
    },
  ],

  solution: (v, r) => [
    `The sum of (y − kx)² is smallest when k = Σxy/Σx².`,
    `Σxy = ${v.x1}(${v.y1}) + ${v.x2}(${v.y2}) + ${v.x3}(${v.y3}) = ${r.a}. Σx² = ${v.x1}² + ${v.x2}² + ${v.x3}² = ${r.b}.`,
    `k = ${r.a}/${r.b} = ${say(r.k)} N/mm. The usual line with a constant would have a slope of ${g(r.o)}, but it would not pass through zero.`,
  ],

  refs: ['Regression: line through the origin'],

  // Hand-solved: 11280/2100 = 5.371.
  reference_instance: { vars: { x1: 10, x2: 20, x3: 40, y1: 48, y2: 100, y3: 220 }, answers: ['5.37'] },

  status: 'verified',
  bank_version: null,
};
