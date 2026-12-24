// MSTE-CALC-CLOSESTSHIPS-001 — two boats on crossing courses: least distance between them.
// Single item. Original scenario and wording (ROADMAP §3).
import { closestShips } from '../../../js/models/closestShips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CLOSESTSHIPS-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Two boats on crossing courses: least distance between them',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 6, max: 40, step: 1, unit: 'km' },
    u: { min: 8, max: 30, step: 1, unit: 'km/h' },
    w: { min: 8, max: 30, step: 1, unit: 'km/h' },
  },
  constraints: [
    { rule: 'different speeds', test: (v) => Math.abs(v.u - v.w) >= 2 && v.u >= 0.45 * v.w && v.u <= 2.2 * v.w },
  ],

  stem: 'A ferry leaves a pier and sails due north at {u} km/h. At the same moment a barge is {d} km east of the pier and moves due west, straight toward the pier, at {w} km/h. Both keep their course and speed.',

  figure: null,
  model: closestShips,
  live: null,

  items: [
    {
      ask: 'What is the shortest distance between the two boats during the trip?',
      pick: 'D', unit: 'km', sig: 3,
      distractors: [
        { name: 'swappedSpeeds', value: (v, r) => (v.d * v.w) / Math.sqrt(v.u * v.u + v.w * v.w) },
        { name: 'whenBargeArrives', value: (v, r) => (v.d * v.u) / v.w },
        { name: 'sumOfSpeeds', value: (v, r) => (v.d * v.u) / (v.u + v.w) },
        { name: 'ferryPathOnly', value: (v, r) => v.u * r.t },
        { name: 'bargeToPier', value: (v, r) => v.d - v.w * r.t },
        { name: 'start', value: (v, r) => v.d },
        { name: 'squares', value: (v, r) => (v.d * v.w * v.w) / (v.u * v.u + v.w * v.w) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `After t hours the ferry is ${v.u}t km north of the pier and the barge is ${v.d} − ${v.w}t km east of it. The distance follows from s² = (${v.d} − ${v.w}t)² + (${v.u}t)².`,
    `The square is least when its derivative is zero: −2(${v.w})(${v.d} − ${v.w}t) + 2(${v.u})²t = 0. t = ${v.d}(${v.w})/(${v.u}² + ${v.w}²) = ${g(r.t)} h.`,
    `s = √[(${g(v.d - v.w * r.t)})² + (${g(v.u * r.t)})²] = ${say(r.D)} km.`,
  ],

  refs: ['Calculus: minimum of a distance'],

  // Hand-solved: 15 km, 12 and 20: 15(12)/sqrt 544 = 7.7174.
  reference_instance: { vars: { d: 15, u: 12, w: 20 }, answers: ['7.72'] },

  status: 'verified',
  bank_version: null,
};
