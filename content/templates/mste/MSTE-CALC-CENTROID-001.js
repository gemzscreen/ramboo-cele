// MSTE-CALC-CENTROID-001 — height of the centroid of the area under a power curve.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { powerCentroid } from '../../../js/models/powerCentroid.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CENTROID-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Height of the centroid of the area under a power curve',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 3, max: 12, step: 0.5, unit: 'm' },
    h: { min: 2, max: 8, step: 0.5, unit: 'm' },
    n: { min: 2, max: 4, step: 1, unit: '' },
  },
  constraints: [
  ],

  stem: 'A steel plate has a level bottom edge {b} m long. Its top edge follows y = {h}(x/{b})<sup>{n}</sup>, with x and y in meters, from a point at the left end to a height of {h} m at the right end.',

  figure: null,
  model: powerCentroid,
  live: null,

  items: [
    {
      ask: 'How high above the bottom edge is the centroid of the plate?',
      pick: 'yc', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutHalfOfStrip', value: (v, r) => 2 * r.yc },
        { name: 'usedTriangle', value: (v, r) => v.h / 3 },
        { name: 'usedHalfHeight', value: (v, r) => v.h / 2 },
        { name: 'usedMeanHeight', value: (v, r) => v.h / (v.n + 1) },
        { name: 'usedHalfOfMeanHeight', value: (v, r) => v.h / (2 * (v.n + 1)) },
        { name: 'dividedByRectangle', value: (v, r) => v.h / (4 * v.n + 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Area: ∫y dx = ${v.b}(${v.h})/(${v.n} + 1) = ${g(r.A)} m².`,
    `An upright strip has its own centroid at y/2, so the moment about the bottom edge is ∫½y² dx = ${v.b}(${v.h})²/[2(2 × ${v.n} + 1)] = ${g(r.A * r.yc)} m³.`,
    `Centroid: ${g(r.A * r.yc)}/${g(r.A)} = ${say(r.yc)} m.`,
  ],

  refs: ['Integral calculus: centroid of a plane area'],

  // Hand-solved: 8 m²; 6(16)/[2(5)] = 9.6; 9.6/8 = 1.20.
  reference_instance: { vars: { b: 6, h: 4, n: 2 }, answers: ['1.20'] },

  status: 'verified',
  bank_version: null,
};
