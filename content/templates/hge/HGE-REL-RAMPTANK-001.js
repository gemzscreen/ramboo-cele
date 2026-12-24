// HGE-REL-RAMPTANK-001 — tank of water pulled up a ramp: slope of the surface, pressure on the bottom, pressure from end to end.
// Situation. Original scenario and wording (ROADMAP §3).
import { rampTank } from '../../../js/models/rampTank.js';
import { figRampTank } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-RAMPTANK-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.linear-acceleration',
  archetype: 'Tank of water pulled up a ramp: slope of the surface, pressure on the bottom, pressure from end to end',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q: { min: 8, max: 25, step: 1, unit: '°' },
    a: { min: 1, max: 3.5, step: 0.1, unit: 'm/s²' },
    d: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
    L: { min: 2.5, max: 5, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'An open tank of water is pulled straight up a ramp of {q}° with a steady acceleration of {a} m/s² along the ramp. The bottom of the tank lies along the ramp. The water no longer moves about in the tank. It does not spill, and it covers the whole bottom.',

  figure: figRampTank,
  model: rampTank,
  live: null,

  items: [
    {
      ask: 'What angle does the water surface make with the horizontal?',
      pick: 's', unit: '°', sig: 3,
      distractors: [
        { name: 'levelRoad', value: (v, r) => (Math.atan(v.a / 9.81) * 180) / Math.PI },
        { name: 'toTheRamp', value: (v, r) => r.s + v.q },
        { name: 'rampAngle', value: (v, r) => v.q },
        { name: 'downTheRamp', value: (v, r) => (Math.atan((v.a * Math.cos((v.q * Math.PI) / 180)) / (9.81 - v.a * Math.sin((v.q * Math.PI) / 180))) * 180) / Math.PI },
        { name: 'leftOutLift', value: (v, r) => (Math.atan((v.a * Math.cos((v.q * Math.PI) / 180)) / 9.81) * 180) / Math.PI },
        { name: 'doubled', value: (v, r) => 2 * r.s },
        { name: 'difference', value: (v, r) => Math.abs(v.q - r.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= Math.max(0.2, 0.02 * r.s),
    },
    {
      ask: 'At a point of the bottom, the depth of the water is {d} m, measured square to the bottom. What is the gauge pressure there?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'depthUpright', value: (v, r) => 9.81 * v.d },
        { name: 'dividedByCosine', value: (v, r) => (9.81 * v.d) / Math.cos((v.q * Math.PI) / 180) },
        { name: 'withAcceleration', value: (v, r) => (9.81 + v.a) * v.d },
        { name: 'levelAcceleration', value: (v, r) => Math.hypot(9.81, v.a) * v.d },
        { name: 'withSine', value: (v, r) => 9.81 * v.d * Math.sin((v.q * Math.PI) / 180) },
        { name: 'added', value: (v, r) => (9.81 * Math.cos((v.q * Math.PI) / 180) + v.a) * v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.01 * r.p,
    },
    {
      ask: 'The tank is {L} m long along the ramp. By how much is the pressure on the bottom larger at its lower end than at its upper end?',
      pick: 'dp', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'restOnly', value: (v, r) => 9.81 * v.L * Math.sin((v.q * Math.PI) / 180) },
        { name: 'accelerationOnly', value: (v, r) => v.a * v.L },
        { name: 'subtracted', value: (v, r) => Math.abs(9.81 * Math.sin((v.q * Math.PI) / 180) - v.a) * v.L },
        { name: 'byCosine', value: (v, r) => (v.a + 9.81 * Math.cos((v.q * Math.PI) / 180)) * v.L },
        { name: 'halfLength', value: (v, r) => r.dp / 2 },
        { name: 'byTangent', value: (v, r) => (v.a + 9.81 * Math.tan((v.q * Math.PI) / 180) * 1.1) * v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dp) >= 0.03 * r.dp,
    },
  ],

  solution: (v, r) => [
    `The acceleration has a level part ${v.a} cos ${v.q}° = ${g(v.a * Math.cos((v.q * Math.PI) / 180))} and an upward part ${v.a} sin ${v.q}° = ${g(v.a * Math.sin((v.q * Math.PI) / 180))} m/s². tan α = ${g(v.a * Math.cos((v.q * Math.PI) / 180))}/(9.81 + ${g(v.a * Math.sin((v.q * Math.PI) / 180))}), so α = ${say(r.s)}°. The water stands higher at the lower end.`,
    `Square to the ramp nothing accelerates, so only the part of gravity in that direction counts: p = 1.0(9.81 cos ${v.q}°)(${v.d}) = ${say(r.p)} kPa. For a given depth square to the bottom, the pull does not change the pressure.`,
    `Along the ramp both act: Δp = 1.0[${v.a} + 9.81 sin ${v.q}°](${v.L}) = ${say(r.dp)} kPa.`,
  ],

  refs: ['Hydraulics: relative equilibrium, motion along a slope'],

  // Hand-solved: 9.10; 10.2; 20.7.
  reference_instance: { vars: { q: 20, a: 2, d: 1.2, L: 3 }, answers: ['10.2', '11.1', '16.1'] },

  status: 'verified',
  bank_version: null,
};
