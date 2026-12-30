// PSAD-TOS-KNEEBENT-001 — shed bent with knee braces: upright reaction, moment in a post, force in a brace.
// Situation. Original scenario and wording (ROADMAP §3).
import { kneeBent } from '../../../js/models/kneeBent.js';
import { figKneeBent } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-KNEEBENT-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Shed bent with knee braces: upright reaction, moment in a post, force in a brace',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 8, max: 40, step: 1, unit: 'kN' },
    h: { min: 3.2, max: 5.4, step: 0.2, unit: 'm' },
    c: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    s: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
    L: { min: 6, max: 10, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'brace and beam are in proportion', test: (v) => v.c >= 0.2 * v.h && v.c <= 0.36 * v.h && v.s <= 0.25 * v.L },
    { rule: 'the brace is not at 45°', test: (v) => Math.abs(v.s - v.c) >= 0.2 },
  ],

  stem: 'An open shed has bents of two posts and a beam. The posts stand {L} m apart on hinged feet, and the beam is pinned to their tops, {h} m above the feet. On each side a knee brace, pinned at both ends, joins the post {c} m below the beam to the beam {s} m from the post. The posts are continuous. Wind pushes with {F} kN at the level of the beam. Assume that both feet take the same level force, and neglect the weight.',

  figure: figKneeBent,
  model: kneeBent,
  live: null,

  items: [
    {
      ask: 'Determine the upright reaction that the wind causes at each foot.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'half', value: (v, r) => r.V / 2 },
        { name: 'belowBrace', value: (v, r) => (v.F * (v.h - v.c)) / v.L },
        { name: 'halfHeight', value: (v, r) => (v.F * v.h) / (2 * (v.L - v.s)) },
        { name: 'spanLessBraces', value: (v, r) => (v.F * v.h) / (v.L - 2 * v.s) },
        { name: 'double', value: (v, r) => 2 * r.V },
        { name: 'halfForce', value: (v, r) => v.F / 2 },
        { name: 'spanLessOne', value: (v, r) => (v.F * v.h) / (v.L - v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the largest bending moment in a post.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'wholeForce', value: (v, r) => v.F * (v.h - v.c) },
        { name: 'wholeHeight', value: (v, r) => (v.F * v.h) / 2 },
        { name: 'fixedFeet', value: (v, r) => (v.F * (v.h - v.c)) / 4 },
        { name: 'braceDrop', value: (v, r) => (v.F * v.c) / 2 },
        { name: 'halfHeight', value: (v, r) => (v.F * v.h) / 4 },
        { name: 'simpleBeam', value: (v, r) => (v.F * (v.h - v.c) * v.c) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the force in a knee brace.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => r.H },
        { name: 'onePostTakesAll', value: (v, r) => 2 * r.B },
        { name: 'turned', value: (v, r) => (r.H * r.l) / v.c },
        { name: 'belowBrace', value: (v, r) => (v.F * (v.h - v.c) * r.l) / (2 * v.c * v.s) },
        { name: 'shareOnly', value: (v, r) => ((v.F / 2) * r.l) / v.s },
        { name: 'uprightPart', value: (v, r) => (r.H * v.c) / v.s },
        { name: 'half', value: (v, r) => r.B / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
  ],

  solution: (v, r) => [
    `Moments of the whole bent about one foot: V(${v.L}) = ${v.F}(${v.h}), so V = ${say(r.V)} kN, down on the side of the wind and up on the other side.`,
    `Each foot takes ${v.F}/2 = ${v.F / 2} kN. The post is straight and unloaded up to the brace, so the moment grows to M = ${v.F / 2}(${v.h} − ${v.c}) = ${say(r.M)} kN·m at the brace. Above the brace it falls to zero at the pinned top.`,
    `Take the post alone, with moments about its top. The upright forces pass through the top or along the post. ${v.F / 2}(${v.h}) = H(${v.c}) gives the level part of the brace force, H = ${g(r.H)} kN.`,
    `The brace is √(${v.c}² + ${v.s}²) = ${g(r.l)} m long, so its force is ${g(r.H)}(${g(r.l)}/${v.s}) = ${say(r.B)} kN: compression on one side, tension on the other. A brace joined lower on the post would have a smaller force.`,
  ],

  refs: ['Theory of structures: braced bents, pinned members'],

  // Hand-solved: 24 kN, 4 m, 1.2 m, 0.9 m, 8 m: 12; 12(2.8) = 33.6; 40(1.5/0.9) = 66.667.
  reference_instance: { vars: { F: 24, h: 4, c: 1.2, s: 0.9, L: 8 }, answers: ['12.0', '33.6', '66.7'] },

  status: 'verified',
  bank_version: null,
};
