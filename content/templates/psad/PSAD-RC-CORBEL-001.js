// PSAD-RC-CORBEL-001 — corbel on a column: largest load for its size, shear-friction steel, main steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { corbelSteel } from '../../../js/models/corbelSteel.js';
import { figCorbel } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-CORBEL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Corbel on a column: largest load for its size, shear-friction steel, main steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 200, max: 500, step: 10, unit: 'kN' },
    N: { min: 40, max: 100, step: 5, unit: 'kN' },
    a: { min: 80, max: 200, step: 10, unit: 'mm' },
    d: { min: 350, max: 500, step: 25, unit: 'mm' },
    h: { min: 400, max: 560, step: 10, unit: 'mm' },
    b: { min: 300, max: 450, step: 50, unit: 'mm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
    fy: { min: 415, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the pull is 20 to 30% of the load', test: (v) => v.N >= 0.2 * v.V && v.N <= 0.3 * v.V },
    { rule: 'the cover fits the depth', test: (v) => v.h === v.d + 50 },
    { rule: 'the load is well inside the limit and near the column', test: (v) => { let r; try { r = corbelSteel(v); } catch { return false; } return v.V >= 0.4 * r.Vmax && v.V <= 0.85 * r.Vmax && v.a <= 0.5 * v.d; } },
    { rule: 'one demand clearly governs', test: (v) => { let r; try { r = corbelSteel(v); } catch { return false; } return [r.As1, r.As2, r.As3].filter((x) => x > 0.96 * r.Asc).length === 1; } },
  ],

  stem: 'A corbel is cast together with its column and carries a precast beam. The factored load is {V} kN, {a} mm from the face of the column. Shrinkage of the beam pulls outward at the top of the corbel with a factored {N} kN. The corbel is {b} mm wide, with d = {d} mm and h = {h} mm at the column. Normal-weight concrete f′<sub>c</sub> = {fc} MPa and steel f<sub>y</sub> = {fy} MPa. Use φ = 0.75 throughout, μ = 1.4 and, for bending, an arm of 0.9d.',

  figure: figCorbel,
  model: corbelSteel,
  live: null,

  items: [
    {
      ask: 'Determine the largest factored load that the size of the corbel allows in shear.',
      pick: 'Vmax', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Vmax / 0.75 },
        { name: 'usedBeamShear', value: (v, r) => (0.75 * 0.17 * Math.sqrt(v.fc) * v.b * v.d) / 1000 },
        { name: 'usedEleven', value: (v, r) => (0.75 * 11 * v.b * v.d) / 1000 },
        { name: 'usedWholeDepth', value: (v, r) => (r.Vmax * v.h) / v.d },
        { name: 'usedOtherPhi', value: (v, r) => (r.Vmax * 0.9) / 0.75 },
        { name: 'usedBeamLimit', value: (v, r) => (0.75 * 0.83 * Math.sqrt(v.fc) * v.b * v.d) / 1000 },
        { name: 'halfOfIt', value: (v, r) => r.Vmax / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vmax) >= 0.03 * r.Vmax,
    },
    {
      ask: 'Determine the area of shear-friction steel that the load needs.',
      pick: 'Avf', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => 1.4 * r.Avf },
        { name: 'leftOutPhi', value: (v, r) => 0.75 * r.Avf },
        { name: 'usedRoughJoint', value: (v, r) => 1.4 * r.Avf / 1.0 / 0.75 },
        { name: 'usedLowFriction', value: (v, r) => (1.4 * r.Avf) / 0.6 },
        { name: 'twoThirds', value: (v, r) => (2 * r.Avf) / 3 },
        { name: 'addedPull', value: (v, r) => r.Avf + r.An },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Avf) >= 0.03 * r.Avf,
    },
    {
      ask: 'Determine the area of the main steel at the top of the corbel.',
      pick: 'Asc', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'bendingAndPull', value: (v, r) => r.As1 },
        { name: 'leastSteel', value: (v, r) => r.As3 },
        { name: 'frictionAndPull', value: (v, r) => r.As2 },
        { name: 'wholeFrictionAndPull', value: (v, r) => r.Avf + r.An },
        { name: 'bendingOnly', value: (v, r) => r.Af },
        { name: 'frictionOnly', value: (v, r) => (2 * r.Avf) / 3 },
        { name: 'allThree', value: (v, r) => r.Af + r.An + (2 * r.Avf) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Asc) >= 0.03 * r.Asc,
    },
  ],

  solution: (v, r) => [
    `V<sub>n</sub> may not exceed the least of 0.2f′<sub>c</sub> = ${g(0.2 * v.fc)}, 3.3 + 0.08f′<sub>c</sub> = ${g(3.3 + 0.08 * v.fc)} and 11 MPa, times b d. φV<sub>n</sub> = 0.75(${g(Math.min(0.2 * v.fc, 3.3 + 0.08 * v.fc, 11))})(${v.b})(${v.d}) = ${say(r.Vmax)} kN, more than ${v.V} kN.`,
    `A<sub>vf</sub> = V<sub>u</sub>/(φμf<sub>y</sub>) = ${1000 * v.V}/(0.75 × 1.4 × ${v.fy}) = ${say(r.Avf)} mm².`,
    `Pull: A<sub>n</sub> = ${1000 * v.N}/(0.75 × ${v.fy}) = ${g(r.An)} mm². Moment: ${v.V}(${v.a}) + ${v.N}(${v.h} − ${v.d}) = ${g(1000 * r.Mu)} kN·mm, so A<sub>f</sub> = ${g(r.Af)} mm². The main steel is the largest of A<sub>f</sub> + A<sub>n</sub> = ${g(r.As1)}, (2/3)A<sub>vf</sub> + A<sub>n</sub> = ${g(r.As2)} and 0.04(f′<sub>c</sub>/f<sub>y</sub>)bd = ${g(r.As3)}: ${say(r.Asc)} mm². Closed ties below it carry the rest.`,
  ],

  refs: ['NSCP 2015 Section 416.5: brackets and corbels'],

  // Hand-solved: 582; 803; 760.
  reference_instance: { vars: { V: 350, N: 70, a: 100, d: 400, h: 450, b: 350, fc: 28, fy: 415 }, answers: ['582', '803', '760'] },

  status: 'verified',
  bank_version: null,
};
