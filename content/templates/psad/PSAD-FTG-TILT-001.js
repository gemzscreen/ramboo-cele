// PSAD-FTG-TILT-001 — footing that settles and turns under load and moment: movement of the column top.
// Situation. Original scenario and wording (ROADMAP §3).
import { footingTilt } from '../../../js/models/footingTilt.js';
import { figFootingTilt } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-TILT-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Footing that settles and turns under load and moment: movement of the column top',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 2, max: 3.6, step: 0.2, unit: 'm' },
    W: { min: 1.5, max: 2.8, step: 0.1, unit: 'm' },
    P: { min: 400, max: 1400, step: 20, unit: 'kN' },
    M: { min: 40, max: 200, step: 5, unit: 'kN·m' },
    k: { min: 15, max: 50, step: 1, unit: 'MN/m³' },
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the length is the longer side', test: (v) => v.L > v.W },
    { rule: 'the whole footing presses on the soil', test: (v) => v.M / v.P >= 0.04 * v.L && v.M / v.P <= 0.15 * v.L },
    { rule: 'a common soil pressure', test: (v) => { let r; try { r = footingTilt(v); } catch { return false; } return r.q >= 90 && r.q <= 220 && r.a >= 0.3; } },
  ],

  stem: 'The rigid footing of a column is {L} m long and {W} m wide. At its bottom it carries a load of {P} kN at its center and a moment of {M} kN·m, which acts in the direction of the length. The soil acts like a bed of springs with a subgrade modulus of {k} MN/m³. The column top is {H} m above the bottom of the footing.',

  figure: figFootingTilt,
  model: footingTilt,
  live: null,

  items: [
    {
      ask: 'Determine the settlement of the center of the footing.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noWidth', value: (v, r) => v.P / v.L / v.k },
        { name: 'noLength', value: (v, r) => v.P / v.W / v.k },
        { name: 'momentAdded', value: (v, r) => r.e },
        { name: 'squareOfWidth', value: (v, r) => v.P / (v.W * v.W) / v.k },
        { name: 'squareOfLength', value: (v, r) => v.P / (v.L * v.L) / v.k },
        { name: 'halfPressure', value: (v, r) => r.y / 2 },
        { name: 'lowEdge', value: (v, r) => r.y - (r.a * v.L) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'Determine the settlement of the edge that goes down the most.',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'otherEdge', value: (v, r) => r.y - (r.a * v.L) / 2 },
        { name: 'centerOnly', value: (v, r) => r.y },
        { name: 'wholeLength', value: (v, r) => r.y + r.a * v.L },
        { name: 'wrongAxis', value: (v, r) => r.y + (v.M * v.W) / (2 * v.k * ((v.L * v.W ** 3) / 12)) },
        { name: 'halfWidth', value: (v, r) => r.y + (r.a * v.W) / 2 },
        { name: 'twice', value: (v, r) => 2 * r.y },
        { name: 'quarterLength', value: (v, r) => r.y + (r.a * v.L) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.02 * r.e,
    },
    {
      ask: 'How far does the top of the column move sideways because the footing turns? Leave out the bending of the column.',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'edgeMovement', value: (v, r) => (r.a * v.L) / 2 },
        { name: 'halfHeight', value: (v, r) => r.x / 2 },
        { name: 'wrongAxis', value: (v, r) => r.x * (v.L / v.W) ** 2 },
        { name: 'fullLength', value: (v, r) => r.a * v.L },
        { name: 'squareFooting', value: (v, r) => r.x * (v.W / v.L) },
        { name: 'settlementRatio', value: (v, r) => (r.y * v.H) / v.L },
        { name: 'edgeOverLength', value: (v, r) => (r.e * v.H) / v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The mean pressure is ${v.P}/[${v.L}(${v.W})] = ${g(r.q)} kPa. The settlement is q/k = ${g(r.q)}/${v.k} = ${say(r.y)} mm, because kPa divided by MN/m³ gives mm.`,
    `I = WL³/12 = ${v.W}(${v.L})³/12 = ${g(r.I)} m⁴. The footing turns by θ = M/(kI) = ${v.M}/[${v.k}(${g(r.I)})] = ${g(r.a)} × 10<sup>−3</sup> rad. The edge goes down ${g(r.y)} + ${g(r.a)}(${v.L}/2) = ${say(r.e)} mm.`,
    `The column top moves θH = ${g(r.a)}(${v.H}) = ${say(r.x)} mm. This adds to the movement from the bending of the column. A frame model with fixed bases does not show it. M/P = ${g(v.M / v.P)} m is less than L/6 = ${g(v.L / 6)} m, so the whole footing presses on the soil.`,
  ],

  refs: ['Foundation design: rigid footing on springs (subgrade modulus)'],

  // Hand-solved: 3 by 2 m, 720 kN, 108 kN m, 24 MN/m^3, 6 m: 120/24 = 5; 108/(24 x 4.5) = 1; 6.5; 6.
  reference_instance: { vars: { L: 3, W: 2, P: 720, M: 108, k: 24, H: 6 }, answers: ['5.00', '6.50', '6.00'] },

  status: 'verified',
  bank_version: null,
};
