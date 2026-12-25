// MSTE-TRANS-TURNBAY-001 — left-turn lane at a signal: length for the vehicles that wait.
// Single item. Original scenario and wording (ROADMAP §3).
import { turnBay } from '../../../js/models/turnBay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-TURNBAY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Left-turn lane at a signal: length for the vehicles that wait',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 60, max: 320, step: 10, unit: 'vehicles/h' },
    C: { min: 60, max: 150, step: 5, unit: 's' },
    p: { min: 5, max: 30, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a lane that is built', test: (v) => { let r; try { r = turnBay(v); } catch { return false; } return r.L >= 25 && r.L <= 200; } },
  ],

  stem: 'At a signal, {q} vehicles an hour turn left, and {p}% of them are trucks. The cycle is {C} s long. The left-turn lane must hold twice the mean number of left-turning vehicles that arrive in one cycle. In the queue a car takes 7 m and a truck takes 14 m. Use the calculated number of vehicles, and do not round it to a whole number.',

  figure: null,
  model: turnBay,
  live: null,

  items: [
    {
      ask: 'How long must the lane be?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'meanOnly', value: (v, r) => r.L / 2 },
        { name: 'trucksAsCars', value: (v, r) => (14 * v.q * v.C) / 3600 },
        { name: 'allTrucks', value: (v, r) => (28 * v.q * v.C) / 3600 },
        { name: 'truckShareTwice', value: (v, r) => (14 * v.q * v.C * (1 + (2 * v.p) / 100)) / 3600 },
        { name: 'trucksLeftOut', value: (v, r) => (14 * v.q * v.C * (1 - v.p / 100)) / 3600 },
        { name: 'threeTimes', value: (v, r) => 1.5 * r.L },
        { name: 'trucksOnly', value: (v, r) => (28 * v.q * v.C * v.p) / 360000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `In one cycle ${v.q}(${v.C})/3600 = ${g((v.q * v.C) / 3600)} left-turning vehicles arrive on average. The lane must hold ${g((v.q * v.C) / 1800)}.`,
    `Mean length in the queue: ${g(1 - v.p / 100)}(7) + ${g(v.p / 100)}(14) = ${g(7 * (1 + v.p / 100))} m.`,
    `L = ${g((v.q * v.C) / 1800)}(${g(7 * (1 + v.p / 100))}) = ${say(r.L)} m. A lane that is too short lets the queue block the lane for traffic straight ahead.`,
  ],

  refs: ['Traffic engineering: storage length of turning lanes'],

  // Hand-solved: 2(5)(7.7) = 77.
  reference_instance: { vars: { q: 180, C: 100, p: 10 }, answers: ['77.0'] },

  status: 'verified',
  bank_version: null,
};
