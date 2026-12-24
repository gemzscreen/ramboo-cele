// MSTE-PHYS-CHIMNEY-001 — chimney of a brick kiln: draft from the hot gas.
// Single item. Original scenario and wording (ROADMAP §3).
import { chimneyDraft } from '../../../js/models/chimneyDraft.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CHIMNEY-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Chimney of a brick kiln: draft from the hot gas',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 5, max: 30, step: 1, unit: 'm' },
    a: { min: 22, max: 36, step: 1, unit: '°C' },
    b: { min: 100, max: 280, step: 10, unit: '°C' },
  },
  constraints: [
  ],

  stem: 'The chimney of a brick kiln is {h} m high. The air outside is at {a}°C, and the gas in the chimney has a mean temperature of {b}°C. Treat both as dry air at a pressure of 101.3 kPa, with p = ρRT, R = 287 J/(kg·K) and 0°C = 273 K. Use g = 9.81 m/s².',

  figure: null,
  model: chimneyDraft,
  live: null,

  items: [
    {
      ask: 'The damper at the foot of the chimney is closed, and the top is open. What is the draft, that is, the difference in pressure between the outside air and the hot gas at the foot?',
      pick: 'p', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'outsideAir', value: (v, r) => 9.81 * v.h * r.ro },
        { name: 'insideGas', value: (v, r) => 9.81 * v.h * r.ri },
        { name: 'gasAsBase', value: (v, r) => (9.81 * v.h * r.ri * (v.b - v.a)) / (v.b + 273) },
        { name: 'hotAsBase', value: (v, r) => (9.81 * v.h * r.ro * (v.b - v.a)) / (v.a + 273) },
        { name: 'celsius', value: (v, r) => 9.81 * v.h * r.ro * (1 - v.a / v.b) },
        { name: 'half', value: (v, r) => r.p / 2 },
        { name: 'sum', value: (v, r) => 9.81 * v.h * (r.ro + r.ri) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
  ],

  solution: (v, r) => [
    `Outside: ρ = p/(RT) = 101 300/[287(${v.a} + 273)] = ${g(r.ro)} kg/m³.`,
    `Inside: ρ = 101 300/[287(${v.b} + 273)] = ${g(r.ri)} kg/m³. The hot gas is lighter.`,
    `The column of ${v.h} m weighs less inside than outside: (${g(r.ro)} − ${g(r.ri)})(9.81)(${v.h}) = ${say(r.p)} Pa. A higher chimney or a hotter gas draws better.`,
  ],

  refs: ['Physics: gas law, pressure of a column of fluid'],

  // Hand-solved: 30 and 150 degrees: 1.164895 and 0.834429; 0.330466(9.81)(12) = 38.902.
  reference_instance: { vars: { h: 12, a: 30, b: 150 }, answers: ['38.9'] },

  status: 'verified',
  bank_version: null,
};
