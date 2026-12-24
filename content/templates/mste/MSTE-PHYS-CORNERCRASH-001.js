// MSTE-PHYS-CORNERCRASH-001 — two vehicles collide at a right angle and stay together: speed right after.
// Single item. Original scenario and wording (ROADMAP §3).
import { cornerCrash } from '../../../js/models/cornerCrash.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CORNERCRASH-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Two vehicles collide at a right angle and stay together: speed right after',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m1: { min: 900, max: 2000, step: 50, unit: 'kg' },
    v1: { min: 30, max: 80, step: 5, unit: 'km/h' },
    m2: { min: 1500, max: 6000, step: 100, unit: 'kg' },
    v2: { min: 20, max: 60, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'both momenta matter', test: (v) => { let r; try { r = cornerCrash(v); } catch { return false; } return r.x >= 0.4 * r.y && r.x <= 2.5 * r.y; } },
    { rule: 'different speeds', test: (v) => v.v1 !== v.v2 },
  ],

  stem: 'At a crossing, a car of {m1} kg going east at {v1} km/h collides with a truck of {m2} kg going north at {v2} km/h. The two vehicles lock together. Neglect the friction of the road during the collision.',

  figure: null,
  model: cornerCrash,
  live: null,

  items: [
    {
      ask: 'How fast do they move right after the collision?',
      pick: 'V', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'added', value: (v, r) => (r.x + r.y) / (v.m1 + v.m2) },
        { name: 'subtracted', value: (v, r) => Math.abs(r.x - r.y) / (v.m1 + v.m2) },
        { name: 'energyKept', value: (v, r) => Math.sqrt((v.m1 * v.v1 ** 2 + v.m2 * v.v2 ** 2) / (v.m1 + v.m2)) },
        { name: 'speedsOnly', value: (v, r) => Math.hypot(v.v1, v.v2) / 2 },
        { name: 'meanSpeed', value: (v, r) => (v.v1 + v.v2) / 2 },
        { name: 'truckOnly', value: (v, r) => r.y / (v.m1 + v.m2) },
        { name: 'truckMass', value: (v, r) => Math.hypot(r.x, r.y) / v.m2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Momentum is kept in each direction. East: ${v.m1}(${v.v1}) = ${r.x} kg·km/h. North: ${v.m2}(${v.v2}) = ${r.y} kg·km/h.`,
    `The two parts stand at a right angle: √(${r.x}² + ${r.y}²) = ${g(Math.hypot(r.x, r.y))} kg·km/h.`,
    `V = ${g(Math.hypot(r.x, r.y))}/(${v.m1} + ${v.m2}) = ${say(r.V)} km/h, at ${r.q.toFixed(1)}° north of east. Kinetic energy is not kept, because the metal bends: about ${r.lost.toFixed(1)}% of it is lost.`,
  ],

  refs: ['Physics: conservation of momentum in two directions'],

  // Hand-solved: 60 000 and 72 000: 93 723.0/3000 = 31.241.
  reference_instance: { vars: { m1: 1200, v1: 50, m2: 1800, v2: 40 }, answers: ['31.2'] },

  status: 'verified',
  bank_version: null,
};
