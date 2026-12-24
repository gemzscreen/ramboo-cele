// MSTE-CM-RAINDAYS-001 — outdoor work in the rainy season: calendar days to plan.
// Single item. Original scenario and wording (ROADMAP §3).
import { rainyMonths } from '../../../js/models/rainyMonths.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-RAINDAYS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Outdoor work in the rainy season: calendar days to plan',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 30, max: 120, step: 5, unit: 'days' },
    w: { min: 5, max: 6, step: 1, unit: 'days' },
    p: { min: 15, max: 40, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'The earthwork of a road needs {W} dry working days. The crew works {w} days a week. In the rainy season, {p}% of the working days are lost to rain, on average.',

  figure: null,
  model: rainyMonths,
  live: null,

  items: [
    {
      ask: 'On average, how many calendar days will this work take?',
      pick: 'D', unit: 'days', sig: 3,
      distractors: [
        { name: 'rainAdded', value: (v, r) => (7 * v.W * (1 + v.p / 100)) / v.w },
        { name: 'noRain', value: (v, r) => (7 * v.W) / v.w },
        { name: 'noRestDays', value: (v, r) => r.s },
        { name: 'restTurned', value: (v, r) => (r.s * v.w) / 7 },
        { name: 'byRainShare', value: (v, r) => (7 * v.W) / v.w / (v.p / 100) },
        { name: 'sharesAdded', value: (v, r) => v.W / (v.w / 7 - v.p / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.012 * r.D,
    },
  ],

  solution: (v, r) => [
    `Only ${100 - v.p}% of the working days are dry: ${v.W}/${Number((1 - v.p / 100).toFixed(2))} = ${g(r.s)} working days.`,
    `A week of 7 days has ${v.w} working days: ${g(r.s)}(7/${v.w}) = ${say(r.D)} calendar days.`,
    `It is wrong to add ${v.p}% to the ${v.W} days, because the days that are added also have rain.`,
  ],

  refs: ['Construction management: weather in the schedule'],

  // Hand-solved: 93.3.
  reference_instance: { vars: { W: 60, w: 6, p: 25 }, answers: ['93.3'] },

  status: 'verified',
  bank_version: null,
};
