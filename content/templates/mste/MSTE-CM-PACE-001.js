// MSTE-CM-PACE-001 — schedule performance: forecast duration of a project that runs late.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { finishForecast } from '../../../js/models/finishForecast.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PACE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Schedule performance: forecast duration of a project that runs late',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 200, max: 480, step: 20, unit: 'days' },
    t: { min: 60, max: 180, step: 10, unit: 'days' },
    p: { min: 12, max: 45, step: 1, unit: '%' },
  },
  constraints: [
    { rule: '30 to 60% of the time is gone', test: (v) => v.t >= 0.3 * v.D && v.t <= 0.6 * v.D },
    { rule: 'the work is behind', test: (v) => { let r; try { r = finishForecast(v); } catch { return false; } return r.SPI >= 0.65 && r.SPI <= 0.92; } },
  ],

  stem: 'A building project is planned to take {D} days, with progress in a straight line from start to finish. After {t} days, {p}% of the work is done.',

  figure: null,
  model: finishForecast,
  live: null,

  items: [
    {
      ask: 'If the project keeps its present pace, how long will it take in all?',
      pick: 'F', unit: 'days', sig: 3,
      distractors: [
        { name: 'invertedIndex', value: (v, r) => v.D * r.SPI },
        { name: 'gaveDelay', value: (v, r) => r.late },
        { name: 'addedMissingProgress', value: (v, r) => v.D * (1 + (r.PV - v.p) / 100) },
        { name: 'tookMeanOfPlanAndForecast', value: (v, r) => (v.D + r.F) / 2 },
        { name: 'gaveTimeLeft', value: (v, r) => r.F - v.t },
        { name: 'addedTimeGone', value: (v, r) => v.D + v.t },
        { name: 'dividedIndexTwice', value: (v, r) => r.F / r.SPI },
      ],
      valid: (x, v) => x > v.t,
    },
  ],

  solution: (v, r) => [
    `Progress planned by now: ${v.t}/${v.D} = ${g(r.PV)}%.`,
    `Schedule performance index: ${v.p}/${g(r.PV)} = ${g(r.SPI)}. It is below 1, so the work is behind.`,
    `At the same pace: ${v.D}/${g(r.SPI)} = ${say(r.F)} days in all, or about ${Math.round(r.late)} days late.`,
    `Check: ${v.t} days for ${v.p}% gives ${v.t}/${v.p / 100} = ${g(r.F)} days for all of it.`,
  ],

  refs: ['Construction management: earned value, schedule performance index'],

  // Hand-solved: SPI = 32/40 = 0.8; 300/0.8 = 375.
  reference_instance: { vars: { D: 300, t: 120, p: 32 }, answers: ['375'] },

  status: 'verified',
  bank_version: null,
};
