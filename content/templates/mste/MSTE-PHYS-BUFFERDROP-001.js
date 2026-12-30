// MSTE-PHYS-BUFFERDROP-001 — hoist cage that falls on a spring buffer: largest compression of the spring.
// Single item. Original scenario and wording (ROADMAP §3).
import { bufferDrop } from '../../../js/models/bufferDrop.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-BUFFERDROP-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Hoist cage that falls on a spring buffer: largest compression of the spring',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 600, max: 2400, step: 100, unit: 'kg' },
    h: { min: 1, max: 6, step: 0.5, unit: 'm' },
    k: { min: 60, max: 400, step: 20, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'a spring that could really be used', test: (v) => { let r; try { r = bufferDrop(v); } catch { return false; } return r.x >= 0.25 && r.x <= 1.2; } },
  ],

  stem: 'The rope of an empty hoist cage breaks. The cage has a mass of {m} kg and falls {h} m before it touches a spring buffer in the pit. The stiffness of the buffer is {k} kN/m. Neglect friction and the mass of the spring.',

  figure: null,
  model: bufferDrop,
  live: null,

  items: [
    {
      ask: 'By how much is the spring pressed together at most?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'weightForgotten', value: (v, r) => Math.sqrt((2 * r.W * v.h) / v.k) },
        { name: 'atRest', value: (v, r) => r.W / v.k },
        { name: 'noHalf', value: (v, r) => (r.W + Math.sqrt(r.W * r.W + 4 * v.k * r.W * v.h)) / (2 * v.k) },
        { name: 'halfEnergy', value: (v, r) => Math.sqrt((r.W * v.h) / v.k) },
        { name: 'minusRoot', value: (v, r) => (Math.sqrt(r.W * r.W + 2 * v.k * r.W * v.h) - r.W) / v.k },
        { name: 'double', value: (v, r) => (2 * r.W + Math.sqrt(4 * r.W * r.W + 8 * v.k * r.W * v.h)) / v.k },
        { name: 'weightTwice', value: (v, r) => r.x + r.W / v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The weight is 9.81(${v.m})/1000 = ${g(r.W)} kN. At the lowest point the cage is at rest, so all lost height is in the spring: W(h + x) = kx²/2.`,
    `${g(v.k / 2)}x² − ${g(r.W)}x − ${g(r.W * v.h)} = 0.`,
    `x = [${g(r.W)} + √(${g(r.W)}² + 2(${v.k})(${g(r.W)})(${v.h}))]/${v.k} = ${say(r.x)} m. The spring then pushes with ${g(r.F)} kN, ${g(r.F / r.W)} times the weight. A buffer is the last safety after the brake on the rails.`,
  ],

  refs: ['Physics: work and energy, springs'],

  // Hand-solved: 1000 kg, 3 m, 150 kN/m: 0.69522.
  reference_instance: { vars: { m: 1000, h: 3, k: 150 }, answers: ['0.695'] },

  status: 'verified',
  bank_version: null,
};
