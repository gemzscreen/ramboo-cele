// MSTE-CALC-CEMENTSILO-001 — cement in a silo that is denser at the bottom: mass by integration.
// Single item. Original scenario and wording (ROADMAP §3).
import { cementSilo } from '../../../js/models/cementSilo.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CEMENTSILO-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Cement in a silo that is denser at the bottom: mass by integration',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 2.4, max: 4.4, step: 0.2, unit: 'm' },
    H: { min: 6, max: 14, step: 0.5, unit: 'm' },
    r0: { min: 1000, max: 1250, step: 25, unit: 'kg/m³' },
    c: { min: 25, max: 50, step: 5, unit: 'kg/m³' },
  },
  constraints: [
    { rule: 'the cement is not denser than when it is packed', test: (v) => v.r0 + v.c * v.H <= 1600 },
  ],

  stem: 'Cement powder stands {H} m deep in a round silo {D} m in diameter. The upper layers press the lower ones together, so the density grows evenly with the depth. It is {r0} kg/m³ at the top, and it is {c} kg/m³ higher for each meter of depth.',

  figure: null,
  model: cementSilo,
  live: null,

  items: [
    {
      ask: 'What is the mass of the cement in the silo?',
      pick: 'M', unit: 't', sig: 3,
      distractors: [
        { name: 'topDensity', value: (v, r) => (r.A * v.r0 * v.H) / 1000 },
        { name: 'bottomDensity', value: (v, r) => (r.A * (v.r0 + v.c * v.H) * v.H) / 1000 },
        { name: 'subtracted', value: (v, r) => (r.A * (v.r0 * v.H - (v.c * v.H * v.H) / 2)) / 1000 },
        { name: 'thirdPower', value: (v, r) => (r.A * (v.r0 * v.H + (v.c * v.H * v.H) / 3)) / 1000 },
        { name: 'squareSilo', value: (v, r) => (v.D * v.D * (v.r0 * v.H + (v.c * v.H * v.H) / 2)) / 1000 },
        { name: 'sideArea', value: (v, r) => (Math.PI * v.D * (v.r0 * v.H + (v.c * v.H * v.H) / 2)) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.02 * r.M,
    },
  ],

  solution: (v, r) => [
    `The density at a depth z is ρ = ${v.r0} + ${v.c}z, and a layer of thickness dz has the volume A dz with A = π(${v.D})²/4 = ${g(r.A)} m².`,
    `M = A∫₀<sup>H</sup>(${v.r0} + ${v.c}z) dz = A(${v.r0}H + ${v.c}H²/2).`,
    `M = ${g(r.A)}[${v.r0}(${v.H}) + ${v.c}(${v.H})²/2] = ${g(1000 * r.M)} kg = ${say(r.M)} t. The density at the middle of the depth gives the same result, because it grows along a straight line.`,
  ],

  refs: ['Calculus: mass from a density that varies'],

  // Hand-solved: pi(9)/4 = 7.06858; 1100(10) + 40(50) = 13 000: 91.892.
  reference_instance: { vars: { D: 3, H: 10, r0: 1100, c: 40 }, answers: ['91.9'] },

  status: 'verified',
  bank_version: null,
};
