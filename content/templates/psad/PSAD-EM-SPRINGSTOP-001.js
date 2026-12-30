// PSAD-EM-SPRINGSTOP-001 — block that slides down an incline onto a spring: speed, shortening, spring force.
// Situation. Original scenario and wording (ROADMAP §3).
import { springStop } from '../../../js/models/springStop.js';
import { figSpringStop } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-SPRINGSTOP-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Block that slides down an incline onto a spring: speed, shortening, spring force',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 40, max: 300, step: 10, unit: 'kg' },
    a: { min: 20, max: 40, step: 1, unit: '°' },
    u: { min: 0.1, max: 0.3, step: 0.05, unit: '' },
    d: { min: 1.5, max: 5, step: 0.5, unit: 'm' },
    k: { min: 8, max: 60, step: 2, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the block starts to slide, and the spring gets 0.1 to 0.5 m shorter', test: (v) => Math.tan((v.a * Math.PI) / 180) >= v.u + 0.12 && springStop(v).x >= 0.1 && springStop(v).x <= 0.5 },
  ],

  stem: 'A block of {m} kg starts from rest on an incline of {a}° and slides {d} m until it touches a spring that lies along the incline. The coefficient of kinetic friction is {u}, and the spring has a stiffness of {k} kN/m. The mass of the spring may be neglected. Use g = 9.81 m/s².',

  figure: figSpringStop,
  model: springStop,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the block when it touches the spring.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => Math.sqrt(2 * 9.81 * v.d * Math.sin((v.a * Math.PI) / 180)) },
        { name: 'usedFreeFall', value: (v, r) => Math.sqrt(2 * 9.81 * v.d) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt((r.F * v.d) / v.m) },
        { name: 'addedFriction', value: (v, r) => Math.sqrt(2 * 9.81 * v.d * (Math.sin((v.a * Math.PI) / 180) + v.u * Math.cos((v.a * Math.PI) / 180))) },
        { name: 'gaveAcceleration', value: (v, r) => r.acc },
        { name: 'leftOutCosine', value: (v, r) => Math.sqrt(2 * 9.81 * v.d * Math.max(0.01, Math.sin((v.a * Math.PI) / 180) - v.u)) },
      ],
      valid: (x, v, r) => x > 0.3 && Math.abs(x - r.v) >= 0.05 * r.v,
    },
    {
      ask: 'By how much does the spring get shorter when the block first stops?',
      pick: 'mm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutWorkOnSpring', value: (v, r) => 1000 * Math.sqrt((r.F * v.d) / (500 * v.k)) },
        { name: 'usedStaticLoad', value: (v, r) => r.F / v.k },
        { name: 'leftOutFriction', value: (v, r) => (1000 * (v.m * 9.81 * Math.sin((v.a * Math.PI) / 180) + Math.sqrt((v.m * 9.81 * Math.sin((v.a * Math.PI) / 180)) ** 2 + 2000 * v.k * v.m * 9.81 * Math.sin((v.a * Math.PI) / 180) * v.d))) / (1000 * v.k) },
        { name: 'leftOutHalf', value: (v, r) => (1000 * (r.F + Math.sqrt(r.F ** 2 + 4000 * v.k * r.F * v.d))) / (2000 * v.k) },
        { name: 'doubledStaticLoad', value: (v, r) => (2 * r.F) / v.k },
        { name: 'usedVerticalDrop', value: (v, r) => 1000 * Math.sqrt((v.m * 9.81 * v.d) / (500 * v.k)) },
      ],
      valid: (x, v, r) => x > 5 && Math.abs(x - r.mm) >= 0.05 * r.mm,
    },
    {
      ask: 'Determine the greatest force in the spring.',
      pick: 'S', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveDrivingForce', value: (v, r) => r.F / 1000 },
        { name: 'tookHalf', value: (v, r) => r.S / 2 },
        { name: 'leftOutWorkOnSpring', value: (v, r) => v.k * Math.sqrt((r.F * v.d) / (500 * v.k)) },
        { name: 'gaveWeight', value: (v, r) => (v.m * 9.81) / 1000 },
        { name: 'subtractedDrivingForce', value: (v, r) => r.S - r.F / 1000 },
        { name: 'addedWeight', value: (v, r) => r.S + (v.m * 9.81) / 1000 },
      ],
      valid: (x, v, r) => x > 0.05 && Math.abs(x - r.S) >= 0.05 * r.S,
    },
  ],

  solution: (v, r) => [
    `Force along the incline: ${v.m}(9.81)(sin ${v.a}° − ${v.u} cos ${v.a}°) = ${g(r.F)} N.`,
    `Speed at the spring: ½mv² = Fd, so v = √[2(${g(r.F)})(${v.d})/${v.m}] = ${say(r.v)} m/s.`,
    `The force still acts while the spring gets shorter by x: ½kx² = F(d + x), or ${500 * v.k}x² − ${g(r.F)}x − ${g(r.F * v.d)} = 0. So x = ${g(r.x)} m = ${say(r.mm)} mm.`,
    `Greatest spring force: kx = ${v.k}(${g(r.x)}) = ${say(r.S)} kN. The block is at rest for a moment, but the forces are not balanced, so it is pushed back.`,
  ],

  refs: ['Engineering mechanics: work and energy with friction and a spring'],

  // Hand-solved: F = 160.3 N; √(2 × 160.3 × 3/50) = 4.39; 10,000x² − 160.3x − 480.9 = 0, x = 0.227 m; 4.55 kN.
  reference_instance: { vars: { m: 50, a: 30, u: 0.2, d: 3, k: 20 }, answers: ['4.39', '227', '4.55'] },

  status: 'verified',
  bank_version: null,
};
