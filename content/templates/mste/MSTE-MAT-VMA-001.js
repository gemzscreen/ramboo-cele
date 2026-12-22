// MSTE-MAT-VMA-001 — voids in the mineral aggregate of an asphalt mix.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { asphaltVma } from '../../../js/models/asphaltVma.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-MAT-VMA-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Asphalt mix: voids in the mineral aggregate (VMA)',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Gmb: { min: 2.28, max: 2.42, step: 0.01, unit: '' },
    Gsb: { min: 2.58, max: 2.72, step: 0.01, unit: '' },
    Pb: { min: 4.5, max: 6.5, step: 0.1, unit: '%' },
  },
  constraints: [
    { rule: 'voids between 13% and 20%', test: (v) => { const x = asphaltVma(v).vma; return x >= 13 && x <= 20; } },
  ],

  stem: 'A compacted specimen of an asphalt mix has a bulk specific gravity of {Gmb}. The mix contains {Pb}% asphalt binder by mass of the total mix, and the bulk specific gravity of the combined aggregate is {Gsb}.',

  figure: null,
  model: asphaltVma,
  live: null,

  items: [
    {
      ask: 'Determine the voids in the mineral aggregate, as a percentage of the volume of the specimen.',
      pick: 'vma', unit: '%', sig: 3,
      distractors: [
        { name: 'forgotTheBinder', value: (v, r) => 100 * (1 - v.Gmb / v.Gsb) },
        { name: 'subtractedBinderByMass', value: (v, r) => r.vma - v.Pb },
        { name: 'usedBinderShareOnly', value: (v, r) => (v.Gmb * v.Pb) / v.Gsb },
        { name: 'addedBinderByMass', value: (v, r) => r.vma + v.Pb },
        { name: 'dividedByMixGravity', value: (v, r) => 100 * (v.Gsb / v.Gmb - 1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Aggregate is ${g(r.Ps)}% of the mass of the mix.`,
    `Take 100 cm³ of the specimen. Its mass is ${v.Gmb}(100) g, and the aggregate in it fills ${v.Gmb}(${g(r.Ps)})/${v.Gsb} = ${g(r.solid)} cm³.`,
    `Everything else, air and binder together, is VMA: 100 − ${g(r.solid)} = ${f(r.vma)}%.`,
  ],

  refs: ['Asphalt mix design: VMA = 100 − Gmb·Ps/Gsb'],

  // Hand-solved: 95(2.35)/2.65 = 84.245; 100 - 84.245 = 15.755.
  reference_instance: { vars: { Gmb: 2.35, Gsb: 2.65, Pb: 5 }, answers: ['15.8'] },

  status: 'verified',
  bank_version: null,
};
