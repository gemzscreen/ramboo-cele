// MSTE-DE-FLOORSHAKE-001 — forced vibration with damping: steady amplitude of a floor under a machine.
// Single item. Original scenario and wording (ROADMAP §3).
import { dampedForced } from '../../../js/models/dampedForced.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-FLOORSHAKE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Forced vibration with damping: steady amplitude of a floor under a machine',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 20, max: 80, step: 2, unit: 'rad/s' },
    p: { min: 20, max: 80, step: 2, unit: 'rad/s' },
    z: { min: 0.02, max: 0.15, step: 0.01, unit: '' },
    d: { min: 10, max: 100, step: 5, unit: 'µm' },
  },
  constraints: [
    { rule: 'near the natural frequency, not at it', test: (v) => Math.abs(v.p / v.w - 1) >= 0.05 && Math.abs(v.p / v.w - 1) <= 0.3 },
  ],

  stem: 'A floor moves under a machine as y″ + 2ζωy′ + ω²y = ω²d sin pt, with y in µm and t in seconds. The natural circular frequency is ω = {w} rad/s, the damping ratio is ζ = {z}, and the machine runs at p = {p} rad/s. The value d = {d} µm is the movement under the same force applied slowly.',

  figure: null,
  model: dampedForced,
  live: null,

  items: [
    {
      ask: 'What is the amplitude of the steady vibration?',
      pick: 'y', unit: 'µm', sig: 3,
      distractors: [
        { name: 'noDamping', value: (v, r) => v.d / Math.abs(1 - r.q * r.q) },
        { name: 'atResonance', value: (v, r) => v.d / (2 * v.z) },
        { name: 'dampingOnly', value: (v, r) => v.d / (2 * v.z * r.q) },
        { name: 'rootLeftOut', value: (v, r) => v.d / ((1 - r.q * r.q) ** 2 + (2 * v.z * r.q) ** 2) },
        { name: 'sumForRoot', value: (v, r) => v.d / (Math.abs(1 - r.q * r.q) + 2 * v.z * r.q) },
        { name: 'twoLeftOut', value: (v, r) => v.d / Math.hypot(1 - r.q * r.q, v.z * r.q) },
        { name: 'ratioNotSquared', value: (v, r) => v.d / Math.hypot(1 - r.q, 2 * v.z * r.q) },
        { name: 'slowForce', value: (v, r) => v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `After the start has died away, y = Y sin(pt − φ). Put this in the equation. With q = p/ω, the result is Y = d/√[(1 − q²)² + (2ζq)²].`,
    `q = ${v.p}/${v.w} = ${g(r.q)}. 1 − q² = ${g(1 - r.q * r.q)} and 2ζq = ${g(2 * v.z * r.q)}.`,
    `Y = ${v.d}/√(${g((1 - r.q * r.q) ** 2)} + ${g((2 * v.z * r.q) ** 2)}) = ${say(r.y)} µm. This is ${g(r.y / v.d)} times the movement under a slow force.`,
  ],

  refs: ['Differential equations: forced vibration with damping'],

  // Hand-solved: q = 0.8: 50/root(0.1296 + 0.0256) = 126.918.
  reference_instance: { vars: { w: 50, p: 40, z: 0.1, d: 50 }, answers: ['127'] },

  status: 'verified',
  bank_version: null,
};
