// MSTE-MAT-TIMBER-001 — moisture content of a timber sample.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { woodMoisture } from '../../../js/models/woodMoisture.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);

export default {
  id: 'MSTE-MAT-TIMBER-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Moisture content of wood from wet and oven-dry mass',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m1: { min: 300, max: 700, step: 5, unit: 'g' },
    m0: { min: 250, max: 560, step: 5, unit: 'g' },
  },
  constraints: [
    { rule: 'moisture content between 12% and 60%', test: (v) => { const k = (v.m1 - v.m0) / v.m0; return k >= 0.12 && k <= 0.6; } },
  ],

  stem: 'A block cut from a delivered piece of lumber has a mass of {m1} g. After it is dried in an oven to constant mass it weighs {m0} g.',

  figure: null,
  model: woodMoisture,
  live: null,

  items: [
    {
      ask: 'Determine the moisture content of the lumber as delivered.',
      pick: 'mc', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByWetMass', value: (v, r) => r.wetBasis },
        { name: 'gaveDryShare', value: (v, r) => (100 * v.m0) / v.m1 },
        { name: 'gaveMassRatio', value: (v, r) => (100 * v.m1) / v.m0 },
        { name: 'gaveGramsOfWater', value: (v, r) => r.water },
        { name: 'averagedTheMasses', value: (v, r) => (200 * r.water) / (v.m0 + v.m1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Water driven off: ${v.m1} − ${v.m0} = ${r.water} g.`,
    `For wood, as for soil, moisture content is based on the oven-dry mass: ${r.water}/${v.m0} × 100 = ${f(r.mc)}%.`,
    `Dividing by the wet mass would give ${f(r.wetBasis)}%, which understates the moisture.`,
  ],

  refs: ['Materials: moisture content of wood = (wet mass − oven-dry mass)/oven-dry mass'],

  // Hand-solved: 120/400 = 30.0%.
  reference_instance: { vars: { m1: 520, m0: 400 }, answers: ['30.0'] },

  status: 'verified',
  bank_version: null,
};
