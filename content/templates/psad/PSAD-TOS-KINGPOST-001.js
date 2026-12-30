// PSAD-TOS-KINGPOST-001 — timber beam held at its middle by a post on two rods: force in the post, pull in a rod, largest compression.
// Situation. Original scenario and wording (ROADMAP §3).
import { kingPost } from '../../../js/models/kingPost.js';
import { figKingPost } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-KINGPOST-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Timber beam held at its middle by a post on two rods: force in the post, pull in a rod, largest compression',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 8, step: 0.5, unit: 'm' },
    a: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    w: { min: 6, max: 16, step: 1, unit: 'kN/m' },
    b: { min: 150, max: 200, step: 25, unit: 'mm' },
    d: { min: 200, max: 300, step: 25, unit: 'mm' },
  },
  constraints: [
    { rule: 'the stress is 4 to 11 MPa', test: (v) => { let r; try { r = kingPost(v); } catch { return false; } return r.s >= 4 && r.s <= 11; } },
    { rule: 'the rods are not too flat', test: (v) => v.a >= 0.1 * v.L },
  ],

  stem: 'A timber beam {b} mm wide and {d} mm deep spans {L} m and carries {w} kN/m, its own weight included. A post stands under its middle on two steel rods that run to the ends of the beam. Take the rods and the axis of the beam as meeting at the supports, with the rods meeting {a} m below this axis at the foot of the post. The rods are tightened until the middle of the beam is level with its ends. The beam is one piece from end to end.',

  figure: figKingPost,
  model: kingPost,
  live: null,

  items: [
    {
      ask: 'Determine the force in the post.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHalfLoad', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'usedWholeLoad', value: (v, r) => v.w * v.L },
        { name: 'usedThreeEighths', value: (v, r) => (3 * v.w * v.L) / 8 },
        { name: 'usedEndShare', value: (v, r) => (3 * v.w * v.L) / 16 },
        { name: 'usedQuarter', value: (v, r) => (v.w * v.L) / 4 },
        { name: 'usedOneSpan', value: (v, r) => (5 * v.w * v.L) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.05 * Math.abs(r.R),
    },
    {
      ask: 'Determine the pull in each rod.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholePostOnOne', value: (v, r) => 2 * r.T },
        { name: 'gaveBeamPush', value: (v, r) => r.N },
        { name: 'usedTangentInverted', value: (v, r) => Math.hypot(r.R / 2, (r.R * v.a) / v.L) },
        { name: 'usedHalfLoadPost', value: (v, r) => 0.8 * r.T },
        { name: 'gaveHalfPost', value: (v, r) => r.R / 2 },
        { name: 'usedWholeSpan', value: (v, r) => Math.hypot(r.R / 2, 2 * r.N) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the largest compressive stress in the beam, over the post or anywhere else.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutPush', value: (v, r) => r.sb },
        { name: 'leftOutBending', value: (v, r) => r.sa },
        { name: 'simpleBeam', value: (v, r) => 4 * r.sb + r.sa },
        { name: 'subtracted', value: (v, r) => Math.abs(r.sb - r.sa) },
        { name: 'usedPullOfRod', value: (v, r) => r.sb + (1000 * r.T) / (v.b * v.d) + r.sa },
        { name: 'usedPositiveMoment', value: (v, r) => r.sa + (9 * r.sb) / 16 },
        { name: 'usedTwelve', value: (v, r) => r.sa + r.sb / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The beam acts as two equal spans of ${v.L / 2} m over a support that does not move. The middle support takes 10/8 of the load of one span: 1.25(${v.w})(${v.L / 2}) = ${say(r.R)} kN.`,
    `At the foot of the post the two rods carry ${g(r.R)} kN upward, ${g(r.R / 2)} kN each. The rods drop ${v.a} m in ${v.L / 2} m, so the level part is ${g(r.R / 2)}(${v.L / 2}/${v.a}) = ${g(r.N)} kN. T = √(${g(r.R / 2)}² + ${g(r.N)}²) = ${say(r.T)} kN.`,
    `The level part pushes the beam together: ${g(1000 * r.N)}/(${v.b} × ${v.d}) = ${g(r.sa)} MPa. The moment over the post is w(L/2)²/8 = ${g(r.M)} kN·m, larger than in the spans: 6M/(bd²) = ${g(r.sb)} MPa. Together, at the bottom of the beam over the post: ${say(r.s)} MPa.`,
  ],

  refs: ['Theory of structures: trussed beam', 'Strength of materials: bending with axial load'],

  // Hand-solved: 45; 87.3; 10.9.
  reference_instance: { vars: { L: 6, a: 0.8, w: 12, b: 150, d: 250 }, answers: ['45.0', '87.3', '10.9'] },

  status: 'verified',
  bank_version: null,
};
