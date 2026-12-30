// PSAD-STEEL-FLANGEHOLES-001 — beam with bolt holes in its tension flange: net rupture, design moment, largest hole.
// Situation. Original scenario and wording (ROADMAP §3).
import { flangeHoles } from '../../../js/models/flangeHoles.js';
import { figFlangeHoles } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-FLANGEHOLES-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Beam with bolt holes in its tension flange: net rupture, design moment, largest hole',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 130, max: 200, step: 5, unit: 'mm' },
    t: { min: 9, max: 18, step: 1, unit: 'mm' },
    d: { min: 24, max: 35, step: 1, unit: 'mm' },
    S: { min: 400, max: 1800, step: 20, unit: '× 10³ mm³' },
  },
  constraints: [
    { rule: 'the holes reduce the strength clearly', test: (v) => { let r; try { r = flangeHoles(v); } catch { return false; } return r.n <= 0.95 * r.g && r.n >= 0.7 * r.g; } },
    { rule: 'a deduction for a bolt of 20, 22, 24, 27 or 30 mm that fits the flange', test: (v) => [24, 26, 29, 32, 35].includes(v.d) && v.b >= 4.6 * v.d },
  ],

  stem: 'At a splice, a rolled steel beam has two bolt holes side by side in its tension flange. The flange is {b} mm wide and {t} mm thick. For each hole, a width of {d} mm is taken out of the flange; this already includes the allowance for damage at the edge of the hole. The section modulus of the beam without holes is S<sub>x</sub> = {S} × 10³ mm³. F<sub>y</sub> = 248 MPa, F<sub>u</sub> = 400 MPa. When F<sub>u</sub>A<sub>fn</sub> is less than F<sub>y</sub>A<sub>fg</sub>, the flange breaks through the holes at M<sub>n</sub> = F<sub>u</sub>(A<sub>fn</sub>/A<sub>fg</sub>)S<sub>x</sub>. A<sub>fg</sub> and A<sub>fn</sub> are the gross and net areas of the tension flange. φ = 0.90.',

  figure: figFlangeHoles,
  model: flangeHoles,
  live: null,

  items: [
    {
      ask: 'Determine the rupture strength of the net flange, F<sub>u</sub>A<sub>fn</sub>.',
      pick: 'n', unit: 'kN', sig: 3,
      distractors: [
        { name: 'grossYield', value: (v, r) => r.g },
        { name: 'oneHole', value: (v, r) => (400 * (v.b - v.d) * v.t) / 1000 },
        { name: 'netYield', value: (v, r) => (248 * (v.b - 2 * v.d) * v.t) / 1000 },
        { name: 'grossRupture', value: (v, r) => (400 * v.b * v.t) / 1000 },
        { name: 'withPhi', value: (v, r) => 0.75 * r.n },
        { name: 'threeHoles', value: (v, r) => (400 * (v.b - 3 * v.d) * v.t) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.03 * r.n,
    },
    {
      ask: 'Determine the design moment φM<sub>n</sub> of the beam at the holes.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noHoles', value: (v, r) => r.My },
        { name: 'noPhi', value: (v, r) => r.M / 0.9 },
        { name: 'netYield', value: (v, r) => (r.M * 248) / 400 },
        { name: 'oneHole', value: (v, r) => (0.9 * 400 * ((v.b - v.d) / v.b) * v.S) / 1000 },
        { name: 'phiRupture', value: (v, r) => (r.M * 0.75) / 0.9 },
        { name: 'grossRupture', value: (v, r) => (0.9 * 400 * v.S) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Up to what width taken out for each hole would the holes not reduce the strength at all?',
      pick: 'dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'bothHoles', value: (v, r) => 2 * r.dm },
        { name: 'ratioOnly', value: (v, r) => (v.b / 2) * (248 / 400) },
        { name: 'ofYield', value: (v, r) => (v.b / 2) * (400 / 248 - 1) },
        { name: 'quarter', value: (v, r) => v.b / 4 },
        { name: 'sameHole', value: (v, r) => v.d },
        { name: 'tenPercent', value: (v, r) => v.b / 10 },
        { name: 'phiIn', value: (v, r) => (v.b / 2) * (1 - 248 / 400) * 0.75 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dm) >= 0.03 * r.dm,
    },
  ],

  solution: (v, r) => [
    `A<sub>fn</sub> = [${v.b} − 2(${v.d})](${v.t}) = ${(v.b - 2 * v.d) * v.t} mm². F<sub>u</sub>A<sub>fn</sub> = 400(${(v.b - 2 * v.d) * v.t})/1000 = ${say(r.n)} kN.`,
    `F<sub>y</sub>A<sub>fg</sub> = 248(${v.b})(${v.t})/1000 = ${g(r.g)} kN is larger, so the flange breaks at the holes before the whole flange yields. φM<sub>n</sub> = 0.90(400)(${g(r.k)})(${v.S})/1000 = ${say(r.M)} kN·m.`,
    `No reduction as long as 400(${v.b} − 2d) ≥ 248(${v.b}): d ≤ (${v.b}/2)(1 − 248/400) = ${say(r.dm)} mm. The full moment of the section without holes would then count, with the usual checks for buckling. Two holes side by side in a narrow flange cost strength, so a splice is best put where the moment is small.`,
  ],

  refs: ['NSCP 2015 Section 506: flexural members with holes in the tension flange'],

  // Hand-solved: 150 x 12, 32 mm, 800: 1032(400)/1000 = 412.8; 0.9(400)(0.573333)(800)/1000 = 165.12; 28.5.
  reference_instance: { vars: { b: 150, t: 12, d: 32, S: 800 }, answers: ['413', '165', '28.5'] },

  status: 'verified',
  bank_version: null,
};
