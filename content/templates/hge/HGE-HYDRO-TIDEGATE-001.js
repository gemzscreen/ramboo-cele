// HGE-HYDRO-TIDEGATE-001 — gate between a river and the sea: net push, moment that keeps it shut, force that holds it at low tide.
// Situation. Original scenario and wording (ROADMAP §3).
import { tideGate } from '../../../js/models/tideGate.js';
import { figTideGate } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TIDEGATE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Gate between a river and the sea: net push, moment that keeps it shut, force that holds it at low tide',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 2.5, max: 5, step: 0.25, unit: 'm' },
    b: { min: 1, max: 3, step: 0.25, unit: 'm' },
    y: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    s: { min: 1.2, max: 4.4, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a gate that is higher than the tide', test: (v) => v.s <= 0.92 * v.H && v.y >= 0.3 * v.H },
    { rule: 'high tide outside', test: (v) => v.s >= 1.25 * v.y && v.s <= 2 * v.y },
  ],

  stem: 'A gate at the mouth of a small river keeps the sea out at high tide. It is {H} m high and {b} m wide, stands upright and hangs from a hinge along its top. Its lower edge rests against a sill, so that it can only swing toward the sea. At high tide the fresh water of the river is {y} m deep and the salt water outside {s} m deep, both above the lower edge of the gate. The unit weight is 9.81 kN/m³ for the fresh water and 10.05 kN/m³ for the salt water. Neglect the weight of the gate and the friction of the hinge.',

  figure: figTideGate,
  model: tideGate,
  live: null,

  items: [
    {
      ask: 'Determine the net push of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sum', value: (v, r) => (v.b * (10.05 * v.s * v.s + 9.81 * v.y * v.y)) / 2 },
        { name: 'seaOnly', value: (v, r) => (10.05 * v.b * v.s * v.s) / 2 },
        { name: 'differenceSquared', value: (v, r) => (10.05 * v.b * (v.s - v.y) ** 2) / 2 },
        { name: 'riverOnly', value: (v, r) => (9.81 * v.b * v.y * v.y) / 2 },
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'oneMeter', value: (v, r) => r.F / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the net moment about the hinge that presses the gate against its sill.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'aboutSill', value: (v, r) => (v.b * (10.05 * v.s ** 3 - 9.81 * v.y ** 3)) / 6 },
        { name: 'sum', value: (v, r) => r.R + r.S },
        { name: 'oneArm', value: (v, r) => r.F * (v.H - v.s / 3) },
        { name: 'seaOnly', value: (v, r) => r.S },
        { name: 'riverOnly', value: (v, r) => r.R },
        { name: 'depthThirds', value: (v, r) => (v.b * (10.05 * v.s * v.s * ((2 * v.s) / 3) - 9.81 * v.y * v.y * ((2 * v.y) / 3))) / 2 },
        { name: 'halfHeight', value: (v, r) => (r.F * v.H) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'At low tide the sea is below the gate, and the river is still {y} m deep. What level force at the lower edge of the gate just keeps it shut?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allPush', value: (v, r) => (9.81 * v.b * v.y * v.y) / 2 },
        { name: 'twoThirds', value: (v, r) => (9.81 * v.b * v.y * v.y) / 3 },
        { name: 'halfPush', value: (v, r) => (9.81 * v.b * v.y * v.y) / 4 },
        { name: 'thirdPush', value: (v, r) => (9.81 * v.b * v.y * v.y) / 6 },
        { name: 'armFromSill', value: (v, r) => (9.81 * v.b * v.y ** 3) / 6 / v.H },
        { name: 'noHalf', value: (v, r) => 2 * r.P },
        { name: 'oneMeter', value: (v, r) => r.P / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Sea: 10.05(${v.s})²(${v.b})/2 = ${g((10.05 * v.b * v.s * v.s) / 2)} kN. River: 9.81(${v.y})²(${v.b})/2 = ${g((9.81 * v.b * v.y * v.y) / 2)} kN. Net: ${say(r.F)} kN toward the river.`,
    `The pushes act ${g(v.s / 3)} m and ${g(v.y / 3)} m above the lower edge, so ${g(v.H - v.s / 3)} m and ${g(v.H - v.y / 3)} m below the hinge. M = ${g(r.S)} − ${g(r.R)} = ${say(r.M)} kN·m.`,
    `Now only the river pushes, with a moment of ${g(r.R)} kN·m about the hinge. A force at the lower edge has the arm ${v.H} m: ${g(r.R)}/${v.H} = ${say(r.P)} kN. Without it the gate swings open and lets the river out, and the next tide shuts it again.`,
  ],

  refs: ['Hydrostatics: gates with water on both sides'],

  // Hand-solved: 4 m, 2 m, 2 and 3 m: 51.21; 140.55; 32.7.
  reference_instance: { vars: { H: 4, b: 2, y: 2, s: 3 }, answers: ['51.2', '141', '32.7'] },

  status: 'verified',
  bank_version: null,
};
