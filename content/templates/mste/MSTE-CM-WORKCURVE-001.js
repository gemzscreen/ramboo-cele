// MSTE-CM-WORKCURVE-001 — progress that starts slowly and ends slowly: planned percentage on a day.
// Single item. Original scenario and wording (ROADMAP §3).
import { workCurve } from '../../../js/models/workCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-WORKCURVE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Progress that starts slowly and ends slowly: planned percentage on a day',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 180, max: 480, step: 30, unit: 'days' },
    t: { min: 65, max: 315, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'the day is in the middle third, not close to its ends or center', test: (v) => v.t / v.T >= 0.36 && v.t / v.T <= 0.64 && Math.abs(v.t / v.T - 0.5) >= 0.05 },
  ],

  stem: 'A building is planned to take {T} days. The work done in a day is planned to rise evenly from zero during the first third of the time, to stay at its highest value during the second third, and to fall evenly to zero during the last third.',

  figure: null,
  model: workCurve,
  live: null,

  items: [
    {
      ask: 'What percentage of the work should be done after {t} days?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'evenProgress', value: (v, r) => 100 * r.x },
        { name: 'noSlowStart', value: (v, r) => r.m * v.t },
        { name: 'thirdDone', value: (v, r) => 100 / 3 + r.m * (v.t - v.T / 3) },
        { name: 'meanRate', value: (v, r) => 25 + (100 * (v.t - v.T / 3)) / v.T },
        { name: 'stillToDo', value: (v, r) => 100 - r.p },
        { name: 'sixthDone', value: (v, r) => 100 / 6 + r.m * (v.t - v.T / 3) },
        { name: 'stillRising', value: (v, r) => 225 * r.x * r.x },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.p) >= 1.2,
    },
  ],

  solution: (v, r) => [
    `Draw the work per day against time. It is a trapezoid with an area of 100%: ½m(${v.T / 3}) + m(${v.T / 3}) + ½m(${v.T / 3}) = 100, so the highest rate is m = ${g(r.m)}% a day.`,
    `The first ${v.T / 3} days give ½(${g(r.m)})(${v.T / 3}) = 25%. The next ${v.t} − ${v.T / 3} = ${v.t - v.T / 3} days give ${g(r.m)}(${v.t - v.T / 3}) = ${g(r.p - 25)}%. Together ${say(r.p)}%. This is the S-curve of a project. An even share would be ${g(100 * r.x)}%, so a job on this plan is behind an even share in its first half and ahead of it in its second half.`,
  ],

  refs: ['Construction management: progress S-curve'],

  // Hand-solved: 360 days, 150 gone: 150/360 = 0.416667% a day; 25 + 30(0.416667) = 37.5.
  reference_instance: { vars: { T: 360, t: 150 }, answers: ['37.5'] },

  status: 'verified',
  bank_version: null,
};
