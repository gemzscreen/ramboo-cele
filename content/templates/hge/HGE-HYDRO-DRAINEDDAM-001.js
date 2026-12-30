// HGE-HYDRO-DRAINEDDAM-001 — dam with a line of drains: uplift without the drains, uplift with them, safety against sliding.
// Situation. Original scenario and wording (ROADMAP §3).
import { drainedDam } from '../../../js/models/drainedDam.js';
import { figDrainedDam } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-DRAINEDDAM-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Dam with a line of drains: uplift without the drains, uplift with them, safety against sliding',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 14, max: 30, step: 2, unit: 'm' },
    B: { min: 11, max: 25, step: 1, unit: 'm' },
    d: { min: 2, max: 6, step: 0.5, unit: 'm' },
    k: { min: 25, max: 45, step: 5, unit: '%' },
    W: { min: 1500, max: 7500, step: 100, unit: 'kN' },
    f: { min: 0.6, max: 0.8, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a usual base', test: (v) => v.B >= 0.65 * v.H && v.B <= 0.95 * v.H },
    { rule: 'a usual weight', test: (v) => v.W >= 8.5 * v.H * v.B && v.W <= 12 * v.H * v.B },
    { rule: 'the drains are near the heel', test: (v) => v.d >= 0.12 * v.B && v.d <= 0.28 * v.B },
    { rule: 'safe with the drains', test: (v) => { let r; try { r = drainedDam(v); } catch { return false; } return r.S >= 1.05; } },
  ],

  stem: 'A concrete dam has a horizontal base {B} m wide. The water behind it is {H} m deep, and the other side is dry. One meter of the dam weighs {W} kN. The coefficient of friction at the base is {f}. A line of drains lies {d} m from the heel, which is the edge of the base on the water side. At the drains the uplift pressure is only {k}% of the pressure at the heel. Between these points, and from the drains to the dry edge, the uplift changes along straight lines. The unit weight of water is 9.81 kN/m³. Take one meter of the dam.',

  figure: figDrainedDam,
  model: drainedDam,
  live: null,

  items: [
    {
      ask: 'Determine the uplift force if there were no drains.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noTriangle', value: (v, r) => 2 * r.U },
        { name: 'withDrains', value: (v, r) => r.D },
        { name: 'push', value: (v, r) => r.E },
        { name: 'twoThirds', value: (v, r) => (4 * r.U) / 3 },
        { name: 'toDrains', value: (v, r) => (r.p * v.d) / 2 },
        { name: 'afterDrains', value: (v, r) => (r.p * (v.B - v.d)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'Determine the uplift force with the drains.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noDrains', value: (v, r) => r.U },
        { name: 'share', value: (v, r) => (v.k / 100) * r.U },
        { name: 'firstPart', value: (v, r) => (r.p * (1 + v.k / 100) * v.d) / 2 },
        { name: 'secondPart', value: (v, r) => (r.p * (v.k / 100) * (v.B - v.d)) / 2 },
        { name: 'constantAfter', value: (v, r) => r.p * (((1 + v.k / 100) / 2) * v.d + (v.k / 100) * (v.B - v.d)) },
        { name: 'fullBefore', value: (v, r) => r.p * (v.d + (v.k / 200) * (v.B - v.d)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'Determine the factor of safety against sliding with the drains.',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'noDrains', value: (v, r) => r.Z },
        { name: 'noUplift', value: (v, r) => (v.f * v.W) / r.E },
        { name: 'noFriction', value: (v, r) => (v.W - r.D) / r.E },
        { name: 'upliftTwice', value: (v, r) => (v.f * (v.W - 2 * r.D)) / r.E },
        { name: 'upliftAdded', value: (v, r) => (v.f * (v.W + r.D)) / r.E },
        { name: 'noHalf', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `Pressure at the heel: 9.81(${v.H}) = ${g(r.p)} kPa, falling to zero at the dry edge. U = ${g(r.p)}(${v.B})/2 = ${say(r.U)} kN.`,
    `At the drains ${v.k / 100}(${g(r.p)}) = ${g((r.p * v.k) / 100)} kPa is left. U = ${g(r.p)}(1 + ${v.k / 100})(${v.d})/2 + ${g((r.p * v.k) / 100)}(${g(v.B - v.d)})/2 = ${say(r.D)} kN.`,
    `Push: ${g(r.p)}(${v.H})/2 = ${g(r.E)} kN. Safety: ${v.f}(${v.W} − ${g(r.D)})/${g(r.E)} = ${say(r.S)}. Without the drains it would be ${g(r.Z)}. Drains that clog take this gain away, so they are measured and cleaned.`,
  ],

  refs: ['Hydrostatics: dams, uplift with drains'],

  // Hand-solved: 20 m, 16 m, 4 m, 25%, 4000, 0.75: 1570; 784.8; 1.229.
  reference_instance: { vars: { H: 20, B: 16, d: 4, k: 25, W: 3600, f: 0.75 }, answers: ['1570', '785', '1.08'] },

  status: 'verified',
  bank_version: null,
};
