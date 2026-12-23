// MSTE-SAFE-HOURSNEEDED-001 — days without a lost-time injury that bring the frequency rate down.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { safeHoursNeeded } from '../../../js/models/safeHoursNeeded.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-HOURSNEEDED-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Days without a lost-time injury that bring the frequency rate down',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 2, max: 6, step: 1, unit: 'injuries' },
    H: { min: 300, max: 900, step: 10, unit: 'thousand hours' },
    F: { min: 2.5, max: 6, step: 0.5, unit: '' },
    w: { min: 80, max: 300, step: 10, unit: 'workers' },
    d: { min: 8, max: 8, step: 1, unit: 'hours' },
  },
  constraints: [
    { rule: '40 to 400 days are needed, not close to a whole number', test: (v) => { let r; try { r = safeHoursNeeded(v); } catch { return false; } return r.x >= 40 && r.x <= 400 && r.x % 1 >= 0.05 && r.x % 1 <= 0.95; } },
  ],

  stem: 'A project has had {n} lost-time (disabling) injuries in {H},000 man-hours. The frequency rate is the number of such injuries per 1,000,000 man-hours. The site has {w} workers, and each works {d} hours a day.',

  figure: null,
  model: safeHoursNeeded,
  live: null,

  items: [
    {
      ask: 'If no more injuries happen, after how many working days is the frequency rate first not more than {F}?',
      pick: 'days', unit: 'days', sig: 3, decimals: 0,
      distractors: [
        { name: 'countedAllHours', value: (v, r) => Math.ceil((1000 * r.T) / (v.w * v.d)) },
        { name: 'usedTenHoursADay', value: (v, r) => Math.ceil((1000 * r.more) / (v.w * 10)) },
        { name: 'usedHoursSoFar', value: (v, r) => Math.ceil((1000 * v.H) / (v.w * v.d)) },
        { name: 'countedOneInjuryLess', value: (v, r) => Math.ceil(Math.abs((1e6 * (v.n - 1)) / v.F - 1000 * v.H) / (v.w * v.d)) },
        { name: 'countedOneInjuryMore', value: (v, r) => Math.ceil(((1e6 * (v.n + 1)) / v.F - 1000 * v.H) / (v.w * v.d)) },
        { name: 'usedShareOfRates', value: (v, r) => Math.ceil((1000 * v.H * (1 - v.F / r.now)) / (v.w * v.d)) },
      ],
      valid: (x, v, r) => x >= 5 && Math.abs(x - r.days) >= 0.05 * r.days,
    },
  ],

  solution: (v, r) => [
    `Rate now: ${v.n}(1,000,000)/${v.H},000 = ${g(r.now)}.`,
    `For a rate of ${v.F} the project needs ${v.n}(1,000,000)/${v.F} = ${Math.round(1000 * r.T).toLocaleString('en-US')} man-hours in all, so ${Math.round(1000 * r.more).toLocaleString('en-US')} more.`,
    `One day gives ${v.w}(${v.d}) = ${v.w * v.d} man-hours. ${Math.round(1000 * r.more).toLocaleString('en-US')}/${v.w * v.d} = ${g(r.x)}, so ${r.days} days.`,
  ],

  refs: ['Construction safety: frequency rate (DOLE OSH Standards, Rule 1050)'],

  // Hand-solved: 3(10⁶)/4 = 750,000; 250,000/1200 = 208.3, so 209.
  reference_instance: { vars: { n: 3, H: 500, F: 4, w: 150, d: 8 }, answers: ['209'] },

  status: 'verified',
  bank_version: null,
};
