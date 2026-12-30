// PSAD-SOM-TWOAXES-001 — steel post that can buckle two ways: both loads, distance of the braces.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracedWeakAxis } from '../../../js/models/bracedWeakAxis.js';
import { figTwoAxes } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-TWOAXES-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.column-buckling',
  archetype: 'Steel post that can buckle two ways: both loads, distance of the braces',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ix: { min: 60, max: 320, step: 5, unit: '× 10⁶ mm⁴' },
    Iy: { min: 5, max: 40, step: 1, unit: '× 10⁶ mm⁴' },
    L: { min: 6, max: 9, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'weak-axis braces are needed', test: (v) => v.Iy <= 0.2 * v.Ix && v.Iy >= 0.05 * v.Ix },
    { rule: 'long posts', test: (v) => { let r; try { r = bracedWeakAxis(v); } catch { return false; } return r.Px >= 400; } },
  ],

  stem: 'A steel post of a shed is {L} m high, with I<sub>x</sub> = {Ix} × 10⁶ mm⁴, I<sub>y</sub> = {Iy} × 10⁶ mm⁴ and E = 200 GPa. Across the shed nothing holds the top. The post stands there as a cantilever from a fixed base, and it bends about its strong axis. Along the shed, wall beams hold the top, and the base acts as a pin. There the post bends about its weak axis. Assume that the steel stays elastic.',

  figure: figTwoAxes,
  model: bracedWeakAxis,
  live: null,

  items: [
    {
      ask: 'Determine the critical load for buckling about the strong axis.',
      pick: 'Px', unit: 'kN', sig: 3,
      distractors: [
        { name: 'bothPinned', value: (v, r) => 4 * r.Px },
        { name: 'oneFixed', value: (v, r) => (4 * r.Px) / 0.49 },
        { name: 'bothFixed', value: (v, r) => 16 * r.Px },
        { name: 'factorOnce', value: (v, r) => 2 * r.Px },
        { name: 'weakAxis', value: (v, r) => (r.Px * v.Iy) / v.Ix },
        { name: 'piOnce', value: (v, r) => r.Px / Math.PI },
        { name: 'twoAxesAdded', value: (v, r) => (r.Px * (v.Ix + v.Iy)) / v.Ix },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Px) >= 0.03 * r.Px,
    },
    {
      ask: 'Determine the critical load for buckling about the weak axis, without braces between the base and the top.',
      pick: 'Py', unit: 'kN', sig: 3,
      distractors: [
        { name: 'cantilever', value: (v, r) => r.Py / 4 },
        { name: 'oneFixed', value: (v, r) => r.Py / 0.49 },
        { name: 'strongAxis', value: (v, r) => (r.Py * v.Ix) / v.Iy },
        { name: 'bothFixed', value: (v, r) => 4 * r.Py },
        { name: 'factorOnce', value: (v, r) => r.Py / 2 },
        { name: 'piOnce', value: (v, r) => r.Py / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Py) >= 0.03 * r.Py,
    },
    {
      ask: 'Wall beams between the base and the top can hold the post against weak-axis buckling. What is the largest distance between them if the weak axis must not govern?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'sameFactor', value: (v, r) => r.s / 2 },
        { name: 'noRoot', value: (v, r) => (2 * v.L * v.Iy) / v.Ix },
        { name: 'halfHeight', value: (v, r) => v.L / 2 },
        { name: 'fourTimes', value: (v, r) => 2 * r.s },
        { name: 'thirdHeight', value: (v, r) => v.L / 3 },
        { name: 'differenceOfAxes', value: (v, r) => v.L * Math.sqrt(1 - v.Iy / v.Ix) },
        { name: 'rootOfFactor', value: (v, r) => r.s / Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `For a cantilever the effective length is 2L = ${g(2 * v.L)} m. P = π²EI<sub>x</sub>/(2L)² = π²(200)(${v.Ix})/${g(2 * v.L)}² = ${say(r.Px)} kN, with I in 10⁶ mm⁴ and the length in m.`,
    `The post is held at both ends, so the effective length is L. P = π²(200)(${v.Iy})/${v.L}² = ${say(r.Py)} kN. ${r.Py < r.Px ? 'This is the smaller load, so the post buckles along the shed.' : 'This is not the smaller load.'}`,
    `Set both loads equal: π²EI<sub>y</sub>/s² = π²EI<sub>x</sub>/(2L)². So s = 2L√(I<sub>y</sub>/I<sub>x</sub>) = ${g(2 * v.L)}√(${v.Iy}/${v.Ix}) = ${say(r.s)} m. With equal spaces this means ${Math.ceil(v.L / r.s - 1e-9)} spaces of ${g(v.L / Math.ceil(v.L / r.s - 1e-9))} m.`,
  ],

  refs: ['Strength of materials: Euler buckling about two axes'],

  // Hand-solved: 200 and 20, 6 m: 40 000 pi^2/144 = 2741.56; 4000 pi^2/36 = 1096.62; 12 sqrt(0.1) = 3.79473.
  reference_instance: { vars: { Ix: 200, Iy: 20, L: 6 }, answers: ['2740', '1100', '3.79'] },

  status: 'verified',
  bank_version: null,
};
