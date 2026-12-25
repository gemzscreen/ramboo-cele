// MSTE-CM-LONGERDAYS-001 — job that runs late: working hours a day that still meet the date.
// Single item. Original scenario and wording (ROADMAP §3).
import { longerDays } from '../../../js/models/longerDays.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LONGERDAYS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Job that runs late: working hours a day that still meet the date',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 20, max: 80, step: 2, unit: 'days' },
    t: { min: 6, max: 50, step: 1, unit: 'days' },
    p: { min: 15, max: 75, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'days before the date', test: (v) => v.t <= 0.75 * v.T },
    { rule: 'a job that is late', test: (v) => v.p <= (95 * v.t) / v.T },
    { rule: 'hours that a crew can work for a short time', test: (v) => { let r; try { r = longerDays(v); } catch { return false; } return r.h >= 8.6 && r.h <= (v.T - v.t > 30 ? 10 : 12); } },
  ],

  stem: 'A crew has {T} working days for a job and works 8 hours a day. After {t} days, {p}% of the job is done. The number of workers stays the same.',

  figure: null,
  model: longerDays,
  live: null,

  items: [
    {
      ask: 'How many hours a day must the crew work from now on to finish on the last day? Each hour gives as much work as in the first {t} days.',
      pick: 'h', unit: 'hours', sig: 3,
      distractors: [
        { name: 'plannedPace', value: (v, r) => (8 * (100 - v.p) * v.T) / (100 * (v.T - v.t)) },
        { name: 'sharesInverted', value: (v, r) => (8 * v.p * (v.T - v.t)) / (v.t * (100 - v.p)) },
        { name: 'allDays', value: (v, r) => (8 * v.T) / (v.T - v.t) },
        { name: 'meantByNow', value: (v, r) => (800 * v.t) / (v.T * v.p) },
        { name: 'hoursAddedOnce', value: (v, r) => 8 + (r.h - 8) / 2 },
        { name: 'hoursAddedTwice', value: (v, r) => 8 + 2 * (r.h - 8) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.h },
        { name: 'half', value: (v, r) => r.h / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `In ${v.t} days the crew worked ${8 * v.t} hours for ${v.p}% of the job. 1% takes ${g((8 * v.t) / v.p)} hours.`,
    `The other ${100 - v.p}% takes ${g((8 * v.t * (100 - v.p)) / v.p)} hours, and ${v.T - v.t} days are left.`,
    `${g((8 * v.t * (100 - v.p)) / v.p)}/${v.T - v.t} = ${say(r.h)} hours a day. Tired crews do less in an hour, so for more than a few weeks a second crew is often the better way.`,
  ],

  refs: ['Construction management: recovery of a late schedule'],

  // Hand-solved: 8(15)(70)/(30 x 25) = 11.2.
  reference_instance: { vars: { T: 40, t: 15, p: 30 }, answers: ['11.2'] },

  status: 'verified',
  bank_version: null,
};
