// MSTE-HWY-CRESTSIGHT-001 — crest curve: shortest length for a wanted sight distance.
// Single item. Original scenario and wording (ROADMAP §3).
import { crestForSight } from '../../../js/models/crestForSight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-CRESTSIGHT-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Crest curve: shortest length for a wanted sight distance',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g1: { min: 2, max: 6, step: 0.5, unit: '%' },
    g2: { min: 2, max: 6, step: 0.5, unit: '%' },
    S: { min: 90, max: 220, step: 5, unit: 'm' },
    h1: { min: 1, max: 1.2, step: 0.01, unit: 'm' },
    h2: { min: 0.15, max: 0.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the sight distance is shorter than the curve', test: (v) => { let r; try { r = crestForSight(v); } catch { return false; } return r.L >= 1.1 * v.S && r.L <= 700; } },
  ],

  stem: 'A road rises at {g1}% and then falls at {g2}%. A parabolic curve joins the two grades. A driver whose eye is {h1} m above the road must be able to see an object {h2} m high at a distance of {S} m. Take the sight distance as shorter than the curve.',

  figure: null,
  model: crestForSight,
  live: null,

  items: [
    {
      ask: 'Determine the shortest length of the curve.',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDifference', value: (v, r) => (Math.abs(v.g1 - v.g2) * v.S * v.S) / (200 * r.H) },
        { name: 'usedLongSight', value: (v, r) => 2 * v.S - (200 * r.H) / r.A },
        { name: 'used100', value: (v, r) => 2 * r.L },
        { name: 'used400', value: (v, r) => r.L / 2 },
        { name: 'addedHeights', value: (v, r) => (r.A * v.S * v.S) / (200 * (v.h1 + v.h2)) },
        { name: 'eyeOnly', value: (v, r) => (r.A * v.S * v.S) / (200 * v.h1) },
        { name: 'eyeTwice', value: (v, r) => (r.A * v.S * v.S) / (800 * v.h1) },
        { name: 'oneGrade', value: (v, r) => (v.g1 * v.S * v.S) / (200 * r.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `The grade changes by A = ${v.g1} + ${v.g2} = ${r.A}%.`,
    `The line of sight just touches the road. From the parabola, L = AS²/[200(√h₁ + √h₂)²], and (√${v.h1} + √${v.h2})² = ${g(r.H)} m.`,
    `L = ${r.A}(${v.S})²/[200(${g(r.H)})] = ${say(r.L)} m. This is more than ${v.S} m, so the formula for a sight distance shorter than the curve applies.`,
  ],

  refs: ['Highway engineering: crest vertical curve'],

  // Hand-solved: 9(22 500)/450 = 450.
  reference_instance: { vars: { g1: 5, g2: 4, S: 150, h1: 1, h2: 0.25 }, answers: ['450'] },

  status: 'verified',
  bank_version: null,
};
