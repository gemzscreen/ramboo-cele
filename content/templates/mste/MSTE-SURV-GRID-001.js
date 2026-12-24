// MSTE-SURV-GRID-001 — distance on high ground and on the map grid: how much they differ.
// Single item. Original scenario and wording (ROADMAP §3).
import { gridDistance } from '../../../js/models/gridDistance.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-GRID-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Distance on high ground and on the map grid: how much they differ',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 1500, max: 5000, step: 100, unit: 'm' },
    h: { min: 800, max: 2200, step: 50, unit: 'm' },
    k: { min: 0.99995, max: 1, step: 0.00001, unit: '' },
  },
  constraints: [
    { rule: 'both corrections count', test: (v) => 1 - v.k >= 0.00002 },
  ],

  stem: 'A surveyor in the mountains measures a level distance of {D} m on the ground, {h} m above the reference surface of the map. At this place the map grid has a scale factor of {k}. Take the radius of the earth as 6 371 000 m.',

  figure: null,
  model: gridDistance,
  live: null,

  items: [
    {
      ask: 'By how much is the distance on the map grid shorter than the distance on the ground?',
      pick: 'c', unit: 'm', sig: 3,
      distractors: [
        { name: 'heightOnly', value: (v, r) => v.D * (1 - r.e) },
        { name: 'scaleOnly', value: (v, r) => v.D * (1 - v.k) },
        { name: 'subtracted', value: (v, r) => v.D * Math.abs(v.k - r.e) },
        { name: 'doubledHeight', value: (v, r) => v.D * (2 * (1 - r.e) + 1 - v.k) },
        { name: 'halfHeight', value: (v, r) => v.D * ((1 - r.e) / 2 + 1 - v.k) },
        { name: 'usedDiameter', value: (v, r) => r.c / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.02 * r.c,
    },
  ],

  solution: (v, r) => [
    `Down to the reference surface: 6 371 000/(6 371 000 + ${v.h}) = ${r.e.toFixed(6)}.`,
    `Both factors together: ${r.e.toFixed(6)}(${v.k}) = ${(r.e * v.k).toFixed(6)}.`,
    `Difference: ${v.D}(1 − ${(r.e * v.k).toFixed(6)}) = ${say(r.c)} m. Over the length of a road project this is far more than the error of the instrument, so ground and grid distances must never be mixed.`,
  ],

  refs: ['Surveying: scale factor and elevation factor'],

  // Hand-solved: 0.999.
  reference_instance: { vars: { D: 2000, h: 1500, k: 0.99995 }, answers: ['0.571'] },

  status: 'verified',
  bank_version: null,
};
