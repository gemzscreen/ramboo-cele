// PSAD-CODE-SEPARATION-001 — two buildings side by side in an earthquake: largest movement, gap between them, allowed storey drift.
// Situation. Original scenario and wording (ROADMAP §3).
import { buildingGap } from '../../../js/models/buildingGap.js';
import { figTwoBuildings } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-SEPARATION-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Two buildings side by side in an earthquake: largest movement, gap between them, allowed storey drift',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s1: { min: 20, max: 60, step: 1, unit: 'mm' },
    s2: { min: 12, max: 50, step: 1, unit: 'mm' },
    R1: { min: 5, max: 8.5, step: 0.5, unit: '' },
    R2: { min: 4.5, max: 8.5, step: 0.5, unit: '' },
    H: { min: 3, max: 4.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'common factors', test: (v) => [5.5, 7, 8, 8.5].includes(v.R1) && [4.5, 5.5, 8.5].includes(v.R2) && v.R1 !== v.R2 },
    { rule: 'the two movements differ', test: (v) => v.s1 !== v.s2 && v.R2 * v.s2 >= 0.45 * v.R1 * v.s1 && v.R2 * v.s2 <= 2.2 * v.R1 * v.s1 },
  ],

  stem: 'Two buildings of the same height will stand side by side on the same property. An elastic analysis with the design seismic forces, at strength level, moves the roof of building A by {s1} mm and the roof of building B by {s2} mm toward each other. The response modification factor is R = {R1} for A and R = {R2} for B. The largest inelastic movement is Δ<sub>M</sub> = 0.7RΔ<sub>S</sub>.',

  figure: figTwoBuildings,
  model: buildingGap,
  live: null,

  items: [
    {
      ask: 'How far can the roof of building A move in the design earthquake?',
      pick: 'm1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'elastic', value: (v, r) => v.s1 },
        { name: 'leftOutSeven', value: (v, r) => v.R1 * v.s1 },
        { name: 'otherFactor', value: (v, r) => 0.7 * v.R2 * v.s1 },
        { name: 'buildingB', value: (v, r) => r.m2 },
        { name: 'leftOutR', value: (v, r) => 0.7 * v.s1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m1) >= 0.03 * r.m1,
    },
    {
      ask: 'What gap must be left between the buildings? Combine the two movements by the square root of the sum of their squares.',
      pick: 'gap', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sum', value: (v, r) => r.m1 + r.m2 },
        { name: 'difference', value: (v, r) => Math.abs(r.m1 - r.m2) },
        { name: 'larger', value: (v, r) => Math.max(r.m1, r.m2) },
        { name: 'elastic', value: (v, r) => Math.hypot(v.s1, v.s2) },
        { name: 'leftOutSeven', value: (v, r) => r.gap / 0.7 },
        { name: 'mean', value: (v, r) => (r.m1 + r.m2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gap) >= 0.03 * r.gap,
    },
    {
      ask: 'A storey of building A is {H} m high. The building has a period of more than 0.7 s, so Δ<sub>M</sub> of a storey may not exceed 0.020 of its height. How large may the drift of this storey be in the elastic analysis?',
      pick: 'ds', unit: 'mm', sig: 3,
      distractors: [
        { name: 'inelastic', value: (v, r) => 20 * v.H },
        { name: 'shortPeriod', value: (v, r) => (25 * v.H) / (0.7 * v.R1) },
        { name: 'leftOutSeven', value: (v, r) => (20 * v.H) / v.R1 },
        { name: 'otherBuilding', value: (v, r) => (20 * v.H) / (0.7 * v.R2) },
        { name: 'timesSeven', value: (v, r) => (14 * v.H) / v.R1 },
        { name: 'leftOutR', value: (v, r) => (20 * v.H) / 0.7 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ds) >= 0.03 * r.ds,
    },
  ],

  solution: (v, r) => [
    `Δ<sub>M</sub> = 0.7(${v.R1})(${v.s1}) = ${say(r.m1)} mm. The forces of the analysis were divided by R, so the real movement is much larger than the elastic result.`,
    `For B, Δ<sub>M</sub> = 0.7(${v.R2})(${v.s2}) = ${g(r.m2)} mm. The gap is √(${g(r.m1)}² + ${g(r.m2)}²) = ${say(r.gap)} mm. The full sum of ${g(r.m1 + r.m2)} mm is not needed, because the two buildings are unlikely to reach their largest movements toward each other at the same moment.`,
    `The limit for Δ<sub>M</sub> is 0.020(${1000 * v.H}) = ${g(20 * v.H)} mm. In the analysis this is Δ<sub>S</sub> = ${g(20 * v.H)}/[0.7(${v.R1})] = ${say(r.ds)} mm.`,
  ],

  refs: ['NSCP 2015, Section 208: storey drift and building separation'],

  // Hand-solved: 0.7(8.5)(40) = 238; 0.7(5.5)(50) = 192.5; root = 306.1; 70/5.95 = 11.765.
  reference_instance: { vars: { s1: 40, s2: 50, R1: 8.5, R2: 5.5, H: 3.5 }, answers: ['238', '306', '11.8'] },

  status: 'verified',
  bank_version: null,
};
