// MSTE-PHYS-RIVER-001 — boat that crosses a river to the point straight across: time.
// Single item. Original scenario and wording (ROADMAP §3).
import { riverCrossing } from '../../../js/models/riverCrossing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-RIVER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Boat that crosses a river to the point straight across: time',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    v: { min: 3, max: 6, step: 0.2, unit: 'm/s' },
    c: { min: 1, max: 3, step: 0.2, unit: 'm/s' },
    B: { min: 80, max: 400, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'the current is 40 to 85% of the speed of the boat', test: (v) => v.c >= 0.4 * v.v && v.c <= 0.85 * v.v },
  ],

  stem: 'A work boat moves at {v} m/s in still water. A river {B} m wide flows at {c} m/s along its whole width. The boat must take workers from one bank to the point straight across on the other bank, and it goes there in a straight line.',

  figure: null,
  model: riverCrossing,
  live: null,

  items: [
    {
      ask: 'How long does the crossing take?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutCurrent', value: (v, r) => v.B / v.v },
        { name: 'addedSquares', value: (v, r) => v.B / Math.sqrt(v.v * v.v + v.c * v.c) },
        { name: 'subtractedSpeeds', value: (v, r) => v.B / (v.v - v.c) },
        { name: 'addedSpeeds', value: (v, r) => v.B / (v.v + v.c) },
        { name: 'usedCurrent', value: (v, r) => v.B / v.c },
        { name: 'multipliedByFactor', value: (v, r) => (v.B * r.u) / (v.v * v.v) },
        { name: 'usedMeanSpeed', value: (v, r) => (2 * v.B) / (v.v + v.c) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.05 * Math.abs(r.t),
    },
  ],

  solution: (v, r) => [
    `The boat must point upstream so that part of its own speed cancels the current. Its speed, ${v.v} m/s, is the long side of a right triangle with the current, ${v.c} m/s.`,
    `Speed straight across: √(${v.v}² − ${v.c}²) = ${g(r.u)} m/s.`,
    `Time: ${v.B}/${g(r.u)} = ${say(r.t)} s. The boat points ${g(r.q)}° upstream of the straight line.`,
  ],

  refs: ['Physics: relative velocity'],

  // Hand-solved: 200/4 = 50.
  reference_instance: { vars: { v: 5, c: 3, B: 200 }, answers: ['50.0'] },

  status: 'verified',
  bank_version: null,
};
