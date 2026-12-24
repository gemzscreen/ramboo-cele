// HGE-FLOW-CANAL-001 — trapezoidal canal with uniform flow: hydraulic radius, discharge, Froude number.
// Situation. Original scenario and wording (ROADMAP §3).
import { trapezoidCanal } from '../../../js/models/trapezoidCanal.js';
import { figTrapezoidCanal } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CANAL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Trapezoidal canal with uniform flow: hydraulic radius, discharge, Froude number',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 2, max: 5, step: 0.5, unit: 'm' },
    y: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    z: { min: 1, max: 2, step: 0.5, unit: '' },
    S: { min: 0.0004, max: 0.0012, step: 0.0001, unit: '' },
    n: { min: 0.014, max: 0.028, step: 0.002, unit: '' },
  },
  constraints: [
    { rule: 'the velocity is 0.6 to 2 m/s', test: (v) => { let r; try { r = trapezoidCanal(v); } catch { return false; } return r.v >= 0.6 && r.v <= 2; } },
  ],

  stem: 'An irrigation canal has a bottom {b} m wide and side slopes of {z} horizontal to 1 vertical. Water flows uniformly in it at a depth of {y} m. The canal falls {S} m per meter and Manning’s n is {n}. Use g = 9.81 m/s².',

  figure: figTrapezoidCanal,
  model: trapezoidCanal,
  live: null,

  items: [
    {
      ask: 'Determine the hydraulic radius.',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveHydraulicDepth', value: (v, r) => r.A / r.T },
        { name: 'usedVerticalSides', value: (v, r) => r.A / (v.b + 2 * v.y) },
        { name: 'countedOneSide', value: (v, r) => r.A / (v.b + v.y * Math.hypot(1, v.z)) },
        { name: 'addedSurface', value: (v, r) => r.A / (r.P + r.T) },
        { name: 'usedRectangle', value: (v, r) => (v.b * v.y) / (v.b + 2 * v.y) },
        { name: 'usedPipeRatio', value: (v, r) => r.R / 2 },
        { name: 'usedRectangleArea', value: (v, r) => (v.b * v.y) / r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.04 * r.R,
    },
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'gaveVelocity', value: (v, r) => r.v },
        { name: 'leftOutPower', value: (v, r) => (r.A * r.R * Math.sqrt(v.S)) / v.n },
        { name: 'usedRectangleArea', value: (v, r) => v.b * v.y * r.v },
        { name: 'usedHalfPower', value: (v, r) => (r.A * Math.sqrt(r.R * v.S)) / v.n },
        { name: 'usedHydraulicDepth', value: (v, r) => (r.A * (r.A / r.T) ** (2 / 3) * Math.sqrt(v.S)) / v.n },
        { name: 'usedSurfaceTimesDepth', value: (v, r) => r.T * v.y * r.v },
        { name: 'halvedIt', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * r.Q,
    },
    {
      ask: 'Determine the Froude number of the flow.',
      pick: 'Fr', unit: '', sig: 3,
      distractors: [
        { name: 'usedDepth', value: (v, r) => r.v / Math.sqrt(9.81 * v.y) },
        { name: 'usedHydraulicRadius', value: (v, r) => r.v / Math.sqrt(9.81 * r.R) },
        { name: 'squaredIt', value: (v, r) => r.Fr * r.Fr },
        { name: 'leftOutG', value: (v, r) => r.v / Math.sqrt(r.A / r.T) },
        { name: 'invertedIt', value: (v, r) => 1 / r.Fr },
        { name: 'usedTwoG', value: (v, r) => r.Fr / Math.SQRT2 },
        { name: 'usedBottomWidth', value: (v, r) => r.v / Math.sqrt((9.81 * r.A) / v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fr) >= 0.05 * r.Fr,
    },
  ],

  solution: (v, r) => [
    `A = (${v.b} + ${v.z} × ${v.y})(${v.y}) = ${g(r.A)} m². P = ${v.b} + 2(${v.y})√(1 + ${v.z}²) = ${g(r.P)} m. R = A/P = ${say(r.R)} m.`,
    `v = R<sup>2/3</sup>S<sup>1/2</sup>/n = ${g(r.R)}<sup>2/3</sup>(${v.S})<sup>1/2</sup>/${v.n} = ${g(r.v)} m/s. Q = ${g(r.A)}(${g(r.v)}) = ${say(r.Q)} m³/s.`,
    `Width of the surface: ${v.b} + 2(${v.z})(${v.y}) = ${g(r.T)} m. Hydraulic depth: ${g(r.A)}/${g(r.T)} = ${g(r.A / r.T)} m. Fr = ${g(r.v)}/√(9.81 × ${g(r.A / r.T)}) = ${say(r.Fr)}. The flow is ${r.Fr < 1 ? 'subcritical' : 'supercritical'}.`,
  ],

  refs: ['Hydraulics: Manning formula, Froude number'],

  // Hand-solved: 6.435/7.6872 = 0.837; Q 11.431; Fr 0.5873.
  reference_instance: { vars: { b: 3, y: 1.3, z: 1.5, S: 0.0009, n: 0.015 }, answers: ['0.837', '11.4', '0.587'] },

  status: 'verified',
  bank_version: null,
};
