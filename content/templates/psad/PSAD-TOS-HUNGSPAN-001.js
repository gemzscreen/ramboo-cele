// PSAD-TOS-HUNGSPAN-001 — beam with a hung span under live load: largest reaction, moment over the support, uplift.
// Situation. Original scenario and wording (ROADMAP §3).
import { hungSpan } from '../../../js/models/hungSpan.js';
import { figHungSpan } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-HUNGSPAN-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Beam with a hung span under live load: largest reaction, moment over the support, uplift',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 12, step: 0.5, unit: 'm' },
    c: { min: 1.5, max: 3, step: 0.5, unit: 'm' },
    d: { min: 4, max: 8, step: 0.5, unit: 'm' },
    w: { min: 8, max: 24, step: 1, unit: 'kN/m' },
    P: { min: 40, max: 120, step: 5, unit: 'kN' },
  },
  constraints: [
  ],

  stem: 'A beam rests on A and B, {L} m apart, and goes on {c} m beyond B to a hinge. From the hinge a second beam reaches {d} m to the support D. A uniform live load of {w} kN/m may cover any parts of the beams, and one single load of {P} kN may stand anywhere with it. Leave out the dead load.',

  figure: figHungSpan,
  model: hungSpan,
  live: null,

  items: [
    {
      ask: 'Determine the largest reaction at B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'singleAtSupport', value: (v, r) => r.RB - v.P * (r.y - 1) },
        { name: 'loadToHinge', value: (v, r) => v.P * r.y + (v.w * r.y * (v.L + v.c)) / 2 },
        { name: 'leftOutSingle', value: (v, r) => r.RB - v.P * r.y },
        { name: 'ordinateOne', value: (v, r) => v.P + (v.w * (v.L + v.c + v.d)) / 2 },
        { name: 'halfOfAll', value: (v, r) => (v.w * (v.L + v.c + v.d) + v.P) / 2 },
        { name: 'wholeAreaNoHalf', value: (v, r) => v.P * r.y + v.w * r.y * (v.L + v.c + v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.RB) >= 0.03 * r.RB,
    },
    {
      ask: 'Determine the largest negative moment at B.',
      pick: 'MB', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutHungSpan', value: (v, r) => v.P * v.c + (v.w * v.c * v.c) / 2 },
        { name: 'wholeHungLoad', value: (v, r) => v.P * v.c + (v.w * v.c * v.c) / 2 + v.w * v.d * v.c },
        { name: 'leftOutArm', value: (v, r) => v.P * v.c + (v.w * v.d * v.c) / 2 },
        { name: 'likeLongArm', value: (v, r) => v.P * (v.c + v.d) + (v.w * (v.c + v.d) ** 2) / 2 },
        { name: 'leftOutSingle', value: (v, r) => (v.w * v.c * (v.c + v.d)) / 2 },
        { name: 'singleAtMiddle', value: (v, r) => r.MB - (v.P * v.c) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.MB) >= 0.03 * r.MB,
    },
    {
      ask: 'Determine the largest uplift at A.',
      pick: 'UA', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSingle', value: (v, r) => r.UA - (v.P * v.c) / v.L },
        { name: 'loadBetweenToo', value: (v, r) => Math.abs((v.w * v.L) / 2 - r.UA) },
        { name: 'leftOutHungSpan', value: (v, r) => (v.P * v.c + (v.w * v.c * v.c) / 2) / v.L },
        { name: 'usedOverallLength', value: (v, r) => r.MB / (v.L + v.c) },
        { name: 'wholeHungLoad', value: (v, r) => (v.P * v.c + (v.w * v.c * v.c) / 2 + v.w * v.d * v.c) / v.L },
        { name: 'usedArm', value: (v, r) => r.MB / (v.c + v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.UA) >= 0.03 * r.UA,
    },
  ],

  solution: (v, r) => [
    `The influence line of the reaction at B is 0 at A, 1 at B, (${v.L} + ${v.c})/${v.L} = ${g(r.y)} at the hinge and 0 at D. Place the single load at the hinge and the uniform load everywhere: ${v.P}(${g(r.y)}) + ${v.w}(${g(r.y)})(${v.L + v.c + v.d})/2 = ${say(r.RB)} kN.`,
    `Load the arm and the hung span, with the single load at the hinge. The hinge then receives ${v.P} + ${v.w}(${v.d})/2 = ${g(v.P + (v.w * v.d) / 2)} kN. M = ${g(v.P + (v.w * v.d) / 2)}(${v.c}) + ${v.w}(${v.c})²/2 = ${say(r.MB)} kN·m.`,
    `With the same loads and nothing between A and B, A is pulled up with M/L = ${g(r.MB)}/${v.L} = ${say(r.UA)} kN. The dead load must hold this down, or A must be anchored.`,
  ],

  refs: ['Theory of structures: influence lines of beams with hinges'],

  // Hand-solved: 100 + 150; 160 + 120; 280/8.
  reference_instance: { vars: { L: 8, c: 2, d: 6, w: 15, P: 80 }, answers: ['250', '280', '35.0'] },

  status: 'verified',
  bank_version: null,
};
