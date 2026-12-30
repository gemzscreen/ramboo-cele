// PSAD-FTG-TRAPEZ-001 — trapezoidal combined footing: place of the resultant, widths at both ends.
// Situation. Original scenario and wording (ROADMAP §3).
import { trapezoidFooting } from '../../../js/models/trapezoidFooting.js';
import { figTrapezFooting } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-TRAPEZ-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.combined-footings',
  archetype: 'Trapezoidal combined footing: place of the resultant, widths at both ends',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P1: { min: 900, max: 2000, step: 100, unit: 'kN' },
    P2: { min: 500, max: 1500, step: 100, unit: 'kN' },
    x1: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    x2: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    L: { min: 4.5, max: 7.5, step: 0.5, unit: 'm' },
    q: { min: 120, max: 240, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'column 1 carries more', test: (v) => v.P1 > v.P2 },
    { rule: 'the narrow end is at least 1 m wide and the wide end at most 5 m', test: (v) => { let r; try { r = trapezoidFooting(v); } catch { return false; } return r.B2 >= 1 && r.B1 <= 5; } },
    { rule: 'the wide end is at least 1.3 times as wide as the narrow one', test: (v) => { let r; try { r = trapezoidFooting(v); } catch { return false; } return r.B1 >= 1.3 * r.B2; } },
  ],

  stem: 'A combined footing carries two columns on its center line. Column 1 carries a service load of {P1} kN and stands {x1} m from the left end of the footing. Column 2 carries a service load of {P2} kN and stands {x2} m from the right end. Both ends are on property lines, so the footing can only be {L} m long. It is made as a trapezoid in plan, with its parallel sides at the two ends. The net allowable soil pressure is {q} kPa, and the pressure must be uniform and equal to this value.',

  figure: figTrapezFooting,
  model: trapezoidFooting,
  live: null,

  items: [
    {
      ask: 'How far from the left end is the resultant of the two loads?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookCenter', value: (v, r) => v.L / 2 },
        { name: 'measuredFromColumn1', value: (v, r) => r.x - v.x1 },
        { name: 'measuredFromRight', value: (v, r) => v.L - r.x },
        { name: 'leftOutColumn1', value: (v, r) => (v.P2 * (v.L - v.x2)) / r.P },
        { name: 'switchedLoads', value: (v, r) => (v.P2 * v.x1 + v.P1 * (v.L - v.x2)) / r.P },
      ],
    },
    {
      ask: 'Determine the width of the footing at the left end.',
      pick: 'B1', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveOtherEnd', value: (v, r) => r.B2 },
        { name: 'gaveSumOfWidths', value: (v, r) => r.sum },
        { name: 'gaveAverage', value: (v, r) => r.sum / 2 },
        { name: 'usedLoadShare', value: (v, r) => (r.sum * v.P1) / r.P },
        { name: 'leftOutHalf', value: (v, r) => r.B1 / 2 },
        { name: 'usedCenterForThird', value: (v, r) => r.sum * (2 - (2 * r.x) / v.L) - r.sum / 2 },
      ],
    },
    {
      ask: 'Determine the width of the footing at the right end.',
      pick: 'B2', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveOtherEnd', value: (v, r) => r.B1 },
        { name: 'gaveAverage', value: (v, r) => r.sum / 2 },
        { name: 'usedLoadShare', value: (v, r) => (r.sum * v.P2) / r.P },
        { name: 'leftOutHalf', value: (v, r) => r.B2 / 2 },
        { name: 'usedDistanceShare', value: (v, r) => (r.sum * r.x) / v.L },
      ],
    },
  ],

  solution: (v, r) => [
    `Moments about the left end: x = [${v.P1}(${v.x1}) + ${v.P2}(${g(v.L - v.x2)})]/${g(r.P)} = ${say(r.x)} m.`,
    `Area: ${g(r.P)}/${v.q} = ${g(r.A)} m². With the trapezoid (B<sub>1</sub> + B<sub>2</sub>)L/2 = A, so B<sub>1</sub> + B<sub>2</sub> = 2(${g(r.A)})/${v.L} = ${g(r.sum)} m.`,
    `For a uniform pressure the centroid of the plan is under the resultant: x = (L/3)(B<sub>1</sub> + 2B<sub>2</sub>)/(B<sub>1</sub> + B<sub>2</sub>).`,
    `B<sub>1</sub> + 2B<sub>2</sub> = 3(${g(r.x)})(${g(r.sum)})/${v.L} = ${g((3 * r.x * r.sum) / v.L)} m. Subtract the first sum: B<sub>2</sub> = ${say(r.B2)} m.`,
    `B<sub>1</sub> = ${g(r.sum)} − ${g(r.B2)} = ${say(r.B1)} m. The wide end is under the heavier column.`,
  ],

  refs: ['Combined footings: uniform pressure under the resultant'],

  // Hand-solved: 4120/2000 = 2.06; 12.5 m², sum 5: 5(1.236) − 5 = 1.18; 3.82.
  reference_instance: { vars: { P1: 1200, P2: 800, x1: 0.3, x2: 0.3, L: 5, q: 160 }, answers: ['2.06', '3.82', '1.18'] },

  status: 'verified',
  bank_version: null,
};
