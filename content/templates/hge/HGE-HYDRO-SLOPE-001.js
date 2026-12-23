// HGE-HYDRO-SLOPE-001 — inclined rectangular gate hinged at its top edge: force, center of pressure, force to hold it shut.
// Situation. Original scenario and wording (ROADMAP §3).
import { inclinedGate } from '../../../js/models/inclinedGate.js';
import { figInclinedGate } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-SLOPE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Inclined rectangular gate hinged at its top edge: force, center of pressure, force to hold it shut',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 1, max: 3, step: 0.25, unit: 'm' },
    L: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    y: { min: 0.5, max: 2.5, step: 0.25, unit: 'm' },
    th: { min: 40, max: 75, step: 5, unit: 'deg' },
  },
  constraints: [
    { rule: 'the center of pressure is at least 9% below the middle', test: (v) => v.L / (6 * (v.y / Math.sin((v.th * Math.PI) / 180) + v.L / 2)) >= 0.09 },
  ],

  stem: 'A rectangular gate closes an opening in the sloping face of a reservoir wall. The gate is {b} m wide and {L} m long, measured along the slope, and makes an angle of {th}° with the horizontal. Its top edge is level, {y} m below the surface of the fresh water, and carries the hinge. The other side is open to the air. Water weighs 9.81 kN/m³. Neglect the weight of the gate and friction at the hinge.',

  figure: figInclinedGate,
  model: inclinedGate,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedLengthAsDepth', value: (v, r) => 9.81 * (v.y + v.L / 2) * v.b * v.L },
        { name: 'usedTopEdgeDepth', value: (v, r) => 9.81 * v.y * v.b * v.L },
        { name: 'usedBottomEdgeDepth', value: (v, r) => 9.81 * (v.y + v.L * r.sin) * v.b * v.L },
        { name: 'leftOutTopDepth', value: (v, r) => (9.81 * v.L * r.sin * v.b * v.L) / 2 },
        { name: 'gaveVerticalPart', value: (v, r) => r.F * Math.cos((v.th * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the distance from the hinge to the center of pressure, measured along the gate.',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedMiddle', value: (v, r) => v.L / 2 },
        { name: 'usedTwoThirds', value: (v, r) => (2 * v.L) / 3 },
        { name: 'measuredFromBottom', value: (v, r) => v.L - r.d },
        { name: 'gaveDistanceFromSurface', value: (v, r) => r.sbar + r.e },
        { name: 'gaveVerticalDistance', value: (v, r) => r.d * r.sin },
        { name: 'subtractedEccentricity', value: (v, r) => v.L / 2 - r.e },
      ],
    },
    {
      ask: 'Determine the force at the bottom edge, at right angles to the gate, needed to hold it shut.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedMiddle', value: (v, r) => r.F / 2 },
        { name: 'gaveWholeForce', value: (v, r) => r.F },
        { name: 'gaveHingeForce', value: (v, r) => r.F - r.P },
        { name: 'usedVerticalDistances', value: (v, r) => r.P * r.sin },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.F) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `Depth of the middle of the gate: ${v.y} + (${v.L}/2) sin ${v.th}° = ${g(r.hc)} m. F = 9.81(${g(r.hc)})(${v.b})(${v.L}) = ${say(r.F)} kN.`,
    `Along the slope, the middle is ${g(r.hc)}/sin ${v.th}° = ${g(r.sbar)} m from the water surface. The center of pressure is lower by e = I/(As̄) = L²/(12s̄) = ${v.L}²/(12 × ${g(r.sbar)}) = ${g(r.e)} m.`,
    `Distance from the hinge: ${v.L}/2 + ${g(r.e)} = ${say(r.d)} m.`,
    `Moments about the hinge: P(${v.L}) = ${g(r.F)}(${g(r.d)}), so P = ${say(r.P)} kN.`,
  ],

  refs: ['Hydrostatic force on a plane surface: F = γh̄A, e = I/(As̄)'],

  // Hand-solved: h̄ = 1.25 + sin 60° = 2.1160; F = 9.81(2.1160)(3) = 62.27; s̄ = 2.4434, e = 0.13642; P = 62.27(1.13642)/2 = 35.38.
  reference_instance: { vars: { b: 1.5, L: 2, y: 1.25, th: 60 }, answers: ['62.3', '1.14', '35.4'] },

  status: 'verified',
  bank_version: null,
};
