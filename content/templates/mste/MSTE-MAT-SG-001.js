// MSTE-MAT-SG-001 — specific gravity of gravel by weighing in water.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gravelGravity } from '../../../js/models/gravelGravity.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-MAT-SG-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Specific gravity of coarse aggregate from dry, surface-dry and submerged weighings',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 1950, max: 2050, step: 10, unit: 'g' },
    B: { min: 2000, max: 2130, step: 10, unit: 'g' },
    C: { min: 1200, max: 1350, step: 10, unit: 'g' },
  },
  constraints: [
    { rule: 'absorption between 2.2% and 4%, a porous gravel', test: (v) => { const x = (100 * (v.B - v.A)) / v.A; return x >= 2.2 && x <= 4; } },
    { rule: 'bulk specific gravity between 2.35 and 2.65', test: (v) => { const x = v.A / (v.B - v.C); return x >= 2.35 && x <= 2.65; } },
  ],

  stem: 'A gravel sample is soaked for a day, wiped to the saturated surface-dry condition and found to have a mass of {B} g. Weighed under water it reads {C} g. After drying in an oven its mass is {A} g.',

  figure: null,
  model: gravelGravity,
  live: null,

  items: [
    {
      ask: 'Determine the bulk specific gravity of the gravel on the oven-dry basis.',
      pick: 'Gd', unit: '', sig: 3,
      distractors: [
        { name: 'usedSurfaceDryMass', value: (v, r) => v.B / (v.B - v.C) },
        { name: 'gaveTheApparentValue', value: (v, r) => v.A / (v.A - v.C) },
        { name: 'dividedByTheMassInWater', value: (v, r) => v.A / v.C },
        { name: 'invertedTheRatio', value: (v, r) => (v.B - v.C) / v.A },
        { name: 'usedMassInWaterOnTop', value: (v, r) => v.C / (v.B - v.C) },
      ],
    },
  ],

  solution: (v, r) => [
    `The surface-dry sample loses ${v.B} − ${v.C} = ${v.B - v.C} g in water. This is the mass of water with the same volume as the gravel, pores included.`,
    `Bulk specific gravity, oven-dry = ${v.A}/${v.B - v.C} = ${f(r.Gd)}.`,
    `For comparison, the surface-dry value is ${v.B}/${v.B - v.C} = ${g(r.Gs)}, and the apparent value, with the pores left out, is ${v.A}/(${v.A} − ${v.C}) = ${g(r.Ga)}.`,
  ],

  refs: ['Specific gravity of coarse aggregate: A/(B − C) oven-dry, B/(B − C) surface-dry, A/(A − C) apparent'],

  // Hand-solved: 2000/(2060 - 1260) = 2.5.
  reference_instance: { vars: { A: 2000, B: 2060, C: 1260 }, answers: ['2.50'] },

  status: 'verified',
  bank_version: null,
};
