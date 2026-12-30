// PSAD-SOM-WEBJUNCTION-001 — i-beam at the top of its web: bending stress, shear stress, largest principal stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { webJunction } from '../../../js/models/webJunction.js';
import { figWebJunction } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-WEBJUNCTION-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'I-beam at the top of its web: bending stress, shear stress, largest principal stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 150, max: 300, step: 10, unit: 'mm' },
    t: { min: 14, max: 26, step: 1, unit: 'mm' },
    h: { min: 350, max: 600, step: 10, unit: 'mm' },
    w: { min: 8, max: 14, step: 1, unit: 'mm' },
    M: { min: 120, max: 700, step: 10, unit: 'kN·m' },
    V: { min: 150, max: 700, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'stresses of a beam in service', test: (v) => { let r; try { r = webJunction(v); } catch { return false; } return r.o >= 90 && r.o <= 200 && r.q >= 0.35 * r.s && r.q <= 0.9 * r.s && r.p <= 180 && (1000 * v.V) / (v.w * (v.h - 2 * v.t)) <= 100; } },
    { rule: 'proportions of a real beam', test: (v) => v.b >= 0.35 * v.h && v.b <= 0.6 * v.h },
  ],

  stem: 'A welded steel beam has a symmetrical I-section {h} mm deep. Its flanges are {b} mm wide and {t} mm thick, and its web is {w} mm thick. Beside an inner support, one section carries a bending moment of {M} kN·m and a shear of {V} kN. The moment puts the top flange in tension. Point J is in the web, just below the top flange. Neglect the welds.',

  figure: figWebJunction,
  model: webJunction,
  live: null,

  items: [
    {
      ask: 'Determine the bending stress at J.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'edge', value: (v, r) => r.o },
        { name: 'middleOfFlange', value: (v, r) => (r.o * (v.h - v.t)) / v.h },
        { name: 'flangesOnly', value: (v, r) => (1e6 * v.M) / (v.b * v.t * (v.h - v.t)) },
        { name: 'half', value: (v, r) => r.s / 2 },
        { name: 'distanceFromEdge', value: (v, r) => (1e6 * v.M * (v.h - v.t)) / (4 * r.I) },
        { name: 'fullBlockEdge', value: (v, r) => (6e6 * v.M) / (v.b * v.h * v.h) },
        { name: 'fullBlock', value: (v, r) => (12e6 * v.M * r.y) / (v.b * v.h ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.02 * r.s,
    },
    {
      ask: 'Determine the shear stress at J.',
      pick: 'q', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'neutralAxis', value: (v, r) => (1000 * v.V * (r.Q + (v.w * r.y * r.y) / 2)) / (r.I * v.w) },
        { name: 'meanOnWeb', value: (v, r) => (1000 * v.V) / (v.w * (v.h - 2 * v.t)) },
        { name: 'meanOnDepth', value: (v, r) => (1000 * v.V) / (v.w * v.h) },
        { name: 'flangeWidth', value: (v, r) => (1000 * v.V * r.Q) / (r.I * v.b) },
        { name: 'edgeArm', value: (v, r) => (1000 * v.V * v.b * v.t * v.h) / (2 * r.I * v.w) },
        { name: 'webArm', value: (v, r) => (1000 * v.V * v.b * v.t * r.y) / (r.I * v.w) },
        { name: 'half', value: (v, r) => r.q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.025 * r.q,
    },
    {
      ask: 'Determine the largest principal tension at J.',
      pick: 'p', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'sum', value: (v, r) => r.s + r.q },
        { name: 'bendingOnly', value: (v, r) => r.s },
        { name: 'radius', value: (v, r) => r.R },
        { name: 'noHalf', value: (v, r) => Math.hypot(r.s, r.q) },
        { name: 'noHalfInRadius', value: (v, r) => r.s / 2 + Math.hypot(r.s, r.q) },
        { name: 'edge', value: (v, r) => r.o },
        { name: 'halfAndShear', value: (v, r) => r.s / 2 + r.q },
        { name: 'mises', value: (v, r) => Math.hypot(r.s, Math.sqrt(3) * r.q) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.025 * r.p,
    },
  ],

  solution: (v, r) => [
    `I = [${v.b}(${v.h})³ − ${v.b - v.w}(${v.h - 2 * v.t})³]/12 = ${g(r.I / 1e6)} × 10⁶ mm⁴. J is ${r.y} mm from the neutral axis: σ = ${v.M}(10⁶)(${r.y})/I = ${say(r.s)} MPa, tension.`,
    `The flange above J has Q = ${v.b}(${v.t})(${v.h} − ${v.t})/2 = ${g(r.Q / 1000)} × 10³ mm³. τ = VQ/(It) = ${v.V}(10³)(${g(r.Q / 1000)} × 10³)/[${g(r.I / 1e6)}(10⁶)(${v.w})] = ${say(r.q)} MPa.`,
    `σ<sub>1</sub> = σ/2 + √[(σ/2)² + τ²] = ${g(r.s / 2)} + √(${g(r.s / 2)}² + ${g(r.q)}²) = ${say(r.p)} MPa. The bending stress at the edge of the flange is ${g(r.o)} MPa. ${r.p > r.o ? 'So here the worst tension is inside the beam, at the top of the web, and not at its edge.' : 'So the edge of the flange is still the worst place in this beam.'}`,
  ],

  refs: ['Strength of materials: beam stresses, principal stresses'],

  // Hand-solved: 200 x 20, 440, 10 mm, 250 kN m, 300 kN: 123.03; 62.008; 148.86.
  reference_instance: { vars: { b: 200, t: 20, h: 440, w: 10, M: 250, V: 300 }, answers: ['123', '62.0', '149'] },

  status: 'verified',
  bank_version: null,
};
