// PSAD-CODE-RAILING-001 — railing of a balcony: moment at a post, bending stress in the pipe, tension in the anchor bolts.
// Situation. Original scenario and wording (ROADMAP §3).
import { railPost } from '../../../js/models/railPost.js';
import { figRailing } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-RAILING-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.design-loads',
  archetype: 'Railing of a balcony: moment at a post, bending stress in the pipe, tension in the anchor bolts',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 0.75, max: 1.5, step: 0.25, unit: 'kN/m' },
    H: { min: 1.05, max: 1.2, step: 0.05, unit: 'm' },
    s: { min: 1, max: 2, step: 0.1, unit: 'm' },
    D: { min: 48, max: 76, step: 1, unit: 'mm' },
    t: { min: 3, max: 6, step: 1, unit: 'mm' },
    z: { min: 80, max: 140, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'a common pipe', test: (v) => [48, 60, 73, 76].includes(v.D) },
    { rule: 'the stress is 60 to 200 MPa', test: (v) => { let r; try { r = railPost(v); } catch { return false; } return r.f >= 60 && r.f <= 200; } },
    { rule: 'the spacing is not 1 m', test: (v) => v.s !== 1 && v.H !== 1 && v.q !== 1 },
  ],

  stem: 'The railing of a balcony must resist a horizontal load of {q} kN/m along its top rail, which lies {H} m above the base plates. The rail runs over many posts, spaced {s} m apart. Each post is a steel pipe with an outside diameter of {D} mm and a wall of {t} mm, welded to a base plate. When the load pushes outward, the plate presses on the floor at its outer edge, and two bolts on the inner side hold it down, {z} mm from this edge. Neglect the weight of the railing.',

  figure: figRailing,
  model: railPost,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the foot of a post that is not at an end of the railing.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'oneMeter', value: (v, r) => v.q * v.H },
        { name: 'halfSpacing', value: (v, r) => r.M / 2 },
        { name: 'spreadLoad', value: (v, r) => (v.q * v.s * v.H ** 2) / 2 },
        { name: 'squaredHeight', value: (v, r) => v.q * v.s * v.H ** 2 },
        { name: 'squaredSpacing', value: (v, r) => v.q * v.H * v.s ** 2 },
        { name: 'twoBays', value: (v, r) => 2 * r.M },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the largest bending stress in the post.',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'solidBar', value: (v, r) => (32e6 * r.M) / (Math.PI * v.D ** 3) },
        { name: 'oneWall', value: (v, r) => (32e6 * r.M * v.D) / (Math.PI * (v.D ** 4 - (v.D - v.t) ** 4)) },
        { name: 'usedDiameter', value: (v, r) => 2 * r.f },
        { name: 'polar', value: (v, r) => r.f / 2 },
        { name: 'oneMeter', value: (v, r) => r.f / v.s },
        { name: 'cubes', value: (v, r) => (32e6 * r.M) / (Math.PI * (v.D ** 3 - (v.D - 2 * v.t) ** 3)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the tension in each of the two bolts.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneBolt', value: (v, r) => 2 * r.T },
        { name: 'loadShare', value: (v, r) => (v.q * v.s) / 2 },
        { name: 'halfArm', value: (v, r) => 4 * r.T },
        { name: 'fourBolts', value: (v, r) => r.T / 2 },
        { name: 'perMeter', value: (v, r) => (500 * v.q * v.H) / v.z },
        { name: 'squaredHeight', value: (v, r) => r.T * v.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Each post between the ends takes the load of ${v.s} m of rail: ${v.q}(${v.s}) = ${g(v.q * v.s)} kN. M = ${g(v.q * v.s)}(${v.H}) = ${say(r.M)} kN·m.`,
    `S = π(D⁴ − d⁴)/(32D) = π(${v.D}⁴ − ${v.D - 2 * v.t}⁴)/[32(${v.D})] = ${g(r.S)} mm³. f = ${g(r.M)}(10⁶)/${g(r.S)} = ${say(r.f)} MPa.`,
    `Take moments about the pressed edge: 2T(${v.z / 1000}) = ${g(r.M)}, so T = ${say(r.T)} kN. The bolts are close to the edge, so each bolt carries ${(r.T / (v.q * v.s)).toFixed(1)} times the push on the post. Weak anchors are a common reason why railings fail.`,
  ],

  refs: ['NSCP 2015, Chapter 2: loads on handrails and guardrails; statics'],

  // Hand-solved: 0.75(1.1)(1.6) = 1.32 kN m; S(60, 4) = 9284.6 mm3; 1.32/(2 x 0.12) = 5.5.
  reference_instance: { vars: { q: 0.75, H: 1.1, s: 1.6, D: 60, t: 4, z: 120 }, answers: ['1.32', '143', '5.50'] },

  status: 'verified',
  bank_version: null,
};
