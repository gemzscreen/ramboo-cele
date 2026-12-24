// MSTE-EDA-CONTROLCHART-001 — control chart: chance that the next sample shows a shift of the process.
// Single item. Original scenario and wording (ROADMAP §3).
import { chartAlarm } from '../../../js/models/chartAlarm.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-CONTROLCHART-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.estimation-testing',
  archetype: 'Control chart: chance that the next sample shows a shift of the process',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 2, max: 8, step: 0.5, unit: 'mm' },
    D: { min: 2, max: 10, step: 0.5, unit: 'mm' },
    n: { min: 4, max: 9, step: 1, unit: 'pipes' },
  },
  constraints: [
    { rule: 'the chance is 5 to 80%', test: (v) => { let r; try { r = chartAlarm(v); } catch { return false; } return r.P >= 5 && r.P <= 80; } },
  ],

  stem: 'A plant casts concrete pipes. The wall thickness is normal with a standard deviation of {s} mm. Every hour {n} pipes are measured, and their mean is marked on a control chart. The limits of the chart lie three standard errors of the mean above and below the target. A form then wears, and the mean thickness of the process rises by {D} mm above the target. The standard deviation stays the same.',

  figure: null,
  model: chartAlarm,
  live: null,

  items: [
    {
      ask: 'What is the chance that the next sample mean falls above the upper limit?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveInside', value: (v, r) => 100 - r.P },
        { name: 'usedSingleValues', value: (v, r) => r.single },
        { name: 'usedLimitsOfTwo', value: (v, r) => r.two },
        { name: 'usedShiftOnly', value: (v, r) => r.only },
        { name: 'noShift', value: (v, r) => 0.135 },
        { name: 'halfOfIt', value: (v, r) => r.P / 2 },
        { name: 'usedSampleNotRoot', value: (v, r) => r.root },
        { name: 'meanToLimit', value: (v, r) => 50 - r.P },
      ],
      valid: (x, v, r) => x > 0.1 && x < 99.9 && Math.abs(x - r.P) >= Math.max(1, 0.05 * r.P),
    },
  ],

  solution: (v, r) => [
    `Standard error of the mean: ${v.s}/√${v.n} = ${g(r.e)} mm. The upper limit lies 3(${g(r.e)}) = ${g(3 * r.e)} mm above the target.`,
    `The new mean of the process is ${v.D} mm above the target, so the limit is ${g(3 * r.e)} − ${v.D} = ${g(3 * r.e - v.D)} mm from it, or z = ${g(3 * r.e - v.D)}/${g(r.e)} = ${g(r.z)}.`,
    `The area of the normal curve beyond z = ${g(r.z)} is ${say(r.P)}%. If the next sample misses the shift, each later sample has the same chance to find it. On average it takes ${g(100 / r.P)} samples.`,
  ],

  refs: ['Statistics: control charts, normal distribution'],

  // Hand-solved: z = 1.4: 8.08.
  reference_instance: { vars: { s: 5, D: 4, n: 4 }, answers: ['8.08'] },

  status: 'verified',
  bank_version: null,
};
