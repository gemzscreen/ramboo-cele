// MSTE-SAFE-RATE-001 — disabling-injury frequency rate on a construction site.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { injuryFrequency } from '../../../js/models/injuryFrequency.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const model = (v) => injuryFrequency({ ...v, h: 8 });

export default {
  id: 'MSTE-SAFE-RATE-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Disabling-injury frequency rate per million employee-hours',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    n: { min: 2, max: 9, step: 1, unit: 'injuries' },
    W: { min: 40, max: 200, step: 10, unit: 'workers' },
    D: { min: 200, max: 300, step: 10, unit: 'days' },
  },
  constraints: [
    { rule: 'rate between 3 and 60 per million hours', test: (v) => { const r = (v.n * 1e6) / (v.W * 8 * v.D); return r >= 3 && r <= 60; } },
  ],

  stem: 'A contractor’s safety officer is preparing the annual accident report for a flyover project. During the year the site had an average '
    + 'of {W} workers, each working 8 hours a day for {D} days, and {n} disabling injuries were recorded. The frequency rate is the number of '
    + 'disabling injuries per 1 000 000 employee-hours of exposure.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the disabling-injury frequency rate.',
      pick: 'rate', unit: '', sig: 3,
      distractors: [
        { name: 'used200000HourBase', value: (v, r) => (v.n * 200000) / r.hours },
        { name: 'forgotHoursPerDay', value: (v) => (v.n * 1e6) / (v.W * v.D) },
        { name: 'usedCalendarDays', value: (v) => (v.n * 1e6) / (v.W * 8 * 365) },
        { name: 'used24HourDays', value: (v, r) => r.rate / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `Employee-hours of exposure: ${v.W} × 8 × ${v.D} = ${r.hours} h.`,
    `Frequency rate = (injuries × 1 000 000)/exposure = (${v.n} × 1 000 000)/${r.hours} = ${f(r.rate)} disabling injuries per million employee-hours.`,
    'The rate counts how often injuries happen. How serious they are is measured by the severity rate, which uses days lost instead of the number of injuries.',
  ],

  refs: ['Safety statistics: frequency rate = disabling injuries × 1 000 000 / employee-hours of exposure'],

  // Hand-solved: hours = 100(8)(250) = 200000; rate = 3(1000000)/200000 = 15.0.
  reference_instance: { vars: { n: 3, W: 100, D: 250 }, answers: ['15.0'] },

  status: 'verified',
  bank_version: null,
};
