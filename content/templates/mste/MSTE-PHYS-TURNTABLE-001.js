// MSTE-PHYS-TURNTABLE-001 — person who walks toward the center of a turning platform: new speed.
// Single item. Original scenario and wording (ROADMAP §3).
import { turntable } from '../../../js/models/turntable.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-TURNTABLE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Person who walks toward the center of a turning platform: new speed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 100, max: 400, step: 10, unit: 'kg' },
    R: { min: 1.8, max: 3, step: 0.1, unit: 'm' },
    m: { min: 45, max: 95, step: 5, unit: 'kg' },
    a: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    b: { min: 0.3, max: 1, step: 0.1, unit: 'm' },
    n: { min: 5, max: 14, step: 1, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the person stands near the edge', test: (v) => v.a <= v.R - 0.1 && v.a >= v.R - 0.5 },
    { rule: 'a person can still stand there', test: (v) => ((Math.PI * v.n) / 30) ** 2 * v.a <= 3 },
    { rule: 'the speed changes clearly', test: (v) => { let r; try { r = turntable(v); } catch { return false; } return r.n2 >= 1.25 * v.n; } },
  ],

  stem: 'A round platform in a playground is a solid disk with a mass of {M} kg and a radius of {R} m. A person of {m} kg stands on it {a} m from its center, and both turn freely together at {n} rpm. The person then walks inward and stops {b} m from the center. Treat the person as a point, and neglect friction in the bearing.',

  figure: null,
  model: turntable,
  live: null,

  items: [
    {
      ask: 'How fast does the platform turn then?',
      pick: 'n2', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'sameEnergy', value: (v, r) => v.n * Math.sqrt(r.I1 / r.I2) },
        { name: 'swapped', value: (v, r) => (v.n * r.I2) / r.I1 },
        { name: 'ringPlatform', value: (v, r) => (v.n * (r.I1 + r.I)) / (r.I2 + r.I) },
        { name: 'personGone', value: (v, r) => (v.n * r.I1) / r.I },
        { name: 'distanceNotSquared', value: (v, r) => (v.n * (r.I + v.m * v.a)) / (r.I + v.m * v.b) },
        { name: 'noHalf', value: (v, r) => (v.n * (r.I / 2 + v.m * v.a * v.a)) / (r.I / 2 + v.m * v.b * v.b) },
        { name: 'squared', value: (v, r) => v.n * (r.I1 / r.I2) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n2) >= 0.03 * r.n2,
    },
  ],

  solution: (v, r) => [
    `The platform has I = ½(${v.M})(${v.R})² = ${g(r.I)} kg·m². With the person it is ${g(r.I)} + ${v.m}(${v.a})² = ${g(r.I1)} kg·m² at first, and ${g(r.I)} + ${v.m}(${v.b})² = ${g(r.I2)} kg·m² at the end. No outside torque acts about the axis, so Iω stays the same: n<sub>2</sub> = ${v.n}(${g(r.I1)})/${g(r.I2)} = ${say(r.n2)} rpm. The energy of the motion becomes larger. The extra energy comes from the work of the person, who must push toward the center while walking.`,
  ],

  refs: ['Physics: conservation of angular momentum'],

  // Hand-solved: 160 kg, 2 m: 320; 70 kg at 1.8 and 0.6 m: 546.8 and 345.2; 12 rpm: 19.008.
  reference_instance: { vars: { M: 160, R: 2, m: 70, a: 1.8, b: 0.6, n: 12 }, answers: ['19.0'] },

  status: 'verified',
  bank_version: null,
};
