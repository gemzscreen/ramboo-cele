// MSTE-CM-COOLNIGHTS-001 — concrete in a cool or hot place: days until the slab forms may be taken off, by maturity.
// Single item. Original scenario and wording (ROADMAP §3).
import { maturityDays } from '../../../js/models/maturityDays.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-COOLNIGHTS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Concrete in a cool or hot place: days until the slab forms may be taken off, by maturity',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 5, max: 14, step: 1, unit: 'days' },
    T: { min: 10, max: 34, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'clearly cooler or hotter than 20 °C', test: (v) => Math.abs(v.T - 20) >= 4 },
  ],

  stem: 'Tests show that a concrete is strong enough to take off the slab forms, while the props stay, after {t} days at 20 °C. On the site the mean temperature of the concrete is {T} °C. Concrete has the same strength when the product of time and temperature above −10 °C is the same.',

  figure: null,
  model: maturityDays,
  live: null,

  items: [
    {
      ask: 'After how many days may the slab forms be taken off?',
      pick: 'D', unit: 'days', sig: 3,
      distractors: [
        { name: 'fromZero', value: (v, r) => (20 * v.t) / v.T },
        { name: 'turned', value: (v, r) => (v.t * (v.T + 10)) / 30 },
        { name: 'absoluteScale', value: (v, r) => (v.t * 293) / (v.T + 273) },
        { name: 'sameTime', value: (v, r) => v.t },
        { name: 'halfWay', value: (v, r) => (v.t + r.D) / 2 },
        { name: 'tenTaken', value: (v, r) => v.T > 12 ? (10 * v.t) / (v.T - 10) : 0 },
        { name: 'ruleOfTen', value: (v, r) => v.t * 2 ** ((20 - v.T) / 10) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.025 * r.D,
    },
  ],

  solution: (v, r) => [
    `At 20 °C: ${v.t}[20 − (−10)] = ${g(r.M)} degree-days.`,
    `On the site each day counts ${v.T} + 10 = ${v.T + 10} degrees.`,
    `Days: ${g(r.M)}/${v.T + 10} = ${say(r.D)}. ${v.T < 20 ? 'In the mountains the forms must stay longer than the table for the lowlands says.' : 'In warm weather the strength comes sooner, as long as the concrete is kept wet.'}`,
  ],

  refs: ['Construction methods: maturity of concrete, stripping of forms'],

  // Hand-solved: 7 days, 14 degrees: 210/24 = 8.75.
  reference_instance: { vars: { t: 7, T: 14 }, answers: ['8.75'] },

  status: 'verified',
  bank_version: null,
};
