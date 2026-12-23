// MSTE-EDA-MODE-001 — mode of grouped data.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { groupedMode } from '../../../js/models/groupedMode.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-MODE-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Mode of grouped data',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 20, max: 70, step: 5, unit: 'mm' },
    w: { min: 5, max: 10, step: 1, unit: 'mm' },
    f0: { min: 6, max: 24, step: 1, unit: '' },
    f1: { min: 20, max: 40, step: 1, unit: '' },
    f2: { min: 6, max: 24, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the fullest class leads by 3 or more, and the neighbors differ', test: (v) => v.f1 >= v.f0 + 3 && v.f1 >= v.f2 + 3 && Math.abs(v.f0 - v.f2) >= 3 },
    { rule: 'the class width shows', test: (v) => v.w >= 0.16 * v.L },
  ],

  stem: 'The slumps of the concrete delivered to a site are sorted into classes {w} mm wide. The fullest class starts at {L} mm and has {f1} tests. The class just below it has {f0} tests and the class just above it has {f2}.',

  figure: null,
  model: groupedMode,
  live: null,

  items: [
    {
      ask: 'Determine the mode of the slumps by interpolation, using how far the fullest class leads each of its two neighbors.',
      pick: 'M', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveMiddleOfClass', value: (v, r) => v.L + v.w / 2 },
        { name: 'swappedNeighbors', value: (v, r) => v.L + (v.w * r.d2) / (r.d1 + r.d2) },
        { name: 'gaveLowerBoundary', value: (v, r) => v.L },
        { name: 'usedShareOfCount', value: (v, r) => v.L + (v.w * v.f1) / (v.f0 + v.f1 + v.f2) },
        { name: 'dividedByFullestCount', value: (v, r) => v.L + (v.w * r.d1) / v.f1 },
        { name: 'gaveUpperBoundary', value: (v, r) => v.L + v.w },
        { name: 'usedCountsOtherWay', value: (v, r) => v.L + (v.w * v.f0) / (v.f0 + v.f2) },
      ],
    },
  ],

  solution: (v, r) => [
    `The fullest class leads the one below by ${v.f1} − ${v.f0} = ${r.d1} and the one above by ${v.f1} − ${v.f2} = ${r.d2}.`,
    `Mode = L + w × d<sub>1</sub>/(d<sub>1</sub> + d<sub>2</sub>) = ${v.L} + ${v.w}(${r.d1})/${r.d1 + r.d2} = ${say(r.M)} mm.`,
    `The mode leans toward the neighbor with more tests.`,
  ],

  refs: ['Statistics: mode of grouped data'],

  // Hand-solved: 40 + 10(10)/16 = 46.25, or 46.3: with 21 above, 40 + 10(10)/17 = 45.9.
  reference_instance: { vars: { L: 40, w: 10, f0: 18, f1: 28, f2: 21 }, answers: ['45.9'] },

  status: 'verified',
  bank_version: null,
};
