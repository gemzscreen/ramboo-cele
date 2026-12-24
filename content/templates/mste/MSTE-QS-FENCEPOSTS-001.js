// MSTE-QS-FENCEPOSTS-001 — straight fence: concrete for the holes of all posts.
// Single item. Original scenario and wording (ROADMAP §3).
import { fenceHoles } from '../../../js/models/fenceHoles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-FENCEPOSTS-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Straight fence: concrete for the holes of all posts',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 24, max: 90, step: 6, unit: 'm' },
    s: { min: 2, max: 3, step: 1, unit: 'm' },
    d: { min: 250, max: 350, step: 50, unit: 'mm' },
    p: { min: 60, max: 114, step: 1, unit: 'mm' },
    h: { min: 0.6, max: 1, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a common pipe', test: (v) => [60, 76, 89, 114].includes(v.p) },
  ],

  stem: 'A straight fence is {L} m long, with a steel post at each end and posts every {s} m between them. Each post is a pipe with an outside diameter of {p} mm that is closed at the bottom. It stands in the middle of a round hole {d} mm wide and {h} m deep, and reaches the bottom of the hole. The rest of the hole is filled with concrete.',

  figure: null,
  model: fenceHoles,
  live: null,

  items: [
    {
      ask: 'How much concrete is needed for all the holes, without waste?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'postsAsSpaces', value: (v, r) => r.one * (r.n - 1) },
        { name: 'leftOutPost', value: (v, r) => (r.n * Math.PI * v.d * v.d * v.h) / 4e6 },
        { name: 'squareHole', value: (v, r) => (r.n * (v.d * v.d - v.p * v.p) * v.h) / 1e6 },
        { name: 'radiusAsDiameter', value: (v, r) => 4 * r.V },
        { name: 'diameterLess', value: (v, r) => ((r.n * Math.PI * (v.d - v.p) ** 2) / 4e6) * v.h },
        { name: 'oneRow', value: (v, r) => r.V / 2 },
        { name: 'postsByMeter', value: (v, r) => (v.L * r.V) / r.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.02 * r.V,
    },
  ],

  solution: (v, r) => [
    `${v.L}/${v.s} = ${v.L / v.s} spaces need ${r.n} posts, one more than the spaces.`,
    `One hole: (π/4)(${v.d / 1000}² − ${v.p / 1000}²)(${v.h}) = ${g(r.one)} m³.`,
    `${r.n}(${g(r.one)}) = ${say(r.V)} m³. The crew orders a little more, because dug holes are never exactly round.`,
  ],

  refs: ['Quantity surveying: volumes of concrete'],

  // Hand-solved: 0.691.
  reference_instance: { vars: { L: 30, s: 3, d: 300, p: 114, h: 1 }, answers: ['0.665'] },

  status: 'verified',
  bank_version: null,
};
