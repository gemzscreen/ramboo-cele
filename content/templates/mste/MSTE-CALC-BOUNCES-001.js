// MSTE-CALC-BOUNCES-001 — ball that bounces lower each time: whole way by an endless series.
// Single item. Original scenario and wording (ROADMAP §3).
import { bouncingBall } from '../../../js/models/bouncingBall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-BOUNCES-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Ball that bounces lower each time: whole way by an endless series',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 1, max: 5, step: 0.1, unit: 'm' },
    k: { min: 40, max: 85, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A rubber ball falls from a height of {H} m onto a concrete floor. After each hit it rises to {k}% of the height that it fell from.',

  figure: null,
  model: bouncingBall,
  live: null,

  items: [
    {
      ask: 'What is the total distance that the ball travels up and down until it comes to rest?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'fallsOnly', value: (v, r) => v.H / (1 - v.k / 100) },
        { name: 'firstFallTwice', value: (v, r) => (2 * v.H) / (1 - v.k / 100) },
        { name: 'risesOnly', value: (v, r) => (v.H * v.k) / (100 - v.k) },
        { name: 'speedForHeight', value: (v, r) => (v.H * (1 + Math.sqrt(v.k / 100))) / (1 - Math.sqrt(v.k / 100)) },
        { name: 'shareSquared', value: (v, r) => (v.H * (1 + (v.k / 100) ** 2)) / (1 - (v.k / 100) ** 2) },
        { name: 'oneBounce', value: (v, r) => v.H * (1 + (2 * v.k) / 100) },
        { name: 'twoBounces', value: (v, r) => v.H * (1 + (2 * v.k) / 100 + 2 * (v.k / 100) ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The ball falls ${v.H} m once. Each later height is passed twice, up and down: s = ${v.H} + 2(${v.H})(${v.k / 100} + ${v.k / 100}² + ${v.k / 100}³ + …).`,
    `The sum of the endless series is ${v.k / 100}/(1 − ${v.k / 100}) = ${g(v.k / (100 - v.k))}.`,
    `s = ${v.H} + 2(${v.H})(${g(v.k / (100 - v.k))}) = ${say(r.s)} m. The number of bounces has no end in this model, but the distance has a limit.`,
  ],

  refs: ['Calculus: geometric series'],

  // Hand-solved: 2(1.6)/0.4 = 8.
  reference_instance: { vars: { H: 2, k: 60 }, answers: ['8.00'] },

  status: 'verified',
  bank_version: null,
};
