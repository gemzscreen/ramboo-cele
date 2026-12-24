// MSTE-TRANS-TWOROADS-001 — two roads to the same place: how the drivers divide themselves.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoRoutes } from '../../../js/models/twoRoutes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-TWOROADS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Two roads to the same place: how the drivers divide themselves',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 12, max: 40, step: 1, unit: 'hundred cars per hour' },
    a: { min: 8, max: 20, step: 1, unit: 'min' },
    b: { min: 0.2, max: 0.9, step: 0.05, unit: 'min' },
    c: { min: 10, max: 30, step: 1, unit: 'min' },
    d: { min: 0.1, max: 0.8, step: 0.05, unit: 'min' },
  },
  constraints: [
    { rule: 'road A is shorter but fills up faster', test: (v) => v.c >= v.a + 3 && v.b >= v.d + 0.1 },
    { rule: 'both roads are used, and not equally', test: (v) => { let r; try { r = twoRoutes(v); } catch { return false; } return r.x >= 0.15 * v.q && r.x <= 0.85 * v.q && Math.abs(r.x - v.q / 2) >= 0.05 * v.q; } },
  ],

  stem: 'Every hour {q}00 cars drive from a suburb to the city, and there are two roads. The trip takes {a} + {b}x minutes on road A and {c} + {d}y minutes on road B, where x and y are the cars on each road in hundreds per hour. All drivers know both roads and choose the faster one.',

  figure: null,
  model: twoRoutes,
  live: null,

  items: [
    {
      ask: 'How many cars per hour use road A when no driver can save time by changing roads?',
      pick: 'cars', unit: 'cars per hour', sig: 3,
      distractors: [
        { name: 'dividedEqually', value: (v, r) => 50 * v.q },
        { name: 'gaveOtherRoad', value: (v, r) => 100 * r.y },
        { name: 'usedFreeTimesOnly', value: (v, r) => (100 * v.q * v.c) / (v.a + v.c) },
        { name: 'usedExtraTimesOnly', value: (v, r) => (100 * v.q * v.d) / (v.b + v.d) },
        { name: 'leftOutFreeTimeOfA', value: (v, r) => (100 * (v.c + v.d * v.q)) / (v.b + v.d) },
        { name: 'putDifferenceOnWrongSide', value: (v, r) => (100 * (v.a - v.c + v.d * v.q)) / (v.b + v.d) },
        { name: 'usedLeastTotalTime', value: (v, r) => (100 * (v.c - v.a + 2 * v.d * v.q)) / (2 * (v.b + v.d)) },
      ],
      valid: (x, v, r) => x > 50 && x <= 100 * v.q && Math.abs(x - r.cars) >= 0.05 * r.cars,
    },
  ],

  solution: (v, r) => [
    `At this point both trips take the same time: ${v.a} + ${v.b}x = ${v.c} + ${v.d}(${v.q} − x).`,
    `x = (${v.c} − ${v.a} + ${v.d}(${v.q}))/(${v.b} + ${v.d}) = ${g(r.x)}, so ${say(r.cars)} cars per hour use road A.`,
    `The other ${g(100 * r.y)} use road B, and every trip takes ${g(r.t)} minutes.`,
    `This is the user equilibrium. It is not the split with the least total time.`,
  ],

  refs: ['Transportation planning: traffic assignment, user equilibrium'],

  // Hand-solved: (5 + 9)/0.8 = 17.5, so 1750.
  reference_instance: { vars: { q: 30, a: 10, b: 0.5, c: 15, d: 0.3 }, answers: ['1750'] },

  status: 'verified',
  bank_version: null,
};
