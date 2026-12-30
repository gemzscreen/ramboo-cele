// PSAD-TOS-GERBER-001 — beam with an internal hinge: roller reaction, reaction and moment at the fixed end.
// Situation. Original scenario and wording (ROADMAP §3).
import { gerberBeam } from '../../../js/models/gerberBeam.js';
import { figGerberBeam } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-GERBER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Beam with an internal hinge: roller reaction, reaction and moment at the fixed end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    b: { min: 4, max: 8, step: 0.5, unit: 'm' },
    w: { min: 10, max: 30, step: 2, unit: 'kN/m' },
    P: { min: 20, max: 80, step: 5, unit: 'kN' },
  },
  constraints: [
  ],

  stem: 'Beam ABC is fixed at A and rests on a roller at C. An internal hinge at B is {a} m from A and {b} m from C. The whole beam carries a uniform load of {w} kN/m, and a load of {P} kN acts midway between B and C.',

  figure: figGerberBeam,
  model: gerberBeam,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at C.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPointLoad', value: (v, r) => (v.w * v.b) / 2 },
        { name: 'gaveWholeLoad', value: (v, r) => 2 * r.C },
        { name: 'usedWholeBeam', value: (v, r) => (v.w * (v.a + v.b) + v.P) / 2 },
        { name: 'leftOutUniformLoad', value: (v, r) => v.P / 2 },
        { name: 'addedWholePointLoad', value: (v, r) => (v.w * v.b) / 2 + v.P },
        { name: 'tookThreeEighths', value: (v, r) => 0.75 * r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.05 * Math.abs(r.C),
    },
    {
      ask: 'Determine the vertical reaction at A.',
      pick: 'A', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHingeForce', value: (v, r) => v.w * v.a },
        { name: 'gaveHingeForce', value: (v, r) => r.C },
        { name: 'gaveWholeLoad', value: (v, r) => r.A + r.C },
        { name: 'usedHalfOfWholeLoad', value: (v, r) => (r.A + r.C) / 2 },
        { name: 'leftOutPointLoad', value: (v, r) => v.w * v.a + (v.w * v.b) / 2 },
        { name: 'usedHalfOfOwnLoad', value: (v, r) => (v.w * v.a) / 2 + r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.05 * Math.abs(r.A),
    },
    {
      ask: 'Determine the moment at A.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutHingeForce', value: (v, r) => (v.w * v.a * v.a) / 2 },
        { name: 'leftOutOwnLoad', value: (v, r) => r.C * v.a },
        { name: 'leftOutHalf', value: (v, r) => v.w * v.a * v.a + r.C * v.a },
        { name: 'subtractedHingeForce', value: (v, r) => Math.abs(r.C * v.a - (v.w * v.a * v.a) / 2) },
        { name: 'gaveMomentUnderLoad', value: (v, r) => r.Mp },
        { name: 'tookHalfOfHingeForce', value: (v, r) => (v.w * v.a * v.a + r.C * v.a) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * Math.abs(r.M),
    },
  ],

  solution: (v, r) => [
    `The hinge carries no moment, so BC is a simple beam: C = [${v.w}(${v.b}) + ${v.P}]/2 = ${say(r.C)} kN. The hinge brings the same force to the end of AB.`,
    `Part AB: A = ${v.w}(${v.a}) + ${g(r.C)} = ${say(r.A)} kN.`,
    `Moment at A: ${v.w}(${v.a})²/2 + ${g(r.C)}(${v.a}) = ${say(r.M)} kN·m, with tension at the top of the beam.`,
  ],

  refs: ['Theory of structures: determinate beams with an internal hinge'],

  // Hand-solved: (120 + 40)/2 = 80.0; 60 + 80 = 140; 90 + 240 = 330.
  reference_instance: { vars: { a: 3, b: 6, w: 20, P: 40 }, answers: ['80.0', '140', '330'] },

  status: 'verified',
  bank_version: null,
};
