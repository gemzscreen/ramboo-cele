// PSAD-TOS-HUNGGIRDER-001 — cable with a hinged girder that stiffens it: level pull, pull of the hangers, moment under a load.
// Situation. Original scenario and wording (ROADMAP §3).
import { hungGirder } from '../../../js/models/hungGirder.js';
import { figHungGirder } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-HUNGGIRDER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Cable with a hinged girder that stiffens it: level pull, pull of the hangers, moment under a load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 60, max: 160, step: 10, unit: 'm' },
    d: { min: 6, max: 18, step: 1, unit: 'm' },
    a: { min: 10, max: 60, step: 5, unit: 'm' },
    P: { min: 60, max: 400, step: 20, unit: 'kN' },
  },
  constraints: [
    { rule: 'a usual dip', test: (v) => v.d >= 0.09 * v.L && v.d <= 0.13 * v.L },
    { rule: 'the load is between A and the hinge', test: (v) => v.a >= 0.12 * v.L && v.a <= 0.4 * v.L && Math.abs(v.a / v.L - 0.25) >= 0.02 },
  ],

  stem: 'A small suspension bridge has a cable with a span of {L} m and a dip of {d} m at mid-span. Both ends of the cable are at the same height. Closely spaced hangers join it to a straight girder of the same span. The girder has a pin at A, a roller at B and a hinge at mid-span. Its hangers all pull with the same force per meter, so the cable is a parabola. A load of {P} kN now stands on the girder, {a} m from A. Take the effect of this load only.',

  figure: figHungGirder,
  model: hungGirder,
  live: null,

  items: [
    {
      ask: 'Determine the level pull of the cable.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atLoad', value: (v, r) => r.S / v.d },
        { name: 'midLoad', value: (v, r) => (v.P * v.L) / (4 * v.d) },
        { name: 'noHalf', value: (v, r) => 2 * r.H },
        { name: 'largest', value: (v, r) => r.T },
        { name: 'spread', value: (v, r) => (v.P * v.L) / (8 * v.d) },
        { name: 'farPart', value: (v, r) => (v.P * (v.L - v.a)) / (2 * v.d) },
        { name: 'allLoad', value: (v, r) => v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the pull of the hangers on each meter of the girder.',
      pick: 'q', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'allLoad', value: (v, r) => v.P / v.L },
        { name: 'halfLoad', value: (v, r) => v.P / (2 * v.L) },
        { name: 'noTwo', value: (v, r) => r.q / 2 },
        { name: 'twice', value: (v, r) => 2 * r.q },
        { name: 'byDip', value: (v, r) => r.H / v.L },
        { name: 'atLoad', value: (v, r) => (8 * r.S) / (v.L * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the bending moment in the girder under the load.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noCable', value: (v, r) => r.S },
        { name: 'cablePart', value: (v, r) => r.S - r.M },
        { name: 'fullDip', value: (v, r) => Math.abs(r.S - r.H * v.d) },
        { name: 'hingeMoment', value: (v, r) => (v.P * v.a) / 2 },
        { name: 'half', value: (v, r) => r.M / 2 },
        { name: 'quarter', value: (v, r) => r.S * (1 - v.a / v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `The hinge carries no moment, so the cable must take the whole moment at mid-span: Hd = P(a)/2. H = ${v.P}(${v.a})/(2 × ${v.d}) = ${say(r.H)} kN.`,
    `A parabola under a uniform pull q has H = qL²/(8d). So q = 8(${g(r.H)})(${v.d})/${v.L}² = ${say(r.q)} kN/m.`,
    `Without the cable the moment would be ${v.P}(${v.a})(${v.L - v.a})/${v.L} = ${g(r.S)} kN·m. The cable takes off Hy, where y = 4(${v.d})(${v.a})(${v.L - v.a})/${v.L}² = ${g((4 * v.d * v.a * (v.L - v.a)) / (v.L * v.L))} m is its depth below the supports at the load: M = ${g(r.S)} − ${g(r.S - r.M)} = ${say(r.M)} kN·m. The girder spreads the load over the hangers, and bends for it.`,
  ],

  refs: ['Theory of structures: cables with a stiffening girder'],

  // Hand-solved: 100 m, 10 m, 30 m, 200 kN: 300; 2.40; 1680.
  reference_instance: { vars: { L: 100, d: 10, a: 30, P: 200 }, answers: ['300', '2.40', '1680'] },

  status: 'verified',
  bank_version: null,
};
