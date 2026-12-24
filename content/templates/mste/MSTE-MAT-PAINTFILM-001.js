// MSTE-MAT-PAINTFILM-001 — rust protection of a steel bridge: liters of paint from the dry film.
// Single item. Original scenario and wording (ROADMAP §3).
import { paintFilm } from '../../../js/models/paintFilm.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-PAINTFILM-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Rust protection of a steel bridge: liters of paint from the dry film',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 200, max: 1500, step: 50, unit: 'm²' },
    d: { min: 75, max: 200, step: 25, unit: 'µm' },
    s: { min: 45, max: 75, step: 5, unit: '%' },
    w: { min: 15, max: 40, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the wet film does not run', test: (v) => (100 * v.d) / v.s <= 350 },
    { rule: 'the solids and the part used differ', test: (v) => v.s !== 100 - v.w },
  ],

  stem: 'The steel of a footbridge has a surface of {A} m². It gets one coat of epoxy paint that must be {d} µm thick when it is dry. Solids make up {s}% of the volume of the wet paint, and the rest dries off. With spraying in the open, {w}% of the paint is lost in the wind and in the cans.',

  figure: null,
  model: paintFilm,
  live: null,

  items: [
    {
      ask: 'How many liters of paint are needed?',
      pick: 'V', unit: 'L', sig: 3,
      distractors: [
        { name: 'dryVolume', value: (v, r) => r.dry },
        { name: 'noLoss', value: (v, r) => r.wet },
        { name: 'addedLoss', value: (v, r) => r.wet * (1 + v.w / 100) },
        { name: 'noSolids', value: (v, r) => (100 * r.dry) / (100 - v.w) },
        { name: 'multiplied', value: (v, r) => (r.dry * v.s) / 100 },
        { name: 'lossTurned', value: (v, r) => (100 * r.wet) / v.w },
        { name: 'dryingPart', value: (v, r) => (1e4 * r.dry) / ((100 - v.s) * (100 - v.w)) },
        { name: 'subtractedLoss', value: (v, r) => v.s > v.w ? (100 * r.dry) / (v.s - v.w) : 0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The dry film has a volume of ${v.A} m² × ${v.d} µm = ${g(r.dry)} L.`,
    `Only ${v.s}% of the wet paint stays, so ${g(r.dry)}/${v.s / 100} = ${g(r.wet)} L must reach the steel. The wet film is ${g(r.t)} µm thick.`,
    `${100 - v.w}% of the paint reaches the steel: ${g(r.wet)}/${(100 - v.w) / 100} = ${say(r.V)} L.`,
  ],

  refs: ['Construction materials: protective coatings of steel'],

  // Hand-solved: 600 x 0.125 = 75 L; /0.6 = 125; /0.7 = 178.57.
  reference_instance: { vars: { A: 600, d: 125, s: 60, w: 30 }, answers: ['179'] },

  status: 'verified',
  bank_version: null,
};
