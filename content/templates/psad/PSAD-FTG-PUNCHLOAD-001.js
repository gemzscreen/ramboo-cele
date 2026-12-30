// PSAD-FTG-PUNCHLOAD-001 — square footing of given depth: critical perimeter, punching strength, largest factored column load.
// Situation. Original scenario and wording (ROADMAP §3).
import { punchingLoad } from '../../../js/models/punchingLoad.js';
import { figPunchingLoad } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-PUNCHLOAD-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Square footing of given depth: critical perimeter, punching strength, largest factored column load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 2, max: 3.4, step: 0.1, unit: 'm' },
    c: { min: 300, max: 500, step: 50, unit: 'mm' },
    d: { min: 300, max: 550, step: 10, unit: 'mm' },
    fc: { min: 21, max: 28, step: 3.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the pressure is 150 to 480 kPa', test: (v) => { let r; try { r = punchingLoad(v); } catch { return false; } return r.q >= 150 && r.q <= 480; } },
  ],

  stem: 'A square footing {B} m on each side carries a square column of {c} mm at its center. The effective depth of the footing is {d} mm and f′<sub>c</sub> = {fc} MPa. The footing has no shear bars. Use a two-way shear strength of V<sub>c</sub> = 0.33√f′<sub>c</sub> b<sub>o</sub>d with φ = 0.75. The soil pressure under the footing is uniform.',

  figure: figPunchingLoad,
  model: punchingLoad,
  live: null,

  items: [
    {
      ask: 'Determine the critical perimeter b<sub>o</sub> for punching.',
      pick: 'bo', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedColumn', value: (v, r) => 4 * v.c },
        { name: 'usedTwoDepths', value: (v, r) => 4 * (v.c + 2 * v.d) },
        { name: 'usedHalfDepth', value: (v, r) => 4 * (v.c + v.d / 2) },
        { name: 'usedDepthOnly', value: (v, r) => 4 * v.d },
        { name: 'usedThreeSides', value: (v, r) => 3 * (v.c + v.d) },
        { name: 'usedSumOnce', value: (v, r) => 4 * v.c + v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.bo) >= 0.05 * Math.abs(r.bo),
    },
    {
      ask: 'Determine the design strength of the footing against punching.',
      pick: 'Vc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Vc / 0.75 },
        { name: 'usedOneWay', value: (v, r) => (0.17 * r.Vc) / 0.33 },
        { name: 'usedPhiForBending', value: (v, r) => (0.9 * r.Vc) / 0.75 },
        { name: 'usedColumnPerimeter', value: (v, r) => (r.Vc * v.c) / (v.c + v.d) },
        { name: 'usedTwoDepths', value: (v, r) => (r.Vc * (v.c + 2 * v.d)) / (v.c + v.d) },
        { name: 'usedThreeSides', value: (v, r) => 0.75 * r.Vc },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vc) >= 0.05 * Math.abs(r.Vc),
    },
    {
      ask: 'Determine the largest factored load of the column that this strength allows.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => r.Vc },
        { name: 'subtractedSoil', value: (v, r) => r.Vc * (1 - r.share) },
        { name: 'usedColumnArea', value: (v, r) => r.Vc / (1 - (v.c / 1000 / v.B) ** 2) },
        { name: 'usedLengths', value: (v, r) => r.Vc / (1 - (v.c + v.d) / 1000 / v.B) },
        { name: 'leftOutPhi', value: (v, r) => r.P / 0.75 },
        { name: 'usedLoadFactor', value: (v, r) => r.P / 1.4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The critical section lies d/2 from each face of the column, so its side is ${v.c} + ${v.d} = ${v.c + v.d} mm: b<sub>o</sub> = 4(${v.c + v.d}) = ${say(r.bo)} mm.`,
    `φV<sub>c</sub> = 0.75(0.33)√${v.fc}(${r.bo})(${v.d})/1000 = ${say(r.Vc)} kN.`,
    `The soil pressure inside the critical perimeter goes straight to the column and does not cause punching. Its share of the load is (${(v.c + v.d) / 1000}/${v.B})² = ${g(r.share)}. P<sub>u</sub>(1 − ${g(r.share)}) = ${g(r.Vc)}, so P<sub>u</sub> = ${say(r.P)} kN. One-way shear and bending need their own checks.`,
  ],

  refs: ['NSCP 2015 Section 422.6: two-way shear'],

  // Hand-solved: 3400; 2004; 2266.
  reference_instance: { vars: { B: 2.5, c: 400, d: 450, fc: 28 }, answers: ['3400', '2000', '2270'] },

  status: 'verified',
  bank_version: null,
};
