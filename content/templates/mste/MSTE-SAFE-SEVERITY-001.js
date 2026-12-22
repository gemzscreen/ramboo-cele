// MSTE-SAFE-SEVERITY-001 — injury severity rate on a construction site.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { injurySeverity } from '../../../js/models/injurySeverity.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const model = (v) => injurySeverity({ ...v, h: 8 });

export default {
  id: 'MSTE-SAFE-SEVERITY-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Injury severity rate: days lost per million employee-hours',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    d: { min: 40, max: 400, step: 10, unit: 'days' },
    W: { min: 50, max: 250, step: 10, unit: 'workers' },
    D: { min: 150, max: 300, step: 10, unit: 'days' },
  },
  constraints: [
    { rule: 'rate between 150 and 2500', test: (v) => { const r = model(v).rate; return r >= 150 && r <= 2500; } },
  ],

  stem: 'Over {D} working days, a building site with an average of {W} workers on 8-hour shifts was charged with {d} lost days for disabling injuries. The severity rate is the number of days lost per 1 000 000 employee-hours of exposure.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the severity rate of the site, in days lost per million employee-hours.',
      pick: 'rate', unit: '', sig: 3,
      distractors: [
        { name: 'used200000HourBase', value: (v, r) => r.rate / 5 },
        { name: 'forgotHoursPerDay', value: (v, r) => 8 * r.rate },
        { name: 'used24HourDays', value: (v, r) => r.rate / 3 },
        { name: 'usedCalendarDays', value: (v, r) => (r.rate * v.D) / 365 },
        { name: 'gaveDaysPerThousandWorkers', value: (v, r) => (1000 * v.d) / v.W },
      ],
    },
  ],

  solution: (v, r) => [
    `Employee-hours of exposure: ${v.W}(${v.D})(8) = ${r.hours} h.`,
    `Severity rate = ${v.d}(1 000 000)/${r.hours} = ${f(r.rate)} days lost per million employee-hours.`,
    'The frequency rate counts the injuries. The severity rate shows how serious they were.',
  ],

  refs: ['Safety statistics: severity rate = days lost × 1 000 000 / employee-hours of exposure'],

  // Hand-solved: 120(200)(8) = 192000 h; 170 x 10^6/192000 = 885.42.
  reference_instance: { vars: { d: 170, W: 120, D: 200 }, answers: ['885'] },

  status: 'verified',
  bank_version: null,
};
