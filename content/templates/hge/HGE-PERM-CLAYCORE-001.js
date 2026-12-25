// HGE-PERM-CLAYCORE-001 — rock-fill dam with a clay core: seepage through 1 m, leak of the whole dam, core for a smaller leak.
// Situation. Original scenario and wording (ROADMAP §3).
import { clayCore } from '../../../js/models/clayCore.js';
import { figClayCore } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-CLAYCORE-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.flow-nets',
  archetype: 'Rock-fill dam with a clay core: seepage through 1 m, leak of the whole dam, core for a smaller leak',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 8, max: 25, step: 1, unit: 'm' },
    h: { min: 0.5, max: 3, step: 0.5, unit: 'm' },
    w: { min: 2, max: 8, step: 0.5, unit: 'm' },
    k: { min: 0.5, max: 6, step: 0.5, unit: '× 10⁻⁸ m/s' },
    L: { min: 100, max: 500, step: 20, unit: 'm' },
    q: { min: 2, max: 20, step: 1, unit: 'm³/day' },
  },
  constraints: [
    { rule: 'a leak worth a thicker core', test: (v) => { let r; try { r = clayCore(v); } catch { return false; } return v.q <= 0.85 * r.W && v.q >= 0.35 * r.W; } },
    { rule: 'a core that one would build', test: (v) => { let r; try { r = clayCore(v); } catch { return false; } return r.x <= 1.2 * v.H; } },
    { rule: 'a core that is not a sheet', test: (v) => v.w >= 0.18 * v.H },
  ],

  stem: 'A rock-fill dam has an upright clay core {w} m thick on tight rock. The water stands {H} m above the rock on one side of the core and {h} m on the other side. The rock fill lets the water pass freely. The clay has k = {k} × 10⁻⁸ m/s. By Dupuit, the seepage through each 1 m of the length of the dam is k(H² − h²)/(2w), where w is the thickness of the core.',

  figure: figClayCore,
  model: clayCore,
  live: null,

  items: [
    {
      ask: 'How much water seeps through the core in a day for each 1 m of the length of the dam?',
      pick: 'Q', unit: 'L', sig: 3,
      distractors: [
        { name: 'twoLeftOut', value: (v, r) => 2 * r.Q },
        { name: 'headDifference', value: (v, r) => (0.864 * v.k * (v.H - v.h) * v.H) / v.w },
        { name: 'squareOfDifference', value: (v, r) => (0.432 * v.k * (v.H - v.h) ** 2) / v.w },
        { name: 'widthLeftOut', value: (v, r) => 0.432 * v.k * (v.H * v.H - v.h * v.h) },
        { name: 'perHour', value: (v, r) => r.Q / 24 },
        { name: 'half', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'The dam is {L} m long. How much does it lose in a day? Take the same section everywhere.',
      pick: 'W', unit: 'm³', sig: 3,
      distractors: [
        { name: 'twoLeftOut', value: (v, r) => 2 * r.W },
        { name: 'half', value: (v, r) => r.W / 2 },
        { name: 'triangleValley', value: (v, r) => r.W / 3 },
        { name: 'tenTimes', value: (v, r) => r.W * 10 },
        { name: 'month', value: (v, r) => r.W * 30 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'How thick must the core be, so that the dam loses only {q} m³ in a day?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'turnedAround', value: (v, r) => (v.w * v.q) / r.W },
        { name: 'squareRoot', value: (v, r) => v.w * Math.sqrt(r.W / v.q) },
        { name: 'addedPart', value: (v, r) => (v.w * r.W) / v.q - v.w },
        { name: 'double', value: (v, r) => 2 * r.x },
        { name: 'squared', value: (v, r) => v.w * (r.W / v.q) ** 2 },
        { name: 'sameAgain', value: (v, r) => v.w + (v.w * r.W) / v.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `q = ${v.k} × 10⁻⁸(${v.H}² − ${v.h}²)/[2(${v.w})] = ${g((v.k * (v.H * v.H - v.h * v.h)) / (2 * v.w))} × 10⁻⁸ m³/s. A day has 86,400 s, and 1 m³ is 1000 L: ${say(r.Q)} L.`,
    `${g(r.Q)}(${v.L})/1000 = ${say(r.W)} m³ a day. In a real valley the ground rises toward the sides. The water against the core is less deep there, so the true loss is smaller.`,
    `The seepage goes with 1/w: x = ${v.w}(${g(r.W)}/${v.q}) = ${say(r.x)} m. The clay needs a filter of sand on its dry side. Without it, the water can carry fine grains away, and a small leak can grow into a pipe through the core.`,
  ],

  refs: ['Soil mechanics: seepage through a core (Dupuit)'],

  // Hand-solved: 0.432(2)(143)/4 = 30.888; x 0.25 = 7.722; 4(7.722)/5 = 6.1776.
  reference_instance: { vars: { H: 12, h: 1, w: 4, k: 2, L: 250, q: 5 }, answers: ['30.9', '7.72', '6.18'] },

  status: 'verified',
  bank_version: null,
};
