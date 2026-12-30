// PSAD-TOS-PORTAL-001 — portal method for a frame with two bays.
// Situation. Original scenario and wording (ROADMAP §3).
import { portalTwoBay } from '../../../js/models/portalTwoBay.js';
import { figPortal } from '../../../js/figures/structures.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-PORTAL-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Portal method, one storey and two bays: column shear, moment, axial load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 30, max: 120, step: 5, unit: 'kN' },
    h: { min: 3, max: 5, step: 0.2, unit: 'm' },
    b: { min: 4, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'height at most 90% of the bay width', test: (v) => v.h <= 0.9 * v.b },
  ],

  stem: 'A one-storey frame of a market building has two equal bays, each {b} m wide. Its three columns A, B and C are fixed at the base and are {h} m high up to the beam. '
    + 'A horizontal earthquake load of {F} kN acts at the beam, from A toward C. Analyse the frame with the portal method.',

  figure: figPortal,
  model: portalTwoBay,
  live: null,

  items: [
    {
      ask: 'Determine the shear in the middle column B.',
      pick: 'Vi', unit: 'kN', sig: 3,
      distractors: [
        { name: 'dividedByThreeColumns', value: (v, r) => v.F / 3 },
        { name: 'gaveShearInTheOuterColumn', value: (v, r) => r.Vo },
        { name: 'gaveTheWholeLoad', value: (v, r) => v.F },
        { name: 'dividedByTwoBaysAndThreeColumns', value: (v, r) => (2 * v.F) / 3 },
        { name: 'tookThreeQuarters', value: (v, r) => (3 * v.F) / 4 },
      ],
    },
    {
      ask: 'Determine the moment at the base of the outer column A.',
      pick: 'Mo', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedTheFullHeight', value: (v, r) => 2 * r.Mo },
        { name: 'tookFullHeightAndThreeColumns', value: (v, r) => (v.F * v.h) / 3 },
        { name: 'dividedByThreeColumns', value: (v, r) => (v.F * v.h) / 6 },
        { name: 'tookThirdOfTheHeight', value: (v, r) => (r.Vo * v.h) / 3 },
        { name: 'gaveTheOverturningMoment', value: (v, r) => v.F * v.h },
      ],
    },
    {
      ask: 'Determine the axial load in the outer column A.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTheFullBay', value: (v, r) => r.N / 2 },
        { name: 'usedTheFullHeight', value: (v, r) => 2 * r.N },
        { name: 'dividedByThreeColumns', value: (v, r) => (v.F * v.h) / 6 / (v.b / 2) },
        { name: 'usedTotalWidth', value: (v, r) => r.N / 4 },
        { name: 'tookThirdOfTheBay', value: (v, r) => r.Mo / (v.b / 3) },
      ],
    },
  ],

  solution: (v, r) => [
    `The portal method puts a hinge at mid-height of every column and at the middle of every beam, and gives an interior column twice the shear of an outer one. V + 2V + V = ${v.F}, so V = ${g(r.Vo)} kN in columns A and C, and 2V = ${f(r.Vi)} kN in column B.`,
    `With the hinge at mid-height, the moment at the base of column A is V(h/2) = ${g(r.Vo)}(${v.h}/2) = ${f(r.Mo)} kN·m. The moment at its top is the same.`,
    `At the top joint of A the beam must balance the ${g(r.Mo)} kN·m from the column. The hinge of the beam is ${v.b}/2 m away, so the beam shear is ${g(r.Mo)}/(${v.b}/2) = ${f(r.N)} kN. This shear is the axial load in column A, a tension because the load pushes from A toward C.`,
    `Column B gets equal and opposite shears from the two beams, so its axial load is zero.`,
  ],

  refs: ['Portal method of approximate analysis for lateral loads'],

  // Hand-solved: V = 20 and 40 kN; M = 20(1.8) = 36 kN·m; N = 36/3 = 12 kN.
  reference_instance: { vars: { F: 80, h: 3.6, b: 6 }, answers: ['40.0', '36.0', '12.0'] },

  status: 'verified',
  bank_version: null,
};
