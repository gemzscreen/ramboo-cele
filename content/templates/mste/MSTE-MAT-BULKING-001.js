// MSTE-MAT-BULKING-001 — damp sand that takes more room: volume to measure for a batch.
// Single item. Original scenario and wording (ROADMAP §3).
import { bulkedSand } from '../../../js/models/bulkedSand.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-BULKING-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Damp sand that takes more room: volume to measure for a batch',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 180, max: 260, step: 5, unit: 'mm' },
    h: { min: 140, max: 230, step: 5, unit: 'mm' },
    V: { min: 50, max: 90, step: 2, unit: 'L' },
  },
  constraints: [
    { rule: 'a bulking that is seen on site', test: (v) => v.H >= 1.08 * v.h && v.H <= 1.36 * v.h },
  ],

  stem: 'Damp sand takes more room than dry sand, because water films hold the grains apart. To see how much, damp sand is put loosely in a jar with straight sides, {H} mm deep. The jar is flooded and stirred, and the sand settles to {h} mm. Dry sand would fill the same depth. A concrete mix is measured by volume and needs {V} L of dry sand for each batch.',

  figure: null,
  model: bulkedSand,
  live: null,

  items: [
    {
      ask: 'How much of the damp sand must be measured for a batch?',
      pick: 'W', unit: 'L', sig: 3,
      distractors: [
        { name: 'ofTheDampDepth', value: (v, r) => v.V * (1 + (v.H - v.h) / v.H) },
        { name: 'inverted', value: (v, r) => (v.V * v.h) / v.H },
        { name: 'noBulking', value: (v, r) => v.V },
        { name: 'subtracted', value: (v, r) => v.V * (1 - (v.H - v.h) / v.h) },
        { name: 'twice', value: (v, r) => v.V * (1 + (2 * (v.H - v.h)) / v.h) },
        { name: 'squared', value: (v, r) => v.V * (v.H / v.h) ** 2 },
        { name: 'half', value: (v, r) => v.V * (1 + (v.H - v.h) / (2 * v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `The damp sand takes ${v.H}/${v.h} = ${g(r.k)} times the room of the same sand when dry. Its bulking is ${g(100 * (r.k - 1))}%.`,
    `Measure ${v.V}(${g(r.k)}) = ${say(r.W)} L. With only ${v.V} L the mix would have too little sand. The water in the sand must also be taken off the mixing water.`,
  ],

  refs: ['Concrete materials: bulking of sand'],

  // Hand-solved: 60(240/200) = 72.
  reference_instance: { vars: { H: 240, h: 200, V: 60 }, answers: ['72.0'] },

  status: 'verified',
  bank_version: null,
};
