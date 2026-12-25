// MSTE-HWY-MERGELANE-001 — lane beside an expressway on an upgrade: length to speed up and to find a gap.
// Single item. Original scenario and wording (ROADMAP §3).
import { mergeLane } from '../../../js/models/mergeLane.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-MERGELANE-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Lane beside an expressway on an upgrade: length to speed up and to find a gap',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    v: { min: 40, max: 60, step: 5, unit: 'km/h' },
    w: { min: 80, max: 100, step: 5, unit: 'km/h' },
    a: { min: 1.2, max: 2, step: 0.1, unit: 'm/s²' },
    g: { min: 1, max: 5, step: 0.5, unit: '%' },
    t: { min: 2, max: 5, step: 0.5, unit: 's' },
  },
  constraints: [
  ],

  stem: 'Cars enter an expressway at {v} km/h and must reach {w} km/h on a lane beside it. On level road a common car speeds up by {a} m/s². The lane climbs at {g}%, and the engine pulls as hard as on level road. After it reaches {w} km/h, a car drives {t} s more on the lane at this speed to find a gap.',

  figure: null,
  model: mergeLane,
  live: null,

  items: [
    {
      ask: 'How long must the lane be?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'levelRoad', value: (v, r) => (v.t * v.w) / 3.6 + (r.x * r.e) / v.a },
        { name: 'downgrade', value: (v, r) => (v.t * v.w) / 3.6 + (r.x * r.e) / (2 * v.a - r.e) },
        { name: 'gapLeftOut', value: (v, r) => r.x },
        { name: 'gradeTwice', value: (v, r) => (v.t * v.w) / 3.6 + (r.x * r.e) / (2 * r.e - v.a) },
        { name: 'gapTwice', value: (v, r) => r.x + (2 * v.t * v.w) / 3.6 },
        { name: 'gapAtFirstSpeed', value: (v, r) => r.x + (v.t * v.v) / 3.6 },
        { name: 'differenceSquared', value: (v, r) => (v.t * v.w) / 3.6 + (r.x * (v.w - v.v)) / (v.w + v.v) },
        { name: 'gapOnly', value: (v, r) => (v.t * v.w) / 3.6 },
        { name: 'twoLeftOut', value: (v, r) => 2 * r.x + (v.t * v.w) / 3.6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Speeds: ${v.v} km/h = ${g(v.v / 3.6)} m/s and ${v.w} km/h = ${g(v.w / 3.6)} m/s.`,
    `The climb takes 9.81(${v.g / 100}) = ${g(0.0981 * v.g)} m/s² away, so the car speeds up by ${v.a} − ${g(0.0981 * v.g)} = ${g(r.e)} m/s².`,
    `Speeding up takes (${g(v.w / 3.6)}² − ${g(v.v / 3.6)}²)/[2(${g(r.e)})] = ${g(r.x)} m. The ${v.t} s at ${g(v.w / 3.6)} m/s take ${g((v.t * v.w) / 3.6)} m. L = ${g(r.x)} + ${g((v.t * v.w) / 3.6)} = ${say(r.L)} m.`,
  ],

  refs: ['Highway engineering: speed-change lanes'],

  // Hand-solved: (625 - 192.901)/2.4114 + 75 = 254.190.
  reference_instance: { vars: { v: 50, w: 90, a: 1.5, g: 3, t: 3 }, answers: ['254'] },

  status: 'verified',
  bank_version: null,
};
