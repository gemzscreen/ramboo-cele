// PSAD-TOS-ROD-001 — cantilever held by a steel rod at its free end: rod force, wall moment, deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { rodHeldBeam } from '../../../js/models/rodHeldBeam.js';
import { figRodBeam } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-ROD-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Cantilever held by a steel rod at its free end: rod force, wall moment, deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 12, max: 36, step: 2, unit: 'kN/m' },
    L: { min: 3, max: 6, step: 0.5, unit: 'm' },
    Lr: { min: 2, max: 5, step: 0.5, unit: 'm' },
    d: { min: 12, max: 25, step: 1, unit: 'mm' },
    I: { min: 60, max: 300, step: 10, unit: '×10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the rod carries 55 to 94% of what a rigid prop would', test: (v) => { let r; try { r = rodHeldBeam(v); } catch { return false; } return ((x) => x >= 0.55 && x <= 0.94)(r.T / (0.375 * v.w * v.L)); } },
    { rule: 'stock rod sizes only', test: (v) => [12, 16, 20, 25].includes(v.d) },
    { rule: 'stress in the rod up to 160 MPa', test: (v) => { let r; try { r = rodHeldBeam(v); } catch { return false; } return (1000 * r.T) / r.A <= 160; } },
  ],

  stem: 'A steel beam {L} m long is fixed to a wall at one end. Its free end hangs from a vertical steel rod {Lr} m long and {d} mm in diameter, fixed to a rigid support above. The rod is straight but carries no force before the load is placed. The beam then carries {w} kN/m over its whole length, including its own weight. Its moment of inertia is {I} × 10⁶ mm⁴. Use E = 200 GPa for the beam and the rod.',

  figure: figRodBeam,
  model: rodHeldBeam,
  live: null,

  items: [
    {
      ask: 'Determine the force in the rod.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedRigidProp', value: (v, r) => (3 * v.w * v.L) / 8 },
        { name: 'tookHalfTheLoad', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'usedRadiusAsDiameter', value: (v, r) => r.free / (r.perKN + r.stretch / 4) },
        { name: 'tookAllTheLoad', value: (v, r) => v.w * v.L },
        { name: 'tookAQuarterOfTheLoad', value: (v, r) => (v.w * v.L) / 4 },
      ],
    },
    {
      ask: 'Determine the bending moment at the wall.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutRod', value: (v, r) => (v.w * v.L ** 2) / 2 },
        { name: 'usedRigidProp', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'gaveRodMoment', value: (v, r) => r.T * v.L },
        { name: 'usedFixedEnds', value: (v, r) => (v.w * v.L ** 2) / 12 },
        { name: 'addedRod', value: (v, r) => (v.w * v.L ** 2) / 2 + r.T * v.L },
      ],
    },
    {
      ask: 'Determine the deflection of the free end.',
      pick: 'drop', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutRod', value: (v, r) => r.free },
        { name: 'usedRadiusAsDiameter', value: (v, r) => r.drop / 4 },
        { name: 'gaveUpwardPartOnly', value: (v, r) => r.T * r.perKN },
        { name: 'usedHalf', value: (v, r) => r.drop / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.drop },
      ],
    },
  ],

  solution: (v, r) => [
    `Without the rod, the free end would move down by wL⁴/(8EI) = ${g(r.free)} mm.`,
    `A force T in the rod (kN) lifts it by TL³/(3EI) = ${g(r.perKN)}T, and stretches the rod by TL<sub>r</sub>/(AE) = ${g(r.stretch)}T, with A = ${g(r.A)} mm².`,
    `The end of the beam moves with the rod: ${g(r.free)} − ${g(r.perKN)}T = ${g(r.stretch)}T, so T = ${say(r.T)} kN.`,
    `Moment at the wall: ${v.w}(${v.L})²/2 − ${g(r.T)}(${v.L}) = ${say(r.M)} kN·m, tension at the top.`,
    `Deflection of the free end = stretch of the rod: ${g(r.stretch)}(${g(r.T)}) = ${say(r.drop)} mm.`,
  ],

  refs: ['Method of consistent deformations', 'Free end of a cantilever: wL⁴/(8EI) for a uniform load, PL³/(3EI) for an end load'],

  // Hand-solved: 26.667/(0.88889 + 0.062170) = 28.04; 160 - 112.16 = 47.84; 28.04(0.062170) = 1.743.
  reference_instance: { vars: { w: 20, L: 4, Lr: 2.5, d: 16, I: 120 }, answers: ['28.0', '47.8', '1.74'] },

  status: 'verified',
  bank_version: null,
};
