// PSAD-STEEL-BOXCOLUMN-001 — box column of four plates: radius of gyration, critical stress, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { boxColumn } from '../../../js/models/boxColumn.js';
import { figBoxColumn } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BOXCOLUMN-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Box column of four plates: radius of gyration, critical stress, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 200, max: 450, step: 10, unit: 'mm' },
    t: { min: 8, max: 20, step: 1, unit: 'mm' },
    L: { min: 4, max: 10, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the walls do not buckle first', test: (v) => (v.B - 2 * v.t) / v.t <= 38 },
    { rule: 'slenderness of a real column', test: (v) => { let r; try { r = boxColumn(v); } catch { return false; } return r.k >= 40 && r.k <= 110; } },
  ],

  stem: 'A column is welded from four steel plates into a square box with an outer side of {B} mm and walls {t} mm thick. Its effective length is {L} m about both axes. F<sub>y</sub> = 248 MPa and E = 200 GPa. The walls are thick enough that they do not buckle before the column. Use φ = 0.90, F<sub>cr</sub> = 0.658<sup>F<sub>y</sub>/F<sub>e</sub></sup>F<sub>y</sub> where F<sub>y</sub>/F<sub>e</sub> is at most 2.25, and otherwise F<sub>cr</sub> = 0.877F<sub>e</sub>.',

  figure: figBoxColumn,
  model: boxColumn,
  live: null,

  items: [
    {
      ask: 'Determine the radius of gyration of the section.',
      pick: 'r', unit: 'mm', sig: 3,
      distractors: [
        { name: 'solidSquare', value: (v, r) => v.B / Math.sqrt(12) },
        { name: 'thinWall', value: (v, r) => v.B / Math.sqrt(6) },
        { name: 'innerThin', value: (v, r) => r.b / Math.sqrt(6) },
        { name: 'halfSide', value: (v, r) => v.B / 2 },
        { name: 'third', value: (v, r) => v.B / 3 },
        { name: 'noTwelve', value: (v, r) => Math.sqrt((v.B * v.B + r.b * r.b) / 8) },
        { name: 'innerSolid', value: (v, r) => r.b / Math.sqrt(12) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.025 * r.r,
    },
    {
      ask: 'Determine the critical stress.',
      pick: 'c', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'yield', value: (v, r) => 248 },
        { name: 'withPhi', value: (v, r) => 0.9 * r.c },
        { name: 'elastic', value: (v, r) => r.e },
        { name: 'elasticReduced', value: (v, r) => 0.877 * r.e },
        { name: 'stressesTurned', value: (v, r) => 248 * 0.658 ** (r.e / 248) },
        { name: 'halfLength', value: (v, r) => 248 * 0.658 ** (62 / r.e) },
        { name: 'solidSquare', value: (v, r) => 248 * 0.658 ** ((248 * ((1000 * v.L * Math.sqrt(12)) / v.B) ** 2) / (Math.PI ** 2 * 200000)) },
      ],
      valid: (x, v, r) => x > 0 && x <= 700 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'Determine the design strength of the column.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.P / 0.9 },
        { name: 'yield', value: (v, r) => (0.9 * 248 * r.A) / 1000 },
        { name: 'oldPhi', value: (v, r) => (r.P * 0.85) / 0.9 },
        { name: 'threeWalls', value: (v, r) => 0.75 * r.P },
        { name: 'wallsTooLong', value: (v, r) => (0.9 * r.c * 4 * v.B * v.t) / 1000 },
        { name: 'innerWalls', value: (v, r) => (0.9 * r.c * 4 * r.b * v.t) / 1000 },
        { name: 'elastic', value: (v, r) => (0.9 * 0.877 * r.e * r.A) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.025 * r.P,
    },
  ],

  solution: (v, r) => [
    `Inner side: ${v.B} − 2(${v.t}) = ${r.b} mm. A = ${v.B}² − ${r.b}² = ${r.A} mm². For a square box r² = (B² + b²)/12, so r = √[(${v.B}² + ${r.b}²)/12] = ${say(r.r)} mm.`,
    `KL/r = ${1000 * v.L}/${g(r.r)} = ${g(r.k)}. F<sub>e</sub> = π²(200 000)/${g(r.k)}² = ${g(r.e)} MPa and F<sub>y</sub>/F<sub>e</sub> = ${g(248 / r.e)}. F<sub>cr</sub> = 0.658<sup>${g(248 / r.e)}</sup>(248) = ${say(r.c)} MPa.`,
    `φP<sub>n</sub> = 0.90(${g(r.c)})(${r.A})/1000 = ${say(r.P)} kN. The box has no weak axis, which suits columns without braces in either direction. Its inside cannot be painted later, so it is closed airtight.`,
  ],

  refs: ['NSCP 2015 Section 505.3 — flexural buckling'],

  // Hand-solved: 300 x 12, 6 m: 117.68; 216.31; 2691.3.
  reference_instance: { vars: { B: 300, t: 12, L: 6 }, answers: ['118', '216', '2690'] },

  status: 'verified',
  bank_version: null,
};
