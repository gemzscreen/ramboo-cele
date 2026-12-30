// PSAD-STEEL-PURLIN-001 — roof purlin on a slope: bending stress without and with a sag rod, pull on the rod.
// Situation. Original scenario and wording (ROADMAP §3).
import { roofPurlin } from '../../../js/models/roofPurlin.js';
import { figRoofPurlin } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-PURLIN-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Roof purlin on a slope: bending stress without and with a sag rod, pull on the rod',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 0.8, max: 2, step: 0.1, unit: 'kN/m' },
    th: { min: 10, max: 25, step: 1, unit: '°' },
    L: { min: 5, max: 7, step: 0.5, unit: 'm' },
    Sx: { min: 50, max: 140, step: 5, unit: '10³ mm³' },
    Sy: { min: 8, max: 24, step: 1, unit: '10³ mm³' },
  },
  constraints: [
    { rule: 'the weak axis has an eighth to a fifth of the strong section modulus', test: (v) => v.Sy >= v.Sx / 8 && v.Sy <= v.Sx / 5 },
    { rule: 'the stress is 110 to 240 MPa without the rod and 60 to 150 with it', test: (v) => { let r; try { r = roofPurlin(v); } catch { return false; } return r.s0 >= 110 && r.s0 <= 240 && r.s1 >= 60 && r.s1 <= 150; } },
  ],

  stem: 'Purlins on a roof sloping {th}° span {L} m between trusses as simple beams. Each carries a vertical uniform load of {w} kN/m along its length, its own weight included. The webs of the purlins are square to the roof. The section moduli are S<sub>x</sub> = {Sx} × 10³ mm³ for loads square to the roof and S<sub>y</sub> = {Sy} × 10³ mm³ for loads along the slope. All loads pass through the shear center, and the steel stays elastic.',

  figure: figRoofPurlin,
  model: roofPurlin,
  live: null,

  items: [
    {
      ask: 'Determine the largest bending stress in a purlin that has no sag rods.',
      pick: 's0', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWeakAxis', value: (v, r) => (1000 * r.Mx) / v.Sx },
        { name: 'usedVerticalLoad', value: (v, r) => (1000 * v.w * v.L ** 2) / 8 / v.Sx },
        { name: 'switchedAxes', value: (v, r) => 1000 * (r.My / v.Sx + r.Mx / v.Sy) },
        { name: 'tookRootOfSquares', value: (v, r) => Math.hypot((1000 * r.Mx) / v.Sx, (1000 * r.My) / v.Sy) },
        { name: 'gaveWeakAxisOnly', value: (v, r) => (1000 * r.My) / v.Sy },
      ],
    },
    {
      ask: 'A line of sag rods now holds the purlins at midspan against movement along the slope. Determine the largest bending stress at midspan.',
      pick: 's1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWeakAxis', value: (v, r) => (1000 * r.Mx) / v.Sx },
        { name: 'halvedWeakAxis', value: (v, r) => 1000 * (r.Mx / v.Sx + r.My / 2 / v.Sy) },
        { name: 'usedThirdPoints', value: (v, r) => 1000 * (r.Mx / v.Sx + r.My / 9 / v.Sy) },
        { name: 'quarteredBoth', value: (v, r) => r.s0 / 4 },
        { name: 'keptStress', value: (v, r) => r.s0 },
      ],
    },
    {
      ask: 'Treat the purlin as continuous over the sag rod for bending along the slope. What force along the slope does one purlin put on the rod?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookHalfTheLoad', value: (v, r) => (r.wt * v.L) / 2 },
        { name: 'tookWholeLoad', value: (v, r) => r.wt * v.L },
        { name: 'tookOuterReaction', value: (v, r) => (3 * r.wt * v.L) / 16 },
        { name: 'usedVerticalLoad', value: (v, r) => 0.625 * v.w * v.L },
        { name: 'usedSquareLoad', value: (v, r) => 0.625 * r.wn * v.L },
      ],
    },
  ],

  solution: (v, r) => [
    `Load square to the roof: ${v.w} cos ${v.th}° = ${g(r.wn)} kN/m. Load along the slope: ${v.w} sin ${v.th}° = ${g(r.wt)} kN/m.`,
    `M<sub>x</sub> = ${g(r.wn)}(${v.L})²/8 = ${g(r.Mx)} kN·m and M<sub>y</sub> = ${g(r.wt)}(${v.L})²/8 = ${g(r.My)} kN·m, both at midspan.`,
    `At a corner the stresses add: ${g(r.Mx)}(1000)/${v.Sx} + ${g(r.My)}(1000)/${v.Sy} = ${g((1000 * r.Mx) / v.Sx)} + ${g((1000 * r.My) / v.Sy)} = ${say(r.s0)} MPa.`,
    `With the rod the purlin is a beam of two equal spans along the slope. Over the rod M<sub>y</sub> = w<sub>t</sub>(L/2)²/8 = ${g(r.My / 4)} kN·m, a quarter of the first value.`,
    `Stress at midspan: ${g((1000 * r.Mx) / v.Sx)} + ${g((250 * r.My) / v.Sy)} = ${say(r.s1)} MPa.`,
    `The middle support of two equal spans takes 1.25w<sub>t</sub>(L/2) = 1.25(${g(r.wt)})(${v.L / 2}) = ${say(r.T)} kN.`,
  ],

  refs: ['Unsymmetrical bending of purlins; two-span beam for the sag rod'],

  // Hand-solved: 65.78 + 143.65 = 209; 65.78 + 35.91 = 102; 1.25(0.47883)(3) = 1.80.
  reference_instance: { vars: { w: 1.4, th: 20, L: 6, Sx: 90, Sy: 15 }, answers: ['209', '102', '1.80'] },

  status: 'verified',
  bank_version: null,
};
