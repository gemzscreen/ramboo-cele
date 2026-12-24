// MSTE-EDA-SPEED85-001 — 85th percentile of spot speeds in five classes.
// Single item. Original scenario and wording (ROADMAP §3).
import { speed85 } from '../../../js/models/speed85.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-SPEED85-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: '85th percentile of spot speeds in five classes',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    lo: { min: 20, max: 40, step: 5, unit: 'km/h' },
    w: { min: 10, max: 10, step: 1, unit: 'km/h' },
    n1: { min: 6, max: 16, step: 1, unit: '' },
    n2: { min: 20, max: 40, step: 1, unit: '' },
    n3: { min: 40, max: 70, step: 1, unit: '' },
    n4: { min: 24, max: 44, step: 1, unit: '' },
    n5: { min: 4, max: 14, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the 85th percentile lies well inside the fourth class', test: (v) => { const N = v.n1 + v.n2 + v.n3 + v.n4 + v.n5; const f = (0.85 * N - v.n1 - v.n2 - v.n3) / v.n4; return f >= 0.2 && f <= 0.85 && Math.abs(f - 0.5) >= 0.12; } },
  ],

  stem: 'Spot speeds on a road were sorted into five classes, each {w} km/h wide. The first class starts at {lo} km/h. From the slowest to the fastest class, there were {n1}, {n2}, {n3}, {n4} and {n5} vehicles. Take the speeds in a class as evenly spread.',

  figure: null,
  model: speed85,
  live: null,

  items: [
    {
      ask: 'Estimate the 85th percentile speed.',
      pick: 'S', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'middleOfClass', value: (v, r) => r.L4 + v.w / 2 },
        { name: 'fromTheTop', value: (v, r) => r.L4 + v.w - (r.S - r.L4) },
        { name: 'dividedByAll', value: (v, r) => r.L4 + ((0.85 * r.N - r.F3) * v.w) / r.N },
        { name: 'oneClassLower', value: (v, r) => r.S - v.w },
        { name: 'topOfClass', value: (v, r) => r.L4 + v.w },
        { name: 'median', value: (v, r) => v.lo + 2 * v.w + ((0.5 * r.N - v.n1 - v.n2) * v.w) / v.n3 },
        { name: 'shareOfRange', value: (v, r) => v.lo + 0.85 * 5 * v.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.8,
    },
  ],

  solution: (v, r) => [
    `There are ${r.N} vehicles, and 0.85(${r.N}) = ${g(0.85 * r.N)}. The first three classes hold ${r.F3}, so the speed lies in the fourth class, which starts at ${r.L4} km/h.`,
    `${r.L4} + ${v.w}(${g(0.85 * r.N)} − ${r.F3})/${v.n4} = ${say(r.S)} km/h. This speed is often used to set a speed limit.`,
  ],

  refs: ['Statistics: percentiles of grouped data'],

  // Hand-solved: 60 + 10(5/15).
  reference_instance: { vars: { lo: 30, w: 10, n1: 10, n2: 30, n3: 50, n4: 30, n5: 8 }, answers: ['66.3'] },

  status: 'verified',
  bank_version: null,
};
