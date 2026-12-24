// MSTE-TRANS-BERTHS-001 — port with several berths: share of the year in which they are taken.
// Single item. Original scenario and wording (ROADMAP §3).
import { berthUse } from '../../../js/models/berthUse.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-BERTHS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Port with several berths: share of the year in which they are taken',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 200, max: 700, step: 20, unit: 'ships' },
    c: { min: 3000, max: 8000, step: 500, unit: 't' },
    g: { min: 2, max: 3, step: 1, unit: 'cranes' },
    r: { min: 80, max: 160, step: 10, unit: 't/h' },
    a: { min: 3, max: 6, step: 1, unit: 'h' },
    b: { min: 2, max: 4, step: 1, unit: 'berths' },
    o: { min: 7200, max: 8400, step: 300, unit: 'h' },
  },
  constraints: [
    { rule: 'the berths are 35 to 80% taken', test: (v) => { let r; try { r = berthUse(v); } catch { return false; } return r.u >= 35 && r.u <= 80; } },
  ],

  stem: 'A port has {b} berths, and any ship can use any of them. In a year {N} ships call, and each one unloads {c} t. At each ship {g} cranes work together, and each crane moves {r} t per hour. Tying up and leaving takes {a} h more for each ship. The port works {o} hours a year.',

  figure: null,
  model: berthUse,
  live: null,

  items: [
    {
      ask: 'On average, what percentage of the available berth hours is used?',
      pick: 'u', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutMoves', value: (v, r) => (100 * v.N * (r.s - v.a)) / (v.b * v.o) },
        { name: 'oneBerth', value: (v, r) => r.u * v.b },
        { name: 'wholeYear', value: (v, r) => (100 * v.N * r.s) / (v.b * 8760) * 0.9 },
        { name: 'oneCrane', value: (v, r) => (100 * v.N * (v.c / v.r + v.a)) / (v.b * v.o) },
        { name: 'movesTwice', value: (v, r) => (100 * v.N * (r.s + v.a)) / (v.b * v.o) },
        { name: 'stillFree', value: (v, r) => 100 - r.u },
        { name: 'halfOnly', value: (v, r) => r.u / 2 },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
  ],

  solution: (v, r) => [
    `One ship takes ${v.c}/[${v.g}(${v.r})] + ${v.a} = ${g(r.s)} h.`,
    `All ships together need ${v.N}(${g(r.s)}) = ${g(v.N * r.s)} hours of a berth. The port offers ${v.b}(${v.o}) = ${v.b * v.o}.`,
    `${g(v.N * r.s)}/${v.b * v.o} = ${say(r.u)}%. Ships do not arrive evenly, so long lines form outside well before the berths are always taken.`,
  ],

  refs: ['Transportation: ports, berth occupancy'],

  // Hand-solved: 87.5%.
  reference_instance: { vars: { N: 400, c: 6000, g: 2, r: 100, a: 5, b: 3, o: 7800 }, answers: ['59.8'] },

  status: 'verified',
  bank_version: null,
};
