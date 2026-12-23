// MSTE-EDA-MEDIAN-001 — median of grouped data: spot speeds in five classes.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { groupedMedian } from '../../../js/models/groupedMedian.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-MEDIAN-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.descriptive-statistics',
  archetype: 'Median of grouped data: spot speeds in five classes',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    f1: { min: 4, max: 14, step: 1, unit: 'vehicles' },
    f2: { min: 10, max: 30, step: 1, unit: 'vehicles' },
    f3: { min: 25, max: 45, step: 1, unit: 'vehicles' },
    f4: { min: 10, max: 30, step: 1, unit: 'vehicles' },
    f5: { min: 3, max: 12, step: 1, unit: 'vehicles' },
  },
  constraints: [
    { rule: 'the total is even', test: (v) => (v.f1 + v.f2 + v.f3 + v.f4 + v.f5) % 2 === 0 },
    { rule: 'the median is in the third class, and not near its middle', test: (v) => { let r; try { r = groupedMedian(v); } catch { return false; } return Math.abs(r.median - 65) >= 1.6 && r.median <= 68.4 && r.median >= 61.6; } },
  ],

  stem: 'Spot speeds were taken on a provincial road and sorted into classes: {f1} vehicles from 40 to 50 km/h, {f2} from 50 to 60 km/h, {f3} from 60 to 70 km/h, {f4} from 70 to 80 km/h and {f5} from 80 to 90 km/h. Within a class the speeds are taken as evenly spread.',

  figure: null,
  model: groupedMedian,
  live: null,

  items: [
    {
      ask: 'Determine the median speed.',
      pick: 'median', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveMean', value: (v, r) => r.mean },
        { name: 'gaveMiddleOfClass', value: (v, r) => 65 },
        { name: 'leftOutLowerClasses', value: (v, r) => 60 + (10 * r.N) / 2 / v.f3 },
        { name: 'startedOneClassLower', value: (v, r) => r.median - 10 },
        { name: 'dividedByTotal', value: (v, r) => 60 + (10 * (r.N / 2 - r.F)) / r.N },
        { name: 'countedFromTheTop', value: (v, r) => 130 - r.median },
      ],
    },
  ],

  solution: (v, r) => [
    `N = ${r.N} vehicles, so half of them are ${r.N / 2}.`,
    `The first two classes hold ${v.f1} + ${v.f2} = ${r.F} and the first three hold ${r.F + v.f3}. The median is in the class from 60 to 70 km/h.`,
    `Median = 60 + 10(${r.N / 2} − ${r.F})/${v.f3} = ${say(r.median)} km/h.`,
    `The mean, from the middles of the classes, is ${g(r.mean)} km/h. It is another measure.`,
  ],

  refs: ['Statistics: median of grouped data'],

  // Hand-solved: N 100, F 22, 60 + 10(28)/40 = 67.0.
  reference_instance: { vars: { f1: 6, f2: 16, f3: 40, f4: 26, f5: 12 }, answers: ['67.0'] },

  status: 'verified',
  bank_version: null,
};
