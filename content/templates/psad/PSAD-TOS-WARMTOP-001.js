// PSAD-TOS-WARMTOP-001 — two-span bridge with a sun-warmed deck: rise without the middle support, pull at the support, stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { warmTop } from '../../../js/models/warmTop.js';
import { figWarmTop } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-WARMTOP-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Two-span bridge with a sun-warmed deck: rise without the middle support, pull at the support, stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 14, max: 30, step: 1, unit: 'm' },
    h: { min: 0.9, max: 1.8, step: 0.1, unit: 'm' },
    q: { min: 6, max: 15, step: 1, unit: '°C' },
    E: { min: 25, max: 28, step: 1, unit: 'GPa' },
    I: { min: 60, max: 600, step: 20, unit: '×10⁹ mm⁴' },
  },
  constraints: [
    { rule: 'the depth fits the span', test: (v) => v.h >= v.L / 22 && v.h <= v.L / 14 },
    { rule: 'the moment of inertia fits the depth', test: (v) => v.I >= 80 * v.h ** 3 && v.I <= 160 * v.h ** 3 },
  ],

  stem: 'A concrete bridge girder runs over two equal spans of {L} m. It is {h} m deep, with its centroid at mid-depth, I = {I} × 10⁹ mm⁴ and E = {E} GPa. On a sunny day its top becomes {q}°C warmer than its bottom, and the temperature changes evenly in between. Concrete expands by 10 × 10⁻⁶ per °C. The girder can move along its length, and its supports can also hold it down. It is not cracked, and EI is constant. Consider the temperature alone and neglect the weight.',

  figure: figWarmTop,
  model: warmTop,
  live: null,

  items: [
    {
      ask: 'If the middle support were not there, by how much would this temperature difference lift the girder at that point?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneSpan', value: (v, r) => r.d / 4 },
        { name: 'fullDifference', value: (v, r) => 2 * r.d },
        { name: 'sixteenth', value: (v, r) => r.d / 2 },
        { name: 'likeCantilever', value: (v, r) => 4 * r.d },
        { name: 'byStretch', value: (v, r) => 10 * v.q * v.L / 1000 * 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'What downward force must the middle support give?',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fixedEnds', value: (v, r) => (2 * r.EI * r.k) / v.L },
        { name: 'oneSide', value: (v, r) => r.R / 2 },
        { name: 'spanOfOne', value: (v, r) => 8 * r.R },
        { name: 'halfDifference', value: (v, r) => 0.75 * r.R },
        { name: 'doubled', value: (v, r) => 2 * r.R },
        { name: 'oneAndHalf', value: (v, r) => (r.R * 5) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'What tensile stress does this cause at the bottom of the girder over the middle support?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'fullyHeld', value: (v, r) => (2 * r.f) / 3 },
        { name: 'wholeDepth', value: (v, r) => 2 * r.f },
        { name: 'averageHeating', value: (v, r) => 0.01 * v.E * v.q * 2 },
        { name: 'halfOnly', value: (v, r) => r.f / 2 },
        { name: 'fullStrain', value: (v, r) => (4 * r.f) / 3 * 1.25 },
        { name: 'quarter', value: (v, r) => r.f / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `The girder bends evenly with a curvature of κ = 10 × 10⁻⁶(${v.q})/${v.h} = ${g(1e6 * r.k)} × 10⁻⁶ per m. Over the whole length of ${2 * v.L} m, the rise at the middle is κ(2L)²/8 = ${g(1e6 * r.k)} × 10⁻⁶(${2 * v.L})²/8 = ${g(r.d / 1000)} m = ${say(r.d)} mm.`,
    `The support must push this back: R(2L)³/(48EI) = ${g(r.d / 1000)} m. EI = ${g(r.EI / 1e6)} × 10⁶ kN·m². R = 48(${g(r.EI / 1e6)} × 10⁶)(${g(r.d / 1000)})/(${2 * v.L})³ = ${say(r.R)} kN. In the real bridge the weight is much larger than this, so the reaction there only becomes smaller.`,
    `Each end support pushes up with ${g(r.R / 2)} kN, so over the middle support M = ${g(r.R / 2)}(${v.L}) = ${g(r.M)} kN·m, with tension at the bottom. f = M(h/2)/I = ${g(r.M)}(${g(v.h / 2)})/${g(v.I / 1000)} = ${g(1000 * r.f)} kN/m² = ${say(r.f)} MPa. Concrete cracks at about 3 MPa, so the sun alone uses up a good part of its tensile strength.`,
  ],

  refs: ['Theory of structures: consistent deformation, temperature effects'],

  // Hand-solved: 20; 75; 1.875.
  reference_instance: { vars: { L: 20, h: 1.2, q: 12, E: 25, I: 200 }, answers: ['20.0', '75.0', '2.25'] },

  status: 'verified',
  bank_version: null,
};
