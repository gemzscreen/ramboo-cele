// HGE-FLOW-SLUICE-001 — sluice gate: flow, push of the water on the gate, depth after the jump.
// Situation. Original scenario and wording (ROADMAP §3).
import { sluiceGate } from '../../../js/models/sluiceGate.js';
import { figSluiceGate } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SLUICE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Sluice gate: flow, push of the water on the gate, depth after the jump',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    y1: { min: 1.8, max: 4.5, step: 0.1, unit: 'm' },
    y2: { min: 0.25, max: 0.7, step: 0.05, unit: 'm' },
    b: { min: 2.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the water above is 4 to 9 times as deep as the jet', test: (v) => v.y1 >= 4 * v.y2 && v.y1 <= 9 * v.y2 },
  ],

  stem: 'An upright sluice gate, partly raised, stands across a level rectangular channel {b} m wide. The water is {y1} m deep upstream of the gate. It shoots out freely under the gate and is {y2} m deep where the jet is thinnest. Neglect all losses and friction between these two sections. Water has a density of 1000 kg/m³ and g = 9.81 m/s².',

  figure: figSluiceGate,
  model: sluiceGate,
  live: null,

  items: [
    {
      ask: 'Determine the flow.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedWholeDepth', value: (v, r) => v.b * v.y2 * Math.sqrt(19.62 * v.y1) },
        { name: 'usedUpperDepth', value: (v, r) => v.b * v.y1 * Math.sqrt(19.62 * v.y2) },
        { name: 'gavePerMeter', value: (v, r) => r.q },
        { name: 'leftOutTwo', value: (v, r) => r.Q / Math.SQRT2 },
      ],
    },
    {
      ask: 'Determine the horizontal push of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedStillWater', value: (v, r) => 4.905 * v.b * (v.y1 - v.y2) ** 2 },
        { name: 'leftOutMomentum', value: (v, r) => 4.905 * v.b * (v.y1 ** 2 - v.y2 ** 2) },
        { name: 'gavePerMeter', value: (v, r) => r.F / v.b },
        { name: 'usedWholeDepth', value: (v, r) => 4.905 * v.b * v.y1 ** 2 },
        { name: 'leftOutLowerWater', value: (v, r) => v.b * (4.905 * v.y1 ** 2 - r.q * (r.V2 - r.V1)) },
      ],
    },
    {
      ask: 'A hydraulic jump forms a short way downstream. Determine the depth just after it.',
      pick: 'y3', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveUpperDepth', value: (v, r) => v.y1 },
        { name: 'gaveCriticalDepth', value: (v, r) => Math.cbrt(r.q ** 2 / 9.81) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.y3 },
        { name: 'leftOutOne', value: (v, r) => (v.y2 / 2) * Math.sqrt(1 + 8 * r.Fr2 ** 2) },
        { name: 'usedFroudeOnce', value: (v, r) => (v.y2 / 2) * (Math.sqrt(1 + 8 * r.Fr2) - 1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Energy: ${v.y1} + V₁²/(2g) = ${v.y2} + V₂²/(2g), and ${v.y1}V₁ = ${v.y2}V₂.`,
    `Together: q = y₁y₂√[2g/(y₁ + y₂)] = ${v.y1}(${v.y2})√(19.62/${g(v.y1 + v.y2)}) = ${g(r.q)} m²/s. Q = ${g(r.q)}(${v.b}) = ${say(r.Q)} m³/s.`,
    `Velocities: V₁ = ${g(r.V1)} m/s and V₂ = ${g(r.V2)} m/s.`,
    `Momentum for 1 m of width: 9.81(${v.y1}² − ${v.y2}²)/2 − F = ${g(r.q)}(${g(r.V2)} − ${g(r.V1)}), so F = ${g(r.F / v.b)} kN. For ${v.b} m: ${say(r.F)} kN.`,
    `Froude number of the jet: ${g(r.V2)}/√(9.81 × ${v.y2}) = ${g(r.Fr2)}.`,
    `y₃ = (${v.y2}/2)[√(1 + 8 × ${g(r.Fr2)}²) − 1] = ${say(r.y3)} m.`,
  ],

  refs: ['Open channels: energy, momentum and the hydraulic jump'],

  // Hand-solved: 1.5√5.6057 = 3.5515, × 4 = 14.2; 4[42.919 − 21.022] = 87.6; 0.25(9.1261 − 1) = 2.03.
  reference_instance: { vars: { y1: 3, y2: 0.5, b: 4 }, answers: ['14.2', '87.6', '2.03'] },

  status: 'verified',
  bank_version: null,
};
