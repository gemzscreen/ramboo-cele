// PSAD-FTG-COMBINED-001 — rectangular combined footing at a property line: length, width, largest moment between columns.
// Situation. Original scenario and wording (ROADMAP §3).
import { combinedFooting } from '../../../js/models/combinedFooting.js';
import { figCombinedFooting } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-FTG-COMBINED-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.combined-footings',
  archetype: 'Rectangular combined footing at a property line: length, width, largest moment between columns',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P1: { min: 600, max: 1000, step: 50, unit: 'kN' },
    P2: { min: 900, max: 1500, step: 50, unit: 'kN' },
    s: { min: 4, max: 6, step: 0.5, unit: 'm' },
    x0: { min: 0.2, max: 0.3, step: 0.05, unit: 'm' },
    q: { min: 120, max: 200, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'column 2 carries at least 1.15 of column 1', test: (v) => v.P2 >= 1.15 * v.P1 },
    { rule: 'the footing goes at least 0.3 m past column 2', test: (v) => { const xr = v.x0 + (v.P2 * v.s) / (v.P1 + v.P2); return 2 * xr - v.x0 - v.s >= 0.3; } },
    { rule: 'width between 1.2 and 3.5 m', test: (v) => { const xr = v.x0 + (v.P2 * v.s) / (v.P1 + v.P2); const B = (v.P1 + v.P2) / (v.q * 2 * xr); return B >= 1.2 && B <= 3.5; } },
  ],

  stem: 'Two columns share a rectangular combined footing. Column 1 stands at the property line and carries {P1} kN; its center is {x0} m from the edge of the footing, which cannot go past that line. Column 2 carries {P2} kN and stands {s} m from column 1, center to center. The net allowable soil pressure is {q} kPa. The footing is to press uniformly on the soil. For moments, take the column loads as concentrated.',

  figure: figCombinedFooting,
  model: combinedFooting,
  live: null,

  items: [
    {
      ask: 'Determine the length of the footing.',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveDistanceToResultant', value: (v, r) => r.xr },
        { name: 'leftOutEdgeDistance', value: (v, r) => 2 * (r.xr - v.x0) },
        { name: 'addedEdgeTwice', value: (v, r) => 2 * r.xr + v.x0 },
        { name: 'madeEqualOverhangs', value: (v, r) => v.s + 2 * v.x0 },
        { name: 'addedEdgeOnce', value: (v, r) => 2 * r.xr - v.x0 },
      ],
    },
    {
      ask: 'Determine the least width of the footing.',
      pick: 'B', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDistanceToResultant', value: (v, r) => 2 * r.B },
        { name: 'usedLargerColumnOnly', value: (v, r) => v.P2 / (v.q * r.L) },
        { name: 'usedSpacingAsLength', value: (v, r) => (v.P1 + v.P2) / (v.q * v.s) },
        { name: 'madeItSquare', value: (v, r) => Math.sqrt((v.P1 + v.P2) / v.q) },
        { name: 'usedEqualOverhangs', value: (v, r) => (v.P1 + v.P2) / (v.q * (v.s + 2 * v.x0)) },
      ],
    },
    {
      ask: 'Under these loads, what is the largest bending moment in the footing between the columns?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedSimpleBeam', value: (v, r) => (r.w * v.s * v.s) / 8 },
        { name: 'leftOutEdgeDistance', value: (v, r) => v.P1 * r.x - (r.w * r.x * r.x) / 2 },
        { name: 'usedMidspan', value: (v, r) => v.P1 * (v.s / 2) - (r.w * (v.x0 + v.s / 2) ** 2) / 2 },
        { name: 'leftOutSoilPressure', value: (v, r) => v.P1 * (r.x - v.x0) },
        { name: 'gaveMomentOfTheSoil', value: (v, r) => (r.w * r.x * r.x) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Resultant from the edge: [${v.P1}(${v.x0}) + ${v.P2}(${g(v.x0 + v.s)})]/${v.P1 + v.P2} = ${g(r.xr)} m. For uniform pressure the resultant is at the middle: L = 2(${g(r.xr)}) = ${f(r.L)} m.`,
    `Width: B = ${v.P1 + v.P2}/(${v.q} × ${g(r.L)}) = ${f(r.B)} m.`,
    `Soil pressure along the length: w = ${v.P1 + v.P2}/${g(r.L)} = ${g(r.w)} kN/m. Shear is zero where wx = ${v.P1}: x = ${g(r.x)} m from the edge.`,
    `Moment there: ${v.P1}(${g(r.x)} − ${v.x0}) − ${g(r.w)}(${g(r.x)})²/2 = ${f(r.M)} kN·m, with tension at the top.`,
  ],

  refs: ['Combined footing: the resultant of the column loads passes through the centroid of the base'],

  // Hand-solved: resultant 0.3 + 1200(5)/2000 = 3.3 m; L = 6.6; B = 2000/990 = 2.02; w = 303.03, x = 2.64; M = 800(2.34) - 1056 = 816.
  reference_instance: { vars: { P1: 800, P2: 1200, s: 5, x0: 0.3, q: 150 }, answers: ['6.60', '2.02', '816'] },

  status: 'verified',
  bank_version: null,
};
