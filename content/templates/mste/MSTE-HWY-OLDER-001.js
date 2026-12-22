// MSTE-HWY-OLDER-001 — concrete slab thickness by the Older corner formula.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { olderSlab } from '../../../js/models/olderSlab.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => olderSlab({ W: v.W, f: v.fa });

export default {
  id: 'MSTE-HWY-OLDER-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Rigid pavement thickness for a corner wheel load, no dowels (Older)',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 25, max: 60, step: 1, unit: 'kN' },
    fa: { min: 1.4, max: 2.4, step: 0.1, unit: 'MPa' },
  },
  constraints: [],

  stem: 'A plain concrete pavement is planned for the access road of a warehouse. The joints have no dowels, so a wheel standing at the corner of a slab '
    + 'gets no help from the next slab, and the corner bends as a cantilever along a 45° line. The design wheel load is {W} kN and the allowable flexural '
    + 'tensile stress of the concrete is {fa} MPa. Use the Older theory and neglect the support of the subgrade.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the slab thickness required.',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'assumedDowelsShareTheLoad', value: (v, r) => r.tDowel },
        { name: 'usedInteriorLoadFormula', value: (v, r) => r.tInterior },
        { name: 'doubledTheMoment', value: (v, r) => Math.sqrt((6 * r.N) / v.fa) },
        { name: 'leftOutTheThree', value: (v, r) => Math.sqrt(r.N / v.fa) },
      ],
    },
  ],

  solution: (v, r) => [
    'Consider a section across the corner at a distance x from the tip. At 45° the section is 2x wide.',
    'The moment there is M = Wx and the section modulus is S = (2x)t²/6, so the stress is f = Wx/[(2x)t²/6] = 3W/t². The distance x cancels.',
    `t = √(3W/f) = √[3(${g(r.N)})/${v.fa}] = ${f(r.t)} mm.`,
    `With dowels the load would be shared by two slabs and t = √(3W/2f) = ${f(r.tDowel)} mm would do.`,
  ],

  refs: ['Highway engineering: Older theory, corner load without dowels, t = √(3W/f)'],

  // Hand-solved: 3(40000)/1.6 = 75000; sqrt = 273.86.
  reference_instance: { vars: { W: 40, fa: 1.6 }, answers: ['274'] },

  status: 'verified',
  bank_version: null,
};
