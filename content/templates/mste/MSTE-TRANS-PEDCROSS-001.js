// MSTE-TRANS-PEDCROSS-001 — signal: green time for a group of people who cross a road.
// Single item. Original scenario and wording (ROADMAP §3).
import { walkAcross } from '../../../js/models/walkAcross.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-PEDCROSS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Signal: green time for a group of people who cross a road',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 10, max: 24, step: 0.5, unit: 'm' },
    v: { min: 1, max: 1.3, step: 0.05, unit: 'm/s' },
    N: { min: 8, max: 30, step: 1, unit: 'people' },
    a: { min: 3, max: 4, step: 0.1, unit: 's' },
    k: { min: 0.2, max: 0.4, step: 0.01, unit: 's' },
  },
  constraints: [
  ],

  stem: 'People cross a road that is {W} m wide at a signal. The green time for them is the sum of three parts: {a} s to start, {k} s for each person of the waiting group to step onto the crosswalk, and the time to walk across at {v} m/s. At the busiest time {N} people wait on one side.',

  figure: null,
  model: walkAcross,
  live: null,

  items: [
    {
      ask: 'What green time does this group need?',
      pick: 'G', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutStart', value: (v, r) => r.G - v.a },
        { name: 'leftOutGroup', value: (v, r) => r.G - r.q },
        { name: 'walkingOnly', value: (v, r) => r.w },
        { name: 'halfWidth', value: (v, r) => r.G - r.w / 2 },
        { name: 'multipliedSpeed', value: (v, r) => v.a + v.W * v.v + r.q },
        { name: 'startForEach', value: (v, r) => v.a * v.k * v.N + r.w },
        { name: 'bothWays', value: (v, r) => r.G + r.w },
        { name: 'groupTwice', value: (v, r) => r.G + r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.03 * r.G,
    },
  ],

  solution: (v, r) => [
    `Walking: ${v.W}/${v.v} = ${g(r.w)} s.`,
    `The group steps off: ${v.k}(${v.N}) = ${g(r.q)} s.`,
    `Green time: ${v.a} + ${g(r.q)} + ${g(r.w)} = ${say(r.G)} s.`,
  ],

  refs: ['Traffic engineering: pedestrian signal timing'],

  // Hand-solved: 3.2 + 10 + 2.7 = 15.9.
  reference_instance: { vars: { W: 12, v: 1.2, N: 10, a: 3.2, k: 0.27 }, answers: ['15.9'] },

  status: 'verified',
  bank_version: null,
};
