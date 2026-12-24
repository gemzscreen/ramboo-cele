// MSTE-QS-PIPEBED-001 — sand around a drain pipe: loose sand to order.
// Single item. Original scenario and wording (ROADMAP §3).
import { pipeBedding } from '../../../js/models/pipeBedding.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PIPEBED-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Sand around a drain pipe: loose sand to order',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 40, max: 200, step: 10, unit: 'm' },
    B: { min: 0.9, max: 1.6, step: 0.1, unit: 'm' },
    u: { min: 0.1, max: 0.2, step: 0.05, unit: 'm' },
    o: { min: 0.15, max: 0.3, step: 0.05, unit: 'm' },
    D: { min: 300, max: 700, step: 50, unit: 'mm' },
    s: { min: 10, max: 25, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the trench gives room on both sides', test: (v) => v.B >= v.D / 1000 + 0.4 && v.B <= v.D / 1000 + 0.8 },
  ],

  stem: 'A drain pipe with an outside diameter of {D} mm lies in a trench {L} m long and {B} m wide with vertical sides. Compacted sand fills the trench from {u} m below the pipe to {o} m above it. To get 1 m³ of compacted sand, {s}% more loose sand must be ordered.',

  figure: null,
  model: pipeBedding,
  live: null,

  items: [
    {
      ask: 'How much loose sand must be ordered?',
      pick: 'Vl', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutPipe', value: (v, r) => v.L * v.B * (v.u + v.o + v.D / 1000) * (1 + v.s / 100) },
        { name: 'compacted', value: (v, r) => r.V },
        { name: 'squarePipe', value: (v, r) => v.L * (v.B * (v.u + v.o + v.D / 1000) - (v.D / 1000) ** 2) * (1 + v.s / 100) },
        { name: 'leftOutBeside', value: (v, r) => v.L * v.B * (v.u + v.o) * (1 + v.s / 100) },
        { name: 'lessInstead', value: (v, r) => r.V * (1 - v.s / 100) },
        { name: 'wholeDiameter', value: (v, r) => v.L * (v.B * (v.u + v.o + v.D / 1000) - Math.PI * (v.D / 1000) ** 2) * (1 + v.s / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vl) >= 0.02 * r.Vl,
    },
  ],

  solution: (v, r) => [
    `The sand zone is ${v.u} + ${v.D / 1000} + ${v.o} = ${g(v.u + v.o + v.D / 1000)} m high and ${v.B} m wide: ${g(v.B * (v.u + v.o + v.D / 1000))} m².`,
    `The pipe takes (π/4)(${v.D / 1000})² = ${g((Math.PI * v.D * v.D) / 4e6)} m² of it. Left for sand: ${g(r.A)} m².`,
    `${g(r.A)}(${v.L}) = ${g(r.V)} m³ compacted, and ${g(r.V)}(${g(1 + v.s / 100)}) = ${say(r.Vl)} m³ loose.`,
  ],

  refs: ['Quantity surveying: trenches and pipe bedding'],

  // Hand-solved: 0.674336(120)(1.15) = 93.06 m3.
  reference_instance: { vars: { L: 120, B: 1, u: 0.1, o: 0.3, D: 400, s: 15 }, answers: ['93.1'] },

  status: 'verified',
  bank_version: null,
};
