// MSTE-HWY-VOIDS-001 — air voids in a pavement core.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { coreCompaction } from '../../../js/models/coreCompaction.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-VOIDS-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'Pavement core weighed in air and water: bulk density and air voids',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Wa: { min: 1150, max: 1300, step: 5, unit: 'g' },
    Ww: { min: 640, max: 760, step: 5, unit: 'g' },
    Gmm: { min: 2.42, max: 2.54, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'air voids between 3% and 9%', test: (v) => { const G = v.Wa / (v.Wa - v.Ww); const x = 100 * (1 - G / v.Gmm); return x >= 3 && x <= 9; } },
  ],

  stem: 'A core cut from a new asphalt pavement has a mass of {Wa} g in air and {Ww} g when weighed under water. The core takes in no water. The maximum theoretical specific gravity of the mix, with no air in it, is {Gmm}.',

  figure: null,
  model: coreCompaction,
  live: null,

  items: [
    {
      ask: 'Determine the air voids in the pavement.',
      pick: 'air', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByBulkGravity', value: (v, r) => 100 * (v.Gmm / r.Gmb - 1) },
        { name: 'gaveDegreeOfCompaction', value: (v, r) => 100 - r.air },
        { name: 'gaveGravityDifference', value: (v, r) => 100 * (v.Gmm - r.Gmb) },
        { name: 'dividedByMassInWater', value: (v, r) => 100 * (1 - v.Wa / v.Ww / v.Gmm) },
        { name: 'dividedBySumOfGravities', value: (v, r) => (100 * (v.Gmm - r.Gmb)) / (v.Gmm + r.Gmb) },
      ],
    },
  ],

  solution: (v, r) => [
    `Buoyancy gives the volume of the core: ${v.Wa} − ${v.Ww} = ${v.Wa - v.Ww} cm³.`,
    `Bulk specific gravity: ${v.Wa}/${v.Wa - v.Ww} = ${g(r.Gmb)}.`,
    `Air voids: (1 − ${g(r.Gmb)}/${v.Gmm}) × 100 = ${f(r.air)}%. The core is ${f(100 - r.air)}% as dense as the mix without air.`,
  ],

  refs: ['Asphalt pavement: Gmb = Wa/(Wa − Ww), air voids = (1 − Gmb/Gmm) × 100'],

  // Hand-solved: 1200/510 = 2.35294; 1 - 2.35294/2.48 = 5.123%.
  reference_instance: { vars: { Wa: 1200, Ww: 690, Gmm: 2.48 }, answers: ['5.12'] },

  status: 'verified',
  bank_version: null,
};
