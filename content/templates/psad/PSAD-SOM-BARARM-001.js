// PSAD-SOM-BARARM-001 — bar with an arm at its end: bending stress, principal stress, largest shear stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { crankedBar } from '../../../js/models/crankedBar.js';
import { figBarAndArm } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-BARARM-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Bar with an arm at its end: bending stress, principal stress, largest shear stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    d: { min: 50, max: 90, step: 5, unit: 'mm' },
    a: { min: 300, max: 800, step: 50, unit: 'mm' },
    b: { min: 200, max: 500, step: 50, unit: 'mm' },
    P: { min: 2, max: 9, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the largest shear stress is 30 to 110 MPa', test: (v) => { let r; try { r = crankedBar(v); } catch { return false; } return r.tm >= 30 && r.tm <= 110; } },
    { rule: 'bending and torsion both count', test: (v) => v.b <= 1.2 * v.a && v.b >= 0.4 * v.a },
  ],

  stem: 'A round steel bar {d} mm in diameter sticks out level from a wall, to which it is fixed. An arm {b} mm long is rigidly joined to its free end, {a} mm from the wall. The arm is level and at a right angle to the bar. A load of {P} kN hangs from the end of the arm. Neglect the weight of the bar and arm, and study the point at the top of the bar beside the wall.',

  figure: figBarAndArm,
  model: crankedBar,
  live: null,

  items: [
    {
      ask: 'Determine the bending stress at that point.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedArmForBending', value: (v, r) => 2 * r.t },
        { name: 'usedPolarFormula', value: (v, r) => r.s / 2 },
        { name: 'addedLengths', value: (v, r) => (r.s * (v.a + v.b)) / v.a },
        { name: 'combinedLengths', value: (v, r) => (r.s * Math.hypot(v.a, v.b)) / v.a },
        { name: 'usedSquareSection', value: (v, r) => (r.s * 6 * Math.PI) / 32 },
        { name: 'gaveTorsion', value: (v, r) => r.t },
      ],
    },
    {
      ask: 'Determine the largest tensile stress on any plane through that point.',
      pick: 's1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveBendingOnly', value: (v, r) => r.s },
        { name: 'gaveShearStress', value: (v, r) => r.tm },
        { name: 'addedStresses', value: (v, r) => r.s + r.t },
        { name: 'usedRootOfSquares', value: (v, r) => Math.hypot(r.s, r.t) },
        { name: 'leftOutHalf', value: (v, r) => r.s / 2 + Math.hypot(r.s, r.t) },
        { name: 'gaveTheSmallerOne', value: (v, r) => Math.abs(r.s2) },
      ],
    },
    {
      ask: 'Determine the largest shear stress in the plane of the bending and torsion stresses at that point.',
      pick: 'tm', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveTorsionOnly', value: (v, r) => r.t },
        { name: 'leftOutHalf', value: (v, r) => Math.hypot(r.s, r.t) },
        { name: 'tookHalfBending', value: (v, r) => r.s / 2 },
        { name: 'addedThem', value: (v, r) => r.s / 2 + r.t },
        { name: 'subtractedThem', value: (v, r) => Math.abs(r.s / 2 - r.t) },
        { name: 'gaveTensile', value: (v, r) => r.s1 },
      ],
    },
  ],

  solution: (v, r) => [
    `At the wall, bending moment M = ${v.P}(${v.a / 1000}) = ${g(r.M)} kN·m and torque T = ${v.P}(${v.b / 1000}) = ${g(r.T)} kN·m.`,
    `Bending stress: 32M/(πd³) = 32(${g(r.M)})(10⁶)/[π(${v.d})³] = ${say(r.s)} MPa, tension at the top.`,
    `Torsion stress: 16T/(πd³) = ${g(r.t)} MPa. The shear stress from the shear force is zero at the top.`,
    `Radius of Mohr’s circle: √[(${g(r.s)}/2)² + ${g(r.t)}²] = ${say(r.tm)} MPa. This is the largest shear stress in the plane.`,
    `Largest tensile stress: ${g(r.s)}/2 + ${g(r.tm)} = ${say(r.s1)} MPa.`,
  ],

  refs: ['Strength of materials: bending with torsion, Mohr’s circle'],

  // Hand-solved: M = 2, T = 1.5: 94.31 and 35.37; radius 58.95; 47.16 + 58.95 = 106.1.
  reference_instance: { vars: { d: 60, a: 400, b: 300, P: 5 }, answers: ['94.3', '106', '58.9'] },

  status: 'verified',
  bank_version: null,
};
