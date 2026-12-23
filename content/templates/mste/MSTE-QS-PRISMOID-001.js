// MSTE-QS-PRISMOID-001 — cut measured by the prismoidal formula.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { prismoidVolume } from '../../../js/models/prismoidVolume.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PRISMOID-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Cut measured by the prismoidal formula',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A1: { min: 10, max: 60, step: 1, unit: 'm²' },
    Am: { min: 10, max: 60, step: 1, unit: 'm²' },
    A2: { min: 10, max: 60, step: 1, unit: 'm²' },
    L: { min: 20, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the end areas differ', test: (v) => Math.abs(v.A1 - v.A2) >= 8 },
    { rule: 'the middle area is between the end areas, but not at their mean', test: (v) => v.Am > Math.min(v.A1, v.A2) && v.Am < Math.max(v.A1, v.A2) && Math.abs(v.Am / ((v.A1 + v.A2) / 2) - 1) >= 0.08 },
  ],

  stem: 'A road cut has cross-sections of {A1} m² and {A2} m² at two stations {L} m apart. Halfway between them the area is {Am} m².',

  figure: null,
  model: prismoidVolume,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the cut between the two stations by the prismoidal formula.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedEndAreas', value: (v, r) => r.ends },
        { name: 'usedMiddleArea', value: (v, r) => r.middle },
        { name: 'tookPlainMean', value: (v, r) => (v.L * (v.A1 + v.Am + v.A2)) / 3 },
        { name: 'weightedMiddleByTwo', value: (v, r) => (v.L * (v.A1 + 2 * v.Am + v.A2)) / 4 },
        { name: 'dividedByFour', value: (v, r) => (v.L * (v.A1 + 4 * v.Am + v.A2)) / 4 },
        { name: 'usedTwoTrapezoidsTwice', value: (v, r) => (v.L * (v.A1 + 2 * v.Am + v.A2)) / 2 },
        { name: 'dividedByThree', value: (v, r) => (v.L * (v.A1 + 4 * v.Am + v.A2)) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `V = L(A<sub>1</sub> + 4A<sub>m</sub> + A<sub>2</sub>)/6 = ${v.L}[${v.A1} + 4(${v.Am}) + ${v.A2}]/6.`,
    `= ${v.L}(${v.A1 + 4 * v.Am + v.A2})/6 = ${say(r.V)} m³.`,
    `The average end area method would give ${g(r.ends)} m³.`,
  ],

  refs: ['Quantity surveying: prismoidal formula for earthwork'],

  // Hand-solved: 30(20 + 120 + 46)/6 = 930.
  reference_instance: { vars: { A1: 20, Am: 30, A2: 46, L: 30 }, answers: ['930'] },

  status: 'verified',
  bank_version: null,
};
