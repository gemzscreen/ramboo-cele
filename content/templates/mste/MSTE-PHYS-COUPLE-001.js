// MSTE-PHYS-COUPLE-001 — two mine cars that couple: energy lost in the collision.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { coupledCollision } from '../../../js/models/coupledCollision.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-PHYS-COUPLE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Two mine cars that couple: energy lost in the collision',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m1: { min: 1000, max: 4000, step: 100, unit: 'kg' },
    m2: { min: 1000, max: 4000, step: 100, unit: 'kg' },
    v1: { min: 2, max: 5, step: 0.5, unit: 'm/s' },
  },
  constraints: [
    { rule: 'the masses differ by 15% or more', test: (v) => Math.abs(v.m1 - v.m2) >= 0.15 * Math.max(v.m1, v.m2) },
  ],

  stem: 'A loaded mine car with a mass of {m1:comma} kg moves at {v1} m/s along a level track. It strikes a second mine car of {m2:comma} kg that is at rest, and the two lock together and roll on. Neglect friction during the collision.',

  figure: null,
  model: coupledCollision,
  live: null,

  items: [
    {
      ask: 'Determine the kinetic energy lost in the collision.',
      pick: 'lost', unit: 'kJ', sig: 3,
      distractors: [
        { name: 'gaveEnergyAfter', value: (v, r) => r.after },
        { name: 'gaveEnergyBefore', value: (v, r) => r.before },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.lost },
        { name: 'usedSpeedLost', value: (v, r) => (v.m1 * (v.v1 - r.v) ** 2) / 2000 },
        { name: 'leftOutFirstMass', value: (v, r) => r.before - (v.m2 * r.v ** 2) / 2000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Momentum: ${c(v.m1)}(${v.v1}) = (${c(v.m1)} + ${c(v.m2)})v, so v = ${g(r.v)} m/s.`,
    `Kinetic energy before: ${g(r.before)} kJ. After: ${c(v.m1 + v.m2)}(${g(r.v)})²/2 = ${g(1000 * r.after)} J = ${g(r.after)} kJ.`,
    `Lost: ${g(r.before)} − ${g(r.after)} = ${say(r.lost)} kJ.`,
  ],

  refs: ['Conservation of momentum in a perfectly inelastic collision'],

  // Hand-solved: v = 2; 15 − 6 = 9.
  reference_instance: { vars: { m1: 1200, m2: 1800, v1: 5 }, answers: ['9.00'] },

  status: 'verified',
  bank_version: null,
};
