// PSAD-TOS-TWOHINGEARCH-001 — parabolic arch with two hinges and one load: reaction, thrust, moment under the load.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoHingeArch } from '../../../js/models/twoHingeArch.js';
import { figTwoHingeArch } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-TWOHINGEARCH-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Parabolic arch with two hinges and one load: reaction, thrust, moment under the load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 24, max: 60, step: 2, unit: 'm' },
    h: { min: 4, max: 12, step: 0.5, unit: 'm' },
    a: { min: 6, max: 20, step: 1, unit: 'm' },
    P: { min: 50, max: 300, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'a usual rise', test: (v) => v.h >= 0.14 * v.L && v.h <= 0.25 * v.L },
    { rule: 'the load is off the middle', test: (v) => v.a >= 0.2 * v.L && v.a <= 0.4 * v.L },
  ],

  stem: 'A steel arch over a market hall is a parabola with a span of {L} m and a rise of {h} m. It has hinges at its feet A and B, which cannot move, and no hinge at the top. Neglect the weight of the arch. A load of {P} kN hangs from the arch {a} m from A. For this arch the thrust is H = (5PL/8h)(k − 2k³ + k⁴), where k is the distance of the load from A divided by the span. The height of the arch at a distance x from A is 4hx(L − x)/L².',

  figure: figTwoHingeArch,
  model: twoHingeArch,
  live: null,

  items: [
    {
      ask: 'Determine the vertical reaction at A.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atB', value: (v, r) => v.P - r.V },
        { name: 'half', value: (v, r) => v.P / 2 },
        { name: 'whole', value: (v, r) => v.P },
        { name: 'mean', value: (v, r) => (r.V + v.P) / 2 },
        { name: 'square', value: (v, r) => v.P * (1 - r.k) ** 2 },
        { name: 'fixedEnds', value: (v, r) => v.P * (1 - r.k) ** 2 * (1 + 2 * r.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the thrust of the arch.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'threeHinges', value: (v, r) => (v.P * v.a) / (2 * v.h) },
        { name: 'firstTerm', value: (v, r) => ((5 * v.P * v.L) / (8 * v.h)) * r.k },
        { name: 'twoTerms', value: (v, r) => ((5 * v.P * v.L) / (8 * v.h)) * (r.k - 2 * r.k ** 3) },
        { name: 'loadAtTop', value: (v, r) => (25 * v.P * v.L) / (128 * v.h) },
        { name: 'simpleMoment', value: (v, r) => r.S / v.h },
        { name: 'half', value: (v, r) => r.H / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the bending moment in the arch under the load.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => r.S },
        { name: 'riseForHeight', value: (v, r) => Math.abs(r.S - r.H * v.h) },
        { name: 'thrustPart', value: (v, r) => r.H * r.y },
        { name: 'threeHinges', value: (v, r) => r.S - ((v.P * v.a) / (2 * v.h)) * r.y },
        { name: 'halfHeight', value: (v, r) => r.S - (r.H * r.y) / 2 },
        { name: 'otherReaction', value: (v, r) => (v.P - r.V) * v.a },
        { name: 'half', value: (v, r) => r.M / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `Moments about B: V<sub>A</sub> = ${v.P}(${v.L} − ${v.a})/${v.L} = ${say(r.V)} kN. The thrust passes through B and does not count.`,
    `k = ${v.a}/${v.L} = ${g(r.k)} and k − 2k³ + k⁴ = ${g(r.k - 2 * r.k ** 3 + r.k ** 4)}. H = 5(${v.P})(${v.L})/(8 × ${v.h}) × ${g(r.k - 2 * r.k ** 3 + r.k ** 4)} = ${say(r.H)} kN.`,
    `The arch is ${g(r.y)} m high under the load. M = ${g(r.V)}(${v.a}) − ${g(r.H)}(${g(r.y)}) = ${g(r.S)} − ${g(r.H * r.y)} = ${say(r.M)} kN·m. The thrust takes away ${g((100 * r.H * r.y) / r.S)}% of the moment of a simple beam. If the feet moved apart, H would fall and the moment would grow.`,
  ],

  refs: ['Theory of structures: two-hinged arches'],

  // Hand-solved: 40 m, 8 m, 10 m, 120 kN: 90; 83.496; 399.02.
  reference_instance: { vars: { L: 40, h: 8, a: 10, P: 120 }, answers: ['90.0', '83.5', '399'] },

  status: 'verified',
  bank_version: null,
};
