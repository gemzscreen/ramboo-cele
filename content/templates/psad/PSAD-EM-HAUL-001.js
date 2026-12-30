// PSAD-EM-HAUL-001 — block hauled up an incline by a falling block: acceleration, rope pull, travel after the landing.
// Situation. Original scenario and wording (ROADMAP §3).
import { blockOnRope } from '../../../js/models/blockOnRope.js';
import { figHaulBlock } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-HAUL-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Block hauled up an incline by a falling block: acceleration, rope pull, travel after the landing',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m1: { min: 10, max: 40, step: 2, unit: 'kg' },
    m2: { min: 15, max: 60, step: 5, unit: 'kg' },
    th: { min: 15, max: 40, step: 5, unit: '°' },
    mu: { min: 0.1, max: 0.35, step: 0.05, unit: '' },
    h: { min: 0.8, max: 2.4, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the acceleration is 1 to 5 m/s²', test: (v) => { let r; try { r = blockOnRope(v); } catch { return false; } return r.a >= 1 && r.a <= 5; } },
    { rule: 'the block travels 0.2 to 2 m after the landing', test: (v) => { let r; try { r = blockOnRope(v); } catch { return false; } return r.s >= 0.2 && r.s <= 2; } },
  ],

  stem: 'Block A of {m1} kg lies on an incline of {th}°. A light rope runs from it up along the incline, over a small, light and smooth pulley at the top, and down to block B of {m2} kg, which hangs {h} m above the floor. The coefficient of kinetic friction between A and the incline is {mu}. The blocks are let go from rest. Use g = 9.81 m/s².',

  figure: figHaulBlock,
  model: blockOnRope,
  live: null,

  items: [
    {
      ask: 'Determine the acceleration of the blocks.',
      pick: 'a', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => (9.81 * (v.m2 - v.m1 * Math.sin((v.th * Math.PI) / 180))) / (v.m1 + v.m2) },
        { name: 'frictionHelps', value: (v, r) => (9.81 * (v.m2 - v.m1 * (Math.sin((v.th * Math.PI) / 180) - v.mu * Math.cos((v.th * Math.PI) / 180)))) / (v.m1 + v.m2) },
        { name: 'dividedByOneMass', value: (v, r) => (9.81 * (v.m2 - v.m1 * r.c)) / v.m2 },
        { name: 'leftOutSlope', value: (v, r) => (9.81 * (v.m2 - v.m1 * v.mu)) / (v.m1 + v.m2) },
        { name: 'leftOutCosine', value: (v, r) => (9.81 * (v.m2 - v.m1 * (Math.sin((v.th * Math.PI) / 180) + v.mu))) / (v.m1 + v.m2) },
      ],
    },
    {
      ask: 'Determine the pull in the rope while B falls.',
      pick: 'T', unit: 'N', sig: 3,
      distractors: [
        { name: 'gaveWeightOfB', value: (v, r) => 9.81 * v.m2 },
        { name: 'addedAcceleration', value: (v, r) => v.m2 * (9.81 + r.a) },
        { name: 'gaveForSteadyMotion', value: (v, r) => 9.81 * v.m1 * r.c },
        { name: 'usedFrictionlessBlock', value: (v, r) => v.m1 * (r.a + 9.81 * Math.sin((v.th * Math.PI) / 180)) },
      ],
    },
    {
      ask: 'B stays on the floor where it lands. How much farther up the incline does A slide?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.v2 / (19.62 * Math.sin((v.th * Math.PI) / 180)) },
        { name: 'gaveUprightRise', value: (v, r) => r.s * Math.sin((v.th * Math.PI) / 180) },
        { name: 'usedOnlyFriction', value: (v, r) => r.v2 / (19.62 * v.mu * Math.cos((v.th * Math.PI) / 180)) },
        { name: 'usedFreeRise', value: (v, r) => r.v2 / 19.62 },
        { name: 'addedFirstPart', value: (v, r) => r.s + v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `While B falls, gravity and friction hold A back with ${v.m1}(9.81)(sin ${v.th}° + ${v.mu} cos ${v.th}°) = ${g(9.81 * v.m1 * r.c)} N.`,
    `Both blocks together: ${v.m2}(9.81) − ${g(9.81 * v.m1 * r.c)} = (${v.m1} + ${v.m2})a, so a = ${say(r.a)} m/s².`,
    `Block B alone: T = ${v.m2}(9.81 − ${g(r.a)}) = ${say(r.T)} N.`,
    `At the landing v² = 2(${g(r.a)})(${v.h}) = ${g(r.v2)} m²/s². The rope then goes slack.`,
    `A slows down at 9.81(sin ${v.th}° + ${v.mu} cos ${v.th}°) = ${g(9.81 * r.c)} m/s². It slides ${g(r.v2)}/[2(${g(9.81 * r.c)})] = ${say(r.s)} m farther.`,
  ],

  refs: ['Kinetics: Newton’s second law for connected blocks'],

  // Hand-solved: 9.81(10.670)/45 = 2.33; 25(7.484) = 187; 7.443/14.058 = 0.529.
  reference_instance: { vars: { m1: 20, m2: 25, th: 30, mu: 0.25, h: 1.6 }, answers: ['2.33', '187', '0.529'] },

  status: 'verified',
  bank_version: null,
};
