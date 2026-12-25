// HGE-REL-BUCKET-001 — bucket of water swung in an upright circle: least speed, pressure on its bottom at the lowest and at the highest point.
// Situation. Original scenario and wording (ROADMAP §3).
import { swungBucket } from '../../../js/models/swungBucket.js';
import { figBucket } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-BUCKET-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.rotation-vessels',
  archetype: 'Bucket of water swung in an upright circle: least speed, pressure on its bottom at the lowest and at the highest point',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 0.6, max: 1.2, step: 0.05, unit: 'm' },
    h: { min: 0.1, max: 0.35, step: 0.05, unit: 'm' },
    n: { min: 32, max: 62, step: 1, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the water stays in the bucket', test: (v) => { let r; try { r = swungBucket(v); } catch { return false; } return v.n >= 1.12 * r.m; } },
    { rule: 'a speed that an arm can give', test: (v) => { let r; try { r = swungBucket(v); } catch { return false; } return v.n <= 1.6 * r.m; } },
  ],

  stem: 'A narrow bucket of water is swung in an upright circle at a steady speed, with its open top toward the center. The surface of the water is {a} m from the center, and the water is {h} m deep. The water is at rest inside the bucket.',

  figure: figBucket,
  model: swungBucket,
  live: null,

  items: [
    {
      ask: 'What is the least speed at which no water falls out at the highest point?',
      pick: 'm', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'toTheBottom', value: (v, r) => (30 / Math.PI) * Math.sqrt(9.81 / (v.a + v.h)) },
        { name: 'toTheMiddle', value: (v, r) => (30 / Math.PI) * Math.sqrt(9.81 / (v.a + v.h / 2)) },
        { name: 'twiceGravity', value: (v, r) => r.m * Math.SQRT2 },
        { name: 'halfGravity', value: (v, r) => r.m / Math.SQRT2 },
        { name: 'radianAsTurn', value: (v, r) => r.m * Math.PI / 2 },
        { name: 'depthAsRadius', value: (v, r) => (30 / Math.PI) * Math.sqrt(9.81 / v.h) },
        { name: 'half', value: (v, r) => r.m / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.03 * r.m,
    },
    {
      ask: 'At {n} rpm, what is the gauge pressure on the bottom of the bucket at the lowest point of the circle?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'stillWater', value: (v, r) => 9.81 * v.h },
        { name: 'noWeight', value: (v, r) => r.s },
        { name: 'atTheTop', value: (v, r) => r.q },
        { name: 'halfLeftOut', value: (v, r) => 2 * r.s + 9.81 * v.h },
        { name: 'fromTheCenter', value: (v, r) => (r.w * r.w * (v.a + v.h) ** 2) / 2000 + 9.81 * v.h },
        { name: 'accelerationAtSurface', value: (v, r) => (r.w * r.w * v.a * v.h) / 1000 + 9.81 * v.h },
        { name: 'accelerationAtBottom', value: (v, r) => (r.w * r.w * (v.a + v.h) * v.h) / 1000 + 9.81 * v.h },
        { name: 'doubleWeight', value: (v, r) => r.s + 19.62 * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'What is this pressure at the highest point?',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'atTheLowest', value: (v, r) => r.p },
        { name: 'noWeight', value: (v, r) => r.s },
        { name: 'stillWater', value: (v, r) => 9.81 * v.h },
        { name: 'weightTwice', value: (v, r) => r.s - 19.62 * v.h },
        { name: 'halfLeftOut', value: (v, r) => 2 * r.s - 9.81 * v.h },
        { name: 'accelerationAtSurface', value: (v, r) => (r.w * r.w * v.a * v.h) / 1000 - 9.81 * v.h },
        { name: 'halved', value: (v, r) => r.q / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `At the top, the water needs a downward acceleration of ω²R. If this is less than g, the water falls out. The surface has the smallest R, so it decides: ω²(${v.a}) = 9.81, ω = ${g(Math.sqrt(9.81 / v.a))} rad/s = ${say(r.m)} rpm.`,
    `ω = ${g(r.w)} rad/s. From the surface to the bottom the turning adds ρω²(R<sub>2</sub>² − R<sub>1</sub>²)/2 = 1.0(${g(r.w)})²(${g(v.a + v.h)}² − ${v.a}²)/2 = ${g(r.s)} kPa. At the lowest point the weight acts outward too and adds 9.81(${v.h}) = ${g(9.81 * v.h)} kPa. Sum: ${say(r.p)} kPa.`,
    `At the highest point the weight acts toward the center, away from the bottom: ${g(r.s)} − ${g(9.81 * v.h)} = ${say(r.q)} kPa. The speed of ${v.n} rpm is more than the ${say(r.m)} rpm of part (a), so no water falls out.`,
  ],

  refs: ['Fluid mechanics: liquids in rotation'],

  // Hand-solved: root of 12.2625 = 3.501785 rad/s = 33.4396 rpm; 27.41557(0.36)/2 = 4.934802; plus and minus 1.962.
  reference_instance: { vars: { a: 0.8, h: 0.2, n: 50 }, answers: ['33.4', '6.90', '2.97'] },

  status: 'verified',
  bank_version: null,
};
