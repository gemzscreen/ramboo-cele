// HGE-HYDRO-ROUND-001 — round gate on a shaft across its middle: force, center of pressure, moment on the shaft.
// Situation. Original scenario and wording (ROADMAP §3).
import { roundGate } from '../../../js/models/roundGate.js';
import { figRoundGate } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-ROUND-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Round gate on a shaft across its middle: force, center of pressure, moment on the shaft',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    y: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the top of the gate is 0.4 m or more under water', test: (v) => v.y - v.D / 2 >= 0.4 },
    { rule: 'the center of pressure is 15 mm or more below the shaft', test: (v) => (v.D * v.D) / (16 * v.y) >= 0.015 },
  ],

  stem: 'A round gate {D} m in diameter closes an opening in the vertical wall of a tank. It turns on a horizontal shaft across its middle, {y} m below the surface of the fresh water in the tank. The other side of the gate is open to the air. Water weighs 9.81 kN/m³. Neglect friction at the shaft.',

  figure: figRoundGate,
  model: roundGate,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDepthOfTop', value: (v, r) => 9.81 * (v.y - v.D / 2) * r.A },
        { name: 'usedDepthOfBottom', value: (v, r) => 9.81 * (v.y + v.D / 2) * r.A },
        { name: 'usedSquareGate', value: (v, r) => 9.81 * v.y * v.D * v.D },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.F },
        { name: 'usedHalfDepth', value: (v, r) => r.F / 2 },
      ],
    },
    {
      ask: 'Determine the vertical distance from the shaft down to the center of pressure.',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedSquareGate', value: (v, r) => (1000 * v.D * v.D) / (12 * v.y) },
        { name: 'usedDiameterAsRadius', value: (v, r) => (1000 * v.D * v.D) / (4 * v.y) },
        { name: 'usedEight', value: (v, r) => (1000 * v.D * v.D) / (8 * v.y) },
        { name: 'usedDepthOfBottom', value: (v, r) => (1000 * v.D * v.D) / (16 * (v.y + v.D / 2)) },
        { name: 'leftOutSquare', value: (v, r) => (1000 * v.D) / (16 * v.y) },
      ],
    },
    {
      ask: 'Determine the moment needed on the shaft to keep the gate shut.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedSquareGate', value: (v, r) => (9.81 * v.D ** 4) / 12 },
        { name: 'usedPolarMoment', value: (v, r) => 2 * r.M },
        { name: 'usedRadiusOfGate', value: (v, r) => (r.F * v.D) / 2 },
        { name: 'usedThirdOfRadius', value: (v, r) => (r.F * v.D) / 6 },
        { name: 'usedHalfForce', value: (v, r) => r.M / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area: π(${v.D})²/4 = ${g(r.A)} m². F = γh̄A = 9.81(${v.y})(${g(r.A)}) = ${say(r.F)} kN.`,
    `The center of pressure is below the middle by e = I/(Ah̄) = (πD⁴/64)/[(πD²/4)h̄] = D²/(16h̄) = ${v.D}²/(16 × ${v.y}) = ${g(r.e / 1000)} m, or ${say(r.e)} mm.`,
    `Moment about the shaft: ${g(r.F)}(${g(r.e / 1000)}) = ${say(r.M)} kN·m. This equals γπD⁴/64, so it is the same at any depth.`,
  ],

  refs: ['Hydrostatic force on a plane surface: F = γh̄A, e = I/(Ah̄)'],

  // Hand-solved: 9.81(2)(1.13097) = 22.19; 1.44/32 = 0.045; 22.19(0.045) = 0.9985.
  reference_instance: { vars: { D: 1.2, y: 2 }, answers: ['22.2', '45.0', '0.999'] },

  status: 'verified',
  bank_version: null,
};
