// PSAD-STEEL-COVER-001 — steel beam with cover plates: moment of inertia, bending stress, shear flow at the welds.
// Situation. Original scenario and wording (ROADMAP §3).
import { coverPlates } from '../../../js/models/coverPlates.js';
import { figCoverPlates } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-COVER-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Steel beam with cover plates: moment of inertia, bending stress, shear flow at the welds',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    I0: { min: 150, max: 450, step: 10, unit: '×10⁶ mm⁴' },
    d: { min: 350, max: 500, step: 10, unit: 'mm' },
    b: { min: 120, max: 160, step: 10, unit: 'mm' },
    t: { min: 10, max: 20, step: 2, unit: 'mm' },
    M: { min: 150, max: 500, step: 10, unit: 'kN·m' },
    V: { min: 80, max: 300, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the inertia fits the depth', test: (v) => v.I0 >= 1.1 * (v.d / 100) ** 3.4 && v.I0 <= 2.6 * (v.d / 100) ** 3.4 },
    { rule: 'the stress is 80 to 165 MPa', test: (v) => { let r; try { r = coverPlates(v); } catch { return false; } return r.s >= 80 && r.s <= 165; } },
  ],

  stem: 'A steel beam {d} mm deep has a moment of inertia of {I0} × 10⁶ mm⁴ about its strong axis. To make it stronger, a plate {b} mm wide and {t} mm thick is welded to the outside of each flange. At one section the bending moment is {M} kN·m and the shear is {V} kN.',

  figure: figCoverPlates,
  model: coverPlates,
  live: null,

  items: [
    {
      ask: 'Determine the moment of inertia of the beam with its two plates.',
      pick: 'I', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'countedOnePlate', value: (v, r) => v.I0 + r.add / 2 },
        { name: 'gavePlatesOnly', value: (v, r) => r.add },
        { name: 'usedHalfDepthInside', value: (v, r) => v.I0 + (2 * v.b * v.t * ((v.d - v.t) / 2) ** 2) / 1e6 },
        { name: 'usedQuarterArm', value: (v, r) => v.I0 + (2 * v.b * v.t * (v.d / 4) ** 2) / 1e6 },
        { name: 'usedFullDepthAsArm', value: (v, r) => v.I0 + (2 * v.b * v.t * v.d ** 2) / 1e6 },
        { name: 'usedOuterFace', value: (v, r) => v.I0 + (2 * v.b * v.t * (v.d / 2 + v.t) ** 2) / 1e6 },
        { name: 'countedPlatesThreeTimes', value: (v, r) => v.I0 + 1.5 * r.add },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.05 * Math.abs(r.I),
    },
    {
      ask: 'Determine the largest bending stress at this section.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutPlates', value: (v, r) => (v.M * v.d) / 2 / v.I0 },
        { name: 'usedOldDepthAndOnePlate', value: (v, r) => (v.M * (v.d / 2)) / (v.I0 + r.add / 2) },
        { name: 'usedWholeDepth', value: (v, r) => 2 * r.s },
        { name: 'platesOnly', value: (v, r) => (v.M * (v.d / 2 + v.t)) / r.add },
        { name: 'stressWithoutInertiaOfBeam', value: (v, r) => (v.M * v.d) / 2 / r.add },
        { name: 'gaveMeanOfHeight', value: (v, r) => r.s / 2 },
        { name: 'newDepthOldInertia', value: (v, r) => (v.M * (v.d / 2 + v.t)) / v.I0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'Determine the total shear flow between one plate and its flange, carried by both of its welds together.',
      pick: 'q', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'halvedForTwoWelds', value: (v, r) => r.q / 2 },
        { name: 'usedOldInertia', value: (v, r) => (v.V * r.Q) / (1000 * v.I0) },
        { name: 'countedBothPlates', value: (v, r) => 2 * r.q },
        { name: 'dividedByDepth', value: (v, r) => (1000 * v.V) / v.d },
        { name: 'usedPlatesOnly', value: (v, r) => (v.V * r.Q) / (1000 * r.add) },
        { name: 'usedHalfOfArm', value: (v, r) => (3 * r.q) / 4 },
        { name: 'dividedByWidth', value: (v, r) => (1000 * v.V) / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.05 * Math.abs(r.q),
    },
  ],

  solution: (v, r) => [
    `The center of a plate is (${v.d} + ${v.t})/2 = ${g(r.y)} mm from the neutral axis. The two plates add 2[${v.b}(${v.t})(${g(r.y)})² + ${v.b}(${v.t})³/12] = ${g(r.add)} × 10⁶ mm⁴. In all: ${v.I0} + ${g(r.add)} = ${say(r.I)} × 10⁶ mm⁴.`,
    `The outer face is ${v.d}/2 + ${v.t} = ${g(v.d / 2 + v.t)} mm from the neutral axis: f = ${v.M} × 10⁶(${g(v.d / 2 + v.t)})/(${g(r.I)} × 10⁶) = ${say(r.s)} MPa.`,
    `First moment of a plate: Q = ${v.b}(${v.t})(${g(r.y)}) = ${formatSig(r.Q, 6)} mm³. Shear flow: VQ/I = ${v.V}000(${formatSig(r.Q, 6)})/(${g(r.I)} × 10⁶) = ${say(r.q)} N/mm. The two welds of the plate share it.`,
  ],

  refs: ['Strength of materials: built-up beams, shear flow', 'Steel design: cover plates'],

  // Hand-solved: 200 + 152.8 = 352.8; 250(212)/352.8 = 150.2; 157.6.
  reference_instance: { vars: { I0: 200, d: 400, b: 150, t: 12, M: 250, V: 150 }, answers: ['353', '150', '158'] },

  status: 'verified',
  bank_version: null,
};
