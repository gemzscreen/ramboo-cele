// MSTE-CM-FORMWORK-001 — force on wall formwork from fresh concrete.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { formPressure } from '../../../js/models/formPressure.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => formPressure({ ...v, gc: 24 });

export default {
  id: 'MSTE-CM-FORMWORK-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Wall formwork: total push of fresh concrete treated as a liquid',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 1.5, max: 4, step: 0.1, unit: 'm' },
    L: { min: 1.2, max: 3.6, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'height and panel length differ by at least 0.2 m', test: (v) => Math.abs(v.H - v.L) >= 0.2 },
  ],

  stem: 'A wall is poured quickly to a height of {H} m, so the fresh concrete still acts as a liquid with a unit weight of 24 kN/m³ over its full height. One form panel is {L} m long and as high as the pour.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the total horizontal force of the concrete on the panel.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedBasePressureEverywhere', value: (v, r) => 2 * r.F },
        { name: 'gaveForcePerMetre', value: (v, r) => r.perMetre },
        { name: 'gavePressureAtTheBase', value: (v, r) => r.base },
        { name: 'usedUnitWeightOfWater', value: (v, r) => (r.F * 9.81) / 24 },
        { name: 'usedOneThirdForOneHalf', value: (v, r) => (r.F * 2) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure at the bottom: 24(${v.H}) = ${g(r.base)} kPa. It falls to zero at the top.`,
    `Force on one metre of wall: the area of the triangle, ½(${g(r.base)})(${v.H}) = ${g(r.perMetre)} kN.`,
    `On a panel ${v.L} m long: ${g(r.perMetre)}(${v.L}) = ${f(r.F)} kN. It acts one third of the way up, so the lower ties carry the most.`,
  ],

  refs: ['Formwork: fresh concrete as a liquid, p = γh'],

  // Hand-solved: 24(3) = 72 kPa; 0.5(72)(3) = 108 kN/m; x 2.4 = 259.2 kN.
  reference_instance: { vars: { H: 3, L: 2.4 }, answers: ['259'] },

  status: 'verified',
  bank_version: null,
};
