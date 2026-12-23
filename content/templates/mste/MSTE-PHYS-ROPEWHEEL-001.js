// MSTE-PHYS-ROPEWHEEL-001 — two loads on one rope over a heavy pulley: speed after a drop.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoLoads } from '../../../js/models/twoLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-ROPEWHEEL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Two loads on one rope over a heavy pulley: speed after a drop',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 40, max: 120, step: 5, unit: 'kg' },
    B: { min: 15, max: 100, step: 5, unit: 'kg' },
    M: { min: 20, max: 120, step: 5, unit: 'kg' },
    h: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the loads differ clearly, and the pulley matters', test: (v) => v.A - v.B >= 15 && v.A <= 3 * v.B && v.M >= 0.25 * (v.A + v.B) },
  ],

  stem: 'Two loads of {A} kg and {B} kg hang from the two ends of one rope over a pulley. The pulley is a solid round disk of {M} kg, and the rope does not slip on it. The bearing has no friction, and the mass of the rope may be neglected. The loads are let go from rest. Use g = 9.81 m/s².',

  figure: null,
  model: twoLoads,
  live: null,

  items: [
    {
      ask: 'How fast does the heavier load move when it has gone down {h} m?',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutPulley', value: (v, r) => Math.sqrt((19.62 * v.h * (v.A - v.B)) / (v.A + v.B)) },
        { name: 'usedWholeMassOfPulley', value: (v, r) => Math.sqrt((19.62 * v.h * (v.A - v.B)) / (v.A + v.B + v.M)) },
        { name: 'usedFreeFall', value: (v, r) => Math.sqrt(19.62 * v.h) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(r.a * v.h) },
        { name: 'gaveAcceleration', value: (v, r) => r.a },
        { name: 'leftOutLighterLoadInMass', value: (v, r) => Math.sqrt((19.62 * v.h * (v.A - v.B)) / (v.A + v.M / 2)) },
        { name: 'forgotTheRoot', value: (v, r) => 2 * r.a * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.05 * r.v,
    },
  ],

  solution: (v, r) => [
    `The disk turns with the rope. Its moment of inertia is Mr²/2, so it counts as a mass of ${v.M}/2 = ${v.M / 2} kg at the rope.`,
    `Energy: (${v.A} − ${v.B})(9.81)(${v.h}) = ½(${v.A} + ${v.B} + ${v.M / 2})v².`,
    `v = √[2(9.81)(${v.h})(${v.A - v.B})/${v.A + v.B + v.M / 2}] = ${say(r.v)} m/s. The acceleration is ${g(r.a)} m/s².`,
    `The rope pulls with ${g(r.Ta)} N on the heavier side and ${g(r.Tb)} N on the other. The difference turns the pulley.`,
  ],

  refs: ['Physics: rotation of a pulley, conservation of energy'],

  // Hand-solved: 196.2/120 = 1.635; √(2 × 1.635 × 3) = 3.13.
  reference_instance: { vars: { A: 60, B: 40, M: 40, h: 3 }, answers: ['3.13'] },

  status: 'verified',
  bank_version: null,
};
