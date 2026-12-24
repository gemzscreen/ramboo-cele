// MSTE-HWY-INLETS-001 — distance between curb inlets that let part of the water pass.
// Single item. Original scenario and wording (ROADMAP §3).
import { inletSpacing } from '../../../js/models/inletSpacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-INLETS-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Distance between curb inlets that let part of the water pass',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 20, max: 55, step: 5, unit: 'L/s' },
    C: { min: 0.8, max: 0.95, step: 0.05, unit: '' },
    i: { min: 80, max: 180, step: 5, unit: 'mm/h' },
    w: { min: 6, max: 12, step: 0.5, unit: 'm' },
    E: { min: 70, max: 90, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'On a long street with an even grade, a strip {w} m wide drains to the gutter at the curb. Its runoff coefficient is {C}, and the design rain is {i} mm/h. The gutter may carry up to {Q} L/s before the water spreads too far into the lane. Each inlet catches {E}% of the water that reaches it, and the rest runs on to the next inlet.',

  figure: null,
  model: inletSpacing,
  live: null,

  items: [
    {
      ask: 'What is the greatest distance from one inlet to the next, after the first?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstInlet', value: (v, r) => r.L1 },
        { name: 'onlyWaterThatPasses', value: (v, r) => r.L1 - r.L },
        { name: 'leftOutCoefficient', value: (v, r) => r.L * v.C },
        { name: 'dividedByPart', value: (v, r) => (100 * r.L1) / v.E },
        { name: 'coefficientTwice', value: (v, r) => r.L / v.C },
        { name: 'halfOnly', value: (v, r) => r.L / 2 },
        { name: 'addedPassing', value: (v, r) => r.L1 * (2 - v.E / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Water from 1 m of the street: ${v.C}(${v.i}/3600)(${v.w}) = ${g(r.q)} L/s, since 1 mm of rain on 1 m² is 1 L.`,
    `At an inlet the gutter carries ${v.Q} L/s, and ${100 - v.E}% runs on. The street may then add ${v.E / 100}(${v.Q}) = ${g((v.E * v.Q) / 100)} L/s before the next inlet.`,
    `Distance: ${g((v.E * v.Q) / 100)}/${g(r.q)} = ${say(r.L)} m.`,
  ],

  refs: ['Highway drainage: spacing of inlets, rational method'],

  // Hand-solved: 32/0.2.
  reference_instance: { vars: { Q: 40, C: 0.9, i: 100, w: 8, E: 80 }, answers: ['160'] },

  status: 'verified',
  bank_version: null,
};
