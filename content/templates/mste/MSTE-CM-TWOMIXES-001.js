// MSTE-CM-TWOMIXES-001 — two products from the same cement and mixer: largest profit in a day.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoMixes } from '../../../js/models/twoMixes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-TWOMIXES-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Two products from the same cement and mixer: largest profit in a day',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    c1: { min: 360, max: 440, step: 20, unit: 'kg' },
    c2: { min: 180, max: 240, step: 20, unit: 'kg' },
    t1: { min: 8, max: 13, step: 1, unit: 'min' },
    t2: { min: 16, max: 22, step: 1, unit: 'min' },
    C: { min: 8, max: 16, step: 0.5, unit: 't' },
    H: { min: 8, max: 12, step: 1, unit: 'h' },
    p1: { min: 500, max: 900, step: 50, unit: 'pesos' },
    p2: { min: 400, max: 800, step: 50, unit: 'pesos' },
  },
  constraints: [
    { rule: 'both products are made', test: (v) => { let r; try { r = twoMixes(v); } catch { return false; } return r.x >= 6 && r.y >= 6 && r.E >= 1.06 * r.A && r.E >= 1.06 * r.B; } },
  ],

  stem: 'A plant makes two dry mixes, P and Q, and can sell all it makes. One tonne of P takes {c1} kg of cement and {t1} minutes in the mixer, and brings a profit of {p1} pesos. One tonne of Q takes {c2} kg of cement and {t2} minutes in the mixer, and brings a profit of {p2} pesos. In a day the plant has {C} tonnes of cement and {H} hours of mixer time. Any part of a tonne can be made.',

  figure: null,
  model: twoMixes,
  live: null,

  items: [
    {
      ask: 'Determine the largest profit in a day.',
      pick: 'Z', unit: 'pesos', sig: 4,
      distractors: [
        { name: 'onlyP', value: (v, r) => r.A },
        { name: 'onlyQ', value: (v, r) => r.B },
        { name: 'meanOfBoth', value: (v, r) => (r.A + r.B) / 2 },
        { name: 'swappedAmounts', value: (v, r) => r.y * v.p1 + r.x * v.p2 },
        { name: 'forgotMixerLimit', value: (v, r) => Math.max((r.K / v.c1) * v.p1, (r.K / v.c2) * v.p2) },
        { name: 'forgotOneLimit', value: (v, r) => Math.max(r.K / v.c1, r.M / v.t1) * v.p1 },
        { name: 'usedMeanProfit', value: (v, r) => ((r.K / v.c1 + r.M / v.t2) * (v.p1 + v.p2)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Z) >= 0.03 * r.Z,
    },
  ],

  solution: (v, r) => [
    `With x tonnes of P and y tonnes of Q: ${v.c1}x + ${v.c2}y ≤ ${r.K} (cement) and ${v.t1}x + ${v.t2}y ≤ ${r.M} (minutes).`,
    `The largest profit is at a corner of the allowed area. Both limits meet at x = ${g(r.x)} t and y = ${g(r.y)} t: ${v.p1}(${g(r.x)}) + ${v.p2}(${g(r.y)}) = ${say(r.Z)} pesos.`,
    `The other corners bring less: only P gives ${g(r.A)} pesos and only Q gives ${g(r.B)} pesos.`,
  ],

  refs: ['Construction management: linear programming'],

  // Hand-solved: 22 000.
  reference_instance: { vars: { c1: 400, c2: 200, t1: 12, t2: 18, C: 12, H: 10, p1: 600, p2: 500 }, answers: ['22000'] },

  status: 'verified',
  bank_version: null,
};
