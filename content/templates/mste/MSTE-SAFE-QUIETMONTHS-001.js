// MSTE-SAFE-QUIETMONTHS-001 — known injury rate: chance that a period passes without a lost-time injury.
// Single item. Original scenario and wording (ROADMAP §3).
import { quietMonths } from '../../../js/models/quietMonths.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-QUIETMONTHS-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Known injury rate: chance that a period passes without a lost-time injury',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    f: { min: 2, max: 9, step: 0.5, unit: '' },
    N: { min: 80, max: 400, step: 10, unit: 'workers' },
    h: { min: 8, max: 10, step: 1, unit: 'h' },
    d: { min: 40, max: 150, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'neither sure nor hopeless', test: (v) => { let r; try { r = quietMonths(v); } catch { return false; } return r.m >= 0.25 && r.m <= 1.6; } },
  ],

  stem: 'On similar jobs, a contractor has had {f} lost-time injuries for each million employee-hours. A new job has {N} workers, who each work {h} hours a day. Suppose that injuries come at random at the same rate (Poisson distribution).',

  figure: null,
  model: quietMonths,
  live: null,

  items: [
    {
      ask: 'What is the chance that the first {d} working days pass without a lost-time injury?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'atLeastOne', value: (v, r) => 100 - r.P },
        { name: 'straightLine', value: (v, r) => 100 * (1 - r.m) },
        { name: 'exactlyOne', value: (v, r) => r.m * r.P },
        { name: 'per200000', value: (v, r) => 100 * Math.exp(-r.m * 5) },
        { name: 'rounded', value: (v, r) => 100 / (1 + r.m) },
        { name: 'noneOrOne', value: (v, r) => r.P * (1 + r.m) },
        { name: 'halfTime', value: (v, r) => 100 * Math.exp(-r.m / 2) },
        { name: 'commonLog', value: (v, r) => 100 * 10 ** -r.m },
      ],
      valid: (x, v, r) => x > 1 && x < 99 && Math.abs(x - r.P) >= 1.5,
    },
  ],

  solution: (v, r) => [
    `Hours of work: ${v.N}(${v.h})(${v.d}) = ${g(1000 * r.H)}. Injuries to expect: ${v.f}(${g(1000 * r.H)})/10<sup>6</sup> = ${g(r.m)}.`,
    `For the Poisson distribution, the chance of none is e<sup>−${g(r.m)}</sup> = ${g(r.P / 100)}, or ${say(r.P)}%. A quiet period is therefore no proof that a site is safe. Unsafe acts and near misses are counted too, because they happen more often and show a problem sooner.`,
  ],

  refs: ['Construction safety: frequency rate, Poisson distribution'],

  // Hand-solved: 4, 250 workers, 8 h, 100 days: 200 000 h: 0.8: 44.9329%.
  reference_instance: { vars: { f: 4, N: 250, h: 8, d: 100 }, answers: ['44.9'] },

  status: 'verified',
  bank_version: null,
};
