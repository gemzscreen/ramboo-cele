// MSTE-MAT-VOIDS-001 — voids between the stones of a coarse aggregate.
// Single item. Original scenario and wording (ROADMAP §3).
import { stoneVoids } from '../../../js/models/stoneVoids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-VOIDS-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Voids between the stones of a coarse aggregate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m1: { min: 2.4, max: 4.8, step: 0.1, unit: 'kg' },
    m2: { min: 16.6, max: 21.6, step: 0.1, unit: 'kg' },
    V: { min: 9.3, max: 10, step: 0.1, unit: 'L' },
    G: { min: 2.55, max: 2.75, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the voids are 34 to 46%', test: (v) => { const e = 1 - (v.m2 - v.m1) / v.G / v.V; return e >= 0.34 && e <= 0.46; } },
  ],

  stem: 'A steel measure holds {V} L and has a mass of {m1} kg when it is empty. Filled with dry crushed stone, rodded in layers and struck off level, it has a mass of {m2} kg. The bulk specific gravity of the dry stone is {G}. Water has a density of 1000 kg/m³.',

  figure: null,
  model: stoneVoids,
  live: null,

  items: [
    {
      ask: 'What percentage of the measure is voids between the stones?',
      pick: 'e', unit: '%', sig: 3,
      distractors: [
        { name: 'stones', value: (v, r) => 100 - r.e },
        { name: 'leftOutMeasure', value: (v, r) => 100 * (1 - v.m2 / v.G / v.V) },
        { name: 'voidRatio', value: (v, r) => (100 * r.e) / (100 - r.e) },
        { name: 'leftOutGravity', value: (v, r) => Math.abs(100 * (1 - (v.m2 - v.m1) / v.V)) },
        { name: 'perGravity', value: (v, r) => 100 / v.G },
        { name: 'halfOnly', value: (v, r) => r.e / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
  ],

  solution: (v, r) => [
    `Bulk density: (${v.m2} − ${v.m1})/${v.V} = ${g(r.d / 1000)} kg/L.`,
    `The stones themselves fill ${g(v.m2 - v.m1)}/${v.G} = ${g(r.s)} L.`,
    `Voids: (${v.V} − ${g(r.s)})/${v.V} = ${say(r.e)}%. The mortar of the concrete must fill these voids and a little more.`,
  ],

  refs: ['Materials: bulk density and voids in aggregate'],

  // Hand-solved: 4/10 = 40%.
  reference_instance: { vars: { m1: 4, m2: 19, V: 10, G: 2.6 }, answers: ['42.3'] },

  status: 'verified',
  bank_version: null,
};
