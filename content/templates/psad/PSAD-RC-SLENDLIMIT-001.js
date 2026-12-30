// PSAD-RC-SLENDLIMIT-001 — when slenderness may be left out: limit, longest column, least moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { slenderLimit } from '../../../js/models/slenderLimit.js';
import { figSlenderLimit } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SLENDLIMIT-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.slender-columns',
  archetype: 'When slenderness may be left out: limit, longest column, least moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 300, max: 600, step: 50, unit: 'mm' },
    k: { min: 0.8, max: 0.95, step: 0.05, unit: '' },
    Pu: { min: 800, max: 3000, step: 100, unit: 'kN' },
    M1: { min: 20, max: 90, step: 5, unit: 'kN·m' },
    M2: { min: 40, max: 160, step: 5, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the smaller moment is 30 to 85% of the larger one', test: (v) => v.M1 >= 0.3 * v.M2 && v.M1 <= 0.85 * v.M2 },
    { rule: 'the axial stress is 7 to 14 MPa', test: (v) => (1000 * v.Pu) / v.h ** 2 >= 7 && (1000 * v.Pu) / v.h ** 2 <= 14 },
  ],

  stem: 'A square tied column {h} mm on a side belongs to a frame that is braced against sidesway. The factored axial load is {Pu} kN. The factored moments at the ends are {M1} kN·m and {M2} kN·m, and they bend the column in single curvature. Its effective length factor is k = {k}. NSCP 2015 lets the designer neglect slenderness in a braced frame when kℓ<sub>u</sub>/r is not more than 34 + 12(M<sub>1</sub>/M<sub>2</sub>) and not more than 40. The ratio M<sub>1</sub>/M<sub>2</sub> is negative for single curvature. Use r = 0.30h.',

  figure: figSlenderLimit,
  model: slenderLimit,
  live: null,

  items: [
    {
      ask: 'Determine the largest slenderness ratio for which slenderness may be neglected.',
      pick: 'limit', unit: '', sig: 3,
      distractors: [
        { name: 'usedDoubleCurvature', value: (v, r) => Math.min(40, 34 + (12 * v.M1) / v.M2) },
        { name: 'usedSwayLimit', value: (v, r) => 22 },
        { name: 'invertedRatio', value: (v, r) => 34 - (12 * v.M2) / v.M1 },
        { name: 'leftOutMoments', value: (v, r) => 34 },
        { name: 'usedUpperLimit', value: (v, r) => 40 },
      ],
    },
    {
      ask: 'Determine the greatest unsupported length for which slenderness may be neglected.',
      pick: 'lu', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutK', value: (v, r) => r.lu * v.k },
        { name: 'multipliedByK', value: (v, r) => r.lu * v.k ** 2 },
        { name: 'usedExactRadius', value: (v, r) => (r.limit * v.h) / Math.sqrt(12) / 1000 / v.k },
        { name: 'usedSwayLimit', value: (v, r) => (22 * 0.3 * v.h) / 1000 / v.k },
        { name: 'usedDoubleCurvature', value: (v, r) => (Math.min(40, 34 + (12 * v.M1) / v.M2) * 0.3 * v.h) / 1000 / v.k },
        { name: 'usedRoundRadius', value: (v, r) => (r.limit * 0.25 * v.h) / 1000 / v.k },
      ],
    },
    {
      ask: 'Suppose that the column is longer than that. Determine the least value of M<sub>2</sub> that the code allows when the moments are magnified.',
      pick: 'Mmin', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutFifteen', value: (v, r) => (v.Pu * 0.03 * v.h) / 1000 },
        { name: 'leftOutSize', value: (v, r) => (v.Pu * 15) / 1000 },
        { name: 'usedTenPercent', value: (v, r) => (v.Pu * 0.1 * v.h) / 1000 },
        { name: 'usedRadius', value: (v, r) => (v.Pu * (15 + 0.3 * 0.03 * v.h)) / 1000 },
        { name: 'usedFivePercent', value: (v, r) => (v.Pu * 0.05 * v.h) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Single curvature: M<sub>1</sub>/M<sub>2</sub> = −${v.M1}/${v.M2} = −${g(v.M1 / v.M2)}.`,
    `Limit: 34 − 12(${g(v.M1 / v.M2)}) = ${say(r.limit)}, which is less than 40.`,
    `r = 0.30(${v.h}) = ${g(0.3 * v.h)} mm. Then ℓ<sub>u</sub> = ${g(r.limit)}(${g(0.3 * v.h)})/${v.k} = ${g(1000 * r.lu)} mm = ${say(r.lu)} m.`,
    `The least eccentricity is 15 + 0.03h = 15 + 0.03(${v.h}) = ${g(r.emin)} mm.`,
    `M<sub>2,min</sub> = ${v.Pu}(${g(r.emin)})/1000 = ${say(r.Mmin)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 406.2.5: when slenderness may be neglected', 'NSCP 2015 Section 406.6.4.5.4: least M<sub>2</sub>'],

  // Hand-solved: 34 − 6 = 28; 28(120)/0.9 = 3733 mm; 1800(27)/1000 = 48.6.
  reference_instance: { vars: { h: 400, k: 0.9, Pu: 1800, M1: 40, M2: 80 }, answers: ['28.0', '3.73', '48.6'] },

  status: 'verified',
  bank_version: null,
};
