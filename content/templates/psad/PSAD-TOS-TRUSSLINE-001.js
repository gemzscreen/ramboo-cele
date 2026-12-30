// PSAD-TOS-TRUSSLINE-001 — truss bridge under a moving load: largest shear in a panel, force in its diagonal and in its bottom chord.
// Situation. Original scenario and wording (ROADMAP §3).
import { trussLine } from '../../../js/models/trussLine.js';
import { figTrussLine } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-TRUSSLINE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Truss bridge under a moving load: largest shear in a panel, force in its diagonal and in its bottom chord',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    p: { min: 3, max: 6, step: 0.5, unit: 'm' },
    h: { min: 3, max: 6, step: 0.5, unit: 'm' },
    w: { min: 8, max: 20, step: 1, unit: 'kN/m' },
    P: { min: 40, max: 150, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the diagonals are not too flat or steep', test: (v) => v.h >= 0.75 * v.p && v.h <= 1.4 * v.p },
  ],

  stem: 'A truss bridge has six equal panels of {p} m and parallel chords {h} m apart. The deck rests on the joints of the bottom chord. The live load is {w} kN/m, which can cover any part of the span, together with one load of {P} kN that can stand anywhere. Look at the third panel, between bottom joints 2 and 3. The truss is simply supported at joints 0 and 6, and the diagonal of this panel runs from top joint 2 down to bottom joint 3. The uniform load may end inside a panel. Count the live load only.',

  figure: figTrussLine,
  model: trussLine,
  live: null,

  items: [
    {
      ask: 'Determine the largest shear that the live load can cause in this panel.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'loadedToJoint', value: (v, r) => (3 * v.p * v.w * 0.5) / 2 + v.P / 2 },
        { name: 'wholeSpan', value: (v, r) => v.p * v.w * 0.5 + v.P / 2 },
        { name: 'otherSign', value: (v, r) => 0.4 * v.p * v.w + v.P / 3 },
        { name: 'ordinateTwoThirds', value: (v, r) => 0.9 * v.p * v.w + (2 * v.P) / 3 },
        { name: 'uniformOnly', value: (v, r) => 0.9 * v.p * v.w },
        { name: 'fourPanels', value: (v, r) => (4 * v.p * v.w * 0.5) / 2 + (2 * v.P) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the largest tension in the diagonal of this panel.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sameAsShear', value: (v, r) => r.V },
        { name: 'byThePanel', value: (v, r) => (r.V * Math.hypot(v.p, v.h)) / v.p },
        { name: 'levelPart', value: (v, r) => (r.V * v.p) / v.h },
        { name: 'timesSine', value: (v, r) => (r.V * v.h) / Math.hypot(v.p, v.h) },
        { name: 'uniformOnly', value: (v, r) => (0.9 * v.p * v.w * Math.hypot(v.p, v.h)) / v.h },
        { name: 'otherSign', value: (v, r) => ((0.4 * v.p * v.w + v.P / 3) * Math.hypot(v.p, v.h)) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'Determine the largest tension in the bottom chord of this panel.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atMidspan', value: (v, r) => (4.5 * v.p * v.p * v.w + 1.5 * v.p * v.P) / v.h },
        { name: 'atFirstJoint', value: (v, r) => (2.5 * v.p * v.p * v.w + (5 / 6) * v.p * v.P) / v.h },
        { name: 'uniformOnly', value: (v, r) => (4 * v.p * v.p * v.w) / v.h },
        { name: 'byThePanel', value: (v, r) => (4 * v.p * v.p * v.w + (4 / 3) * v.p * v.P) / v.p },
        { name: 'halfLoad', value: (v, r) => (2 * v.p * v.p * v.w + (4 / 3) * v.p * v.P) / v.h },
        { name: 'wholeLoadMoment', value: (v, r) => (4 * v.p * v.p * v.w + 2 * v.p * v.P) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `The influence line of the shear in the panel is −2/6 at joint 2 and +3/6 at joint 3, and straight between them. It passes zero ${v.p}(2/6)/(5/6) = ${g(r.z)} m after joint 2. The positive part is ${g(3.6 * v.p)} m long, and its area is ½(${g(3.6 * v.p)})(0.5) = ${g(0.9 * v.p)} m. V = ${v.w}(${g(0.9 * v.p)}) + ${v.P}(0.5) = ${say(r.V)} kN.`,
    `The diagonal alone carries the shear, since the chords are level: ${g(r.V)}√(${v.p}² + ${v.h}²)/${v.h} = ${say(r.D)} kN.`,
    `Take moments about top joint 2. The influence line of the moment at joint 2 is a triangle with a peak of ${g(2 * v.p)}(${g(4 * v.p)})/${g(6 * v.p)} = ${g((4 * v.p) / 3)} m and an area of ${g(4 * v.p * v.p)} m². M = ${v.w}(${g(4 * v.p * v.p)}) + ${v.P}(${g((4 * v.p) / 3)}) = ${g(r.C * v.h)} kN·m, and the chord takes ${g(r.C * v.h)}/${v.h} = ${say(r.C)} kN. Here the load must cover the whole span, not only a part of it.`,
  ],

  refs: ['Theory of structures: influence lines of trusses'],

  // Hand-solved: 66; 110; 320.
  reference_instance: { vars: { p: 4, h: 3, w: 10, P: 60 }, answers: ['66.0', '110', '320'] },

  status: 'verified',
  bank_version: null,
};
