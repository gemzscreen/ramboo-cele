// MSTE-PHYS-BEDCRATE-001 — truck that brakes downhill: shortest stop without a sliding crate.
// Single item. Original scenario and wording (ROADMAP §3).
import { brakeOnGrade } from '../../../js/models/brakeOnGrade.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-BEDCRATE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Truck that brakes downhill: shortest stop without a sliding crate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 40, max: 80, step: 5, unit: 'km/h' },
    G: { min: 3, max: 10, step: 1, unit: '%' },
    mu: { min: 0.25, max: 0.5, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the friction is well above the grade', test: (v) => v.mu - v.G / 100 >= 0.15 },
  ],

  stem: 'A truck goes down a grade of {G}% at {V} km/h with a crate on its flat bed. The crate is not tied, and the coefficient of static friction between the crate and the bed is {mu}. The crate is too low to tip over. The driver brakes with a constant deceleration. Use g = 9.81 m/s².',

  figure: null,
  model: brakeOnGrade,
  live: null,

  items: [
    {
      ask: 'In what shortest distance, measured along the road from the start of braking, can the truck stop if the crate must not slide?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutGrade', value: (v, r) => (r.v * r.v) / (2 * 9.81 * v.mu) },
        { name: 'addedGrade', value: (v, r) => (r.v * r.v) / (2 * 9.81 * (v.mu + v.G / 100)) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.d },
        { name: 'usedGradeAsAngle', value: (v, r) => (r.v * r.v) / (2 * 9.81 * (v.mu * Math.cos((v.G * Math.PI) / 180) - Math.sin((v.G * Math.PI) / 180))) },
        { name: 'usedFourTimes', value: (v, r) => r.d / 2 },
        { name: 'leftOutHalfAndGrade', value: (v, r) => (r.v * r.v) / (9.81 * v.mu) },
        { name: 'addedOneSecond', value: (v, r) => r.d + r.v },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.05 * Math.abs(r.d),
    },
  ],

  solution: (v, r) => [
    `Speed: ${v.V}/3.6 = ${g(r.v)} m/s. The angle of the grade has tan θ = ${v.G / 100}.`,
    `Friction must hold the crate against gravity and slow it down: μmg cos θ − mg sin θ = ma, so a = 9.81(${v.mu} − ${v.G / 100})cos θ = ${g(r.a)} m/s².`,
    `d = v²/(2a) = ${g(r.v)}²/(2 × ${g(r.a)}) = ${say(r.d)} m.`,
  ],

  refs: ['Dynamics: friction and uniform deceleration'],

  // Hand-solved: 277.78/6.8584 = 40.5.
  reference_instance: { vars: { V: 60, G: 5, mu: 0.4 }, answers: ['40.5'] },

  status: 'verified',
  bank_version: null,
};
