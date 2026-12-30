// PSAD-STEEL-MAGNIFY-001 — beam-column in a braced frame: elastic buckling load, magnified moment, load that needs no magnification.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnMagnifier } from '../../../js/models/columnMagnifier.js';
import { figEndMoments } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-MAGNIFY-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Beam-column in a braced frame: elastic buckling load, magnified moment, load that needs no magnification',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 600, max: 4000, step: 100, unit: 'kN' },
    M1: { min: 20, max: 120, step: 5, unit: 'kN·m' },
    M2: { min: 60, max: 200, step: 5, unit: 'kN·m' },
    I: { min: 60, max: 300, step: 5, unit: '× 10⁶ mm⁴' },
    L: { min: 4, max: 7, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the smaller moment is 30 to 90% of the larger', test: (v) => v.M1 >= 0.3 * v.M2 && v.M1 <= 0.9 * v.M2 },
    { rule: 'the moment is magnified by 5 to 45%', test: (v) => { let r; try { r = columnMagnifier(v); } catch { return false; } return r.raw >= 1.05 && r.raw <= 1.45; } },
    { rule: 'the axial load is not over 40% of the buckling load', test: (v) => { let r; try { r = columnMagnifier(v); } catch { return false; } return v.P <= 0.4 * r.Pe && v.P <= 16 * v.I; } },
  ],

  stem: 'A steel column {L} m high belongs to a frame that is braced against sidesway. The factored axial load is {P:comma} kN. The factored moments at its ends are {M1} kN·m and {M2} kN·m, both about the strong axis, and they bend the column in single curvature. No load acts between the ends. I = {I} × 10⁶ mm⁴ about the strong axis and E = 200 GPa. Take the effective length factor in the plane of bending as 1.0, and use the full EI with no reduction. The moments come from a first-order analysis, and the larger one is to be multiplied by B₁ = C<sub>m</sub>/(1 − P<sub>u</sub>/P<sub>e1</sub>), but by not less than 1.',

  figure: figEndMoments,
  model: columnMagnifier,
  live: null,

  items: [
    {
      ask: 'Determine the elastic buckling load P<sub>e1</sub> of the column in the plane of bending.',
      pick: 'Pe', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPi', value: (v, r) => (200 * v.I) / (v.L * v.L) },
        { name: 'usedPiOnce', value: (v, r) => r.Pe / Math.PI },
        { name: 'tookFixedEnds', value: (v, r) => r.Pe / 0.49 },
        { name: 'tookCantilever', value: (v, r) => r.Pe / 4 },
        { name: 'leftOutSquareOfLength', value: (v, r) => r.Pe * v.L / 10 },
        { name: 'tookOneFixedEnd', value: (v, r) => r.Pe / 0.64 },
      ],
    },
    {
      ask: 'Determine the magnified moment for the design of the column.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutMagnifier', value: (v, r) => v.M2 },
        { name: 'leftOutCm', value: (v, r) => v.M2 / (1 - v.P / r.Pe) },
        { name: 'tookDoubleCurvature', value: (v, r) => (v.M2 * (0.6 - (0.4 * v.M1) / v.M2)) / (1 - v.P / r.Pe) },
        { name: 'usedSmallerMoment', value: (v, r) => r.B * v.M1 },
        { name: 'addedLoadRatio', value: (v, r) => v.M2 * (1 + v.P / r.Pe) },
        { name: 'invertedMagnifier', value: (v, r) => v.M2 / r.B },
        { name: 'addedMoments', value: (v, r) => v.M1 + v.M2 },
        { name: 'dividedByCm', value: (v, r) => v.M2 / r.Cm },
        { name: 'usedMagnifierTwice', value: (v, r) => r.B * r.B * v.M2 },
      ],
      valid: (x, v) => x >= v.M2,
    },
    {
      ask: 'With the same end moments, what is the largest factored axial load for which the larger moment needs no magnification?',
      pick: 'P0', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCm', value: (v, r) => r.Pe * r.Cm },
        { name: 'leftOutMomentRatio', value: (v, r) => 0.4 * r.Pe },
        { name: 'tookDoubleCurvature', value: (v, r) => r.Pe * (0.4 + (0.4 * v.M1) / v.M2) },
        { name: 'dividedByMagnifier', value: (v, r) => v.P / r.raw },
        { name: 'usedMomentRatio', value: (v, r) => r.Pe * (1 - v.M1 / v.M2) },
        { name: 'usedCmOfLoad', value: (v, r) => v.P * r.Cm },
      ],
    },
  ],

  solution: (v, r) => [
    `P<sub>e1</sub> = π²EI/L² = π²(200,000)(${v.I} × 10⁶)/${g(1000 * v.L)}² = ${g(r.Pe)} × 10³ N, or ${say(r.Pe).split(' say ').pop()} kN.`,
    `Single curvature: C<sub>m</sub> = 0.6 + 0.4(${v.M1}/${v.M2}) = ${g(r.Cm)}.`,
    `B<sub>1</sub> = ${g(r.Cm)}/(1 − ${v.P}/${g(r.Pe)}) = ${g(r.raw)}, so M = ${g(r.raw)}(${v.M2}) = ${say(r.M)} kN·m.`,
    `B<sub>1</sub> reaches 1 when 1 − P/P<sub>e1</sub> = C<sub>m</sub>: P = (1 − ${g(r.Cm)})(${g(r.Pe)}) = ${say(r.P0)} kN. Under this load the largest moment stays at the end of the column.`,
  ],

  refs: ['AISC 360-10 Appendix 8, Section 8.2.1 (B₁ factor for moments between braced ends)'],

  // Hand-solved: π²(200)(100)/16 = 12,337; C_m = 0.6 + 0.4(0.8) = 0.92; 0.92/(1 − 0.12969) = 1.0571, times 100 = 106; 0.08(12,337) = 987.
  reference_instance: { vars: { P: 1600, M1: 80, M2: 100, I: 100, L: 4 }, answers: ['12300', '106', '987'] },

  status: 'verified',
  bank_version: null,
};
