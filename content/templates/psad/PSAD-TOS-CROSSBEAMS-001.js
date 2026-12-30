// PSAD-TOS-CROSSBEAMS-001 — two beams that cross and carry one load together: shares of the load, moment, deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { crossedBeams } from '../../../js/models/crossedBeams.js';
import { figCrossedBeams } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CROSSBEAMS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Two beams that cross and carry one load together: shares of the load, moment, deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 60, max: 180, step: 5, unit: 'kN' },
    L1: { min: 3, max: 5, step: 0.5, unit: 'm' },
    L2: { min: 5, max: 8, step: 0.5, unit: 'm' },
    I1: { min: 50, max: 150, step: 10, unit: '×10⁶ mm⁴' },
    I2: { min: 80, max: 260, step: 10, unit: '×10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the long beam takes 20 to 45% of the load', test: (v) => { let r; try { r = crossedBeams(v); } catch { return false; } return v.L2 >= v.L1 + 1 && r.P2 >= 0.2 * v.P && r.P2 <= 0.45 * v.P; } },
  ],

  stem: 'Two simply supported steel beams cross at right angles at their middles and are bolted together there. The short beam spans {L1} m and has I = {I1} × 10⁶ mm⁴. The long beam spans {L2} m and has I = {I2} × 10⁶ mm⁴. A load of {P} kN acts at the crossing. Neglect the weights of the beams. Use E = 200 GPa.',

  figure: figCrossedBeams,
  model: crossedBeams,
  live: null,

  items: [
    {
      ask: 'Determine the part of the load that the short beam carries.',
      pick: 'P1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLong', value: (v, r) => r.P2 },
        { name: 'sharedEqually', value: (v, r) => v.P / 2 },
        { name: 'usedSpanOnly', value: (v, r) => (v.P * v.L2) / (v.L1 + v.L2) },
        { name: 'usedInertiaOnly', value: (v, r) => (v.P * v.I1) / (v.I1 + v.I2) },
        { name: 'usedFirstPower', value: (v, r) => (v.P * v.I1 * v.L2) / (v.I1 * v.L2 + v.I2 * v.L1) },
        { name: 'usedCubesOnly', value: (v, r) => (v.P * v.L2 ** 3) / (v.L1 ** 3 + v.L2 ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P1) >= 0.05 * Math.abs(r.P1),
    },
    {
      ask: 'Determine the largest bending moment in the long beam.',
      pick: 'M2', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveShort', value: (v, r) => r.M1 },
        { name: 'usedHalfLoad', value: (v, r) => (v.P * v.L2) / 8 },
        { name: 'usedWholeLoad', value: (v, r) => (v.P * v.L2) / 4 },
        { name: 'usedEighth', value: (v, r) => (r.P2 * v.L2) / 8 },
        { name: 'usedShortShare', value: (v, r) => (r.P1 * v.L2) / 4 },
        { name: 'usedHalfArm', value: (v, r) => (r.P2 * v.L2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M2) >= 0.05 * Math.abs(r.M2),
    },
    {
      ask: 'Determine the deflection at the crossing.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'shortAlone', value: (v, r) => (1000 * v.P * v.L1 ** 3) / (9600 * v.I1) },
        { name: 'longAlone', value: (v, r) => (1000 * v.P * v.L2 ** 3) / (9600 * v.I2) },
        { name: 'swappedShares', value: (v, r) => (1000 * r.P2 * v.L1 ** 3) / (9600 * v.I1) },
        { name: 'usedHalfLoad', value: (v, r) => (500 * v.P * v.L1 ** 3) / (9600 * v.I1) },
        { name: 'usedCantilever', value: (v, r) => 16 * r.y },
        { name: 'usedFifthEighth', value: (v, r) => (5 * r.y) / 8 },
        { name: 'usedFixedEnds', value: (v, r) => r.y / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * Math.abs(r.y),
    },
  ],

  solution: (v, r) => [
    `The beams go down together at the crossing, so P<sub>1</sub>L<sub>1</sub>³/I<sub>1</sub> = P<sub>2</sub>L<sub>2</sub>³/I<sub>2</sub>. The shares follow I/L³: ${v.I1}/${v.L1}³ = ${g(v.I1 / v.L1 ** 3)} and ${v.I2}/${v.L2}³ = ${g(v.I2 / v.L2 ** 3)}. P<sub>1</sub> = ${v.P}(${g(v.I1 / v.L1 ** 3)})/(${g(v.I1 / v.L1 ** 3)} + ${g(v.I2 / v.L2 ** 3)}) = ${say(r.P1)} kN.`,
    `The long beam carries ${v.P} − ${g(r.P1)} = ${g(r.P2)} kN. Its moment: ${g(r.P2)}(${v.L2})/4 = ${say(r.M2)} kN·m.`,
    `EI of the short beam: 200(${v.I1}) = ${200 * v.I1} kN·m². y = P<sub>1</sub>L<sub>1</sub>³/(48EI) = ${g(r.P1)}(${v.L1})³/(48 × ${200 * v.I1}) = ${g(r.y / 1000)} m = ${say(r.y)} mm.`,
  ],

  refs: ['Theory of structures: consistent deformations'],

  // Hand-solved: 60; 45; 5.
  reference_instance: { vars: { P: 90, L1: 4, L2: 6, I1: 80, I2: 135 }, answers: ['60.0', '45.0', '5.00'] },

  status: 'verified',
  bank_version: null,
};
