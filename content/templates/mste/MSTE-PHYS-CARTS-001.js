// MSTE-PHYS-CARTS-001 — impact of two carts with a coefficient of restitution.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cartBounce } from '../../../js/models/cartBounce.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CARTS-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Impact of two carts with a coefficient of restitution',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m1: { min: 300, max: 900, step: 20, unit: 'kg' },
    m2: { min: 200, max: 900, step: 20, unit: 'kg' },
    v1: { min: 1.5, max: 5, step: 0.1, unit: 'm/s' },
    e: { min: 0.2, max: 0.7, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the carts differ', test: (v) => Math.abs(v.m1 - v.m2) >= 60 },
    { rule: 'the first cart does not stop', test: (v) => { let r; try { r = cartBounce(v); } catch { return false; } return Math.abs(r.a) >= 0.1; } },
  ],

  stem: 'On a level track a loaded cart of {m1} kg rolls at {v1} m/s into a cart of {m2} kg that stands still. The coefficient of restitution between the bumpers is {e}. Friction may be neglected.',

  figure: null,
  model: cartBounce,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the second cart just after the impact.',
      pick: 'b', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'tookPerfectlyPlastic', value: (v, r) => (v.m1 * v.v1) / (v.m1 + v.m2) },
        { name: 'tookElastic', value: (v, r) => (2 * v.m1 * v.v1) / (v.m1 + v.m2) },
        { name: 'usedOtherMass', value: (v, r) => (v.m2 * v.v1 * (1 + v.e)) / (v.m1 + v.m2) },
        { name: 'usedSpeedTimesRestitution', value: (v, r) => v.e * v.v1 },
        { name: 'gaveSpeedOfFirst', value: (v, r) => Math.abs(r.a) },
        { name: 'usedOneMinusRestitution', value: (v, r) => (v.m1 * v.v1 * (1 - v.e)) / (v.m1 + v.m2) },
        { name: 'letFirstCartStop', value: (v, r) => (v.m1 * v.v1) / v.m2 },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `Momentum: ${v.m1}(${v.v1}) = ${v.m1}v<sub>1</sub>′ + ${v.m2}v<sub>2</sub>′.`,
    `Restitution: v<sub>2</sub>′ − v<sub>1</sub>′ = ${v.e}(${v.v1}) = ${g(v.e * v.v1)} m/s.`,
    `Put v<sub>1</sub>′ = v<sub>2</sub>′ − ${g(v.e * v.v1)} into the first equation: v<sub>2</sub>′ = ${v.m1}(${v.v1})(1 + ${v.e})/(${v.m1} + ${v.m2}) = ${say(r.b)} m/s.`,
    `The first cart ${r.a < 0 ? 'rolls back' : 'goes on'} at ${g(Math.abs(r.a))} m/s, and ${g(r.lost)} J of energy is lost.`,
  ],

  refs: ['Physics: impact, momentum and coefficient of restitution'],

  // Hand-solved: 600(4)(1.5)/1000 = 3.60.
  reference_instance: { vars: { m1: 600, m2: 400, v1: 4, e: 0.5 }, answers: ['3.60'] },

  status: 'verified',
  bank_version: null,
};
