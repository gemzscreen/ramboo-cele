// PSAD-EM-MAST-001 — mast with a horizontal pull and two guy cables in space: cable tension, mast compression, angle between cables.
// Situation. Original scenario and wording (ROADMAP §3).
import { guyedMast } from '../../../js/models/guyedMast.js';
import { figGuyedMast } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-EM-MAST-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Mast with a horizontal pull and two guy cables in space: cable tension, mast compression, angle between cables',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 6, max: 24, step: 1, unit: 'kN' },
    h: { min: 6, max: 14, step: 1, unit: 'm' },
    a: { min: 3, max: 8, step: 0.5, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'cables not too steep nor too flat', test: (v) => v.h / Math.hypot(v.a, v.b) >= 0.9 && v.h / Math.hypot(v.a, v.b) <= 2.5 },
    { rule: 'a and b are not equal', test: (v) => Math.abs(v.a - v.b) >= 0.5 },
  ],

  stem: 'A vertical mast {h} m high stands on a ball-and-socket joint at its foot. A power line pulls its top with a horizontal force of {F} kN to the east. Two equal guy cables run from the top to anchors on level ground. Each anchor is {a} m west of the foot; one is {b} m to the north and the other {b} m to the south. Neglect all weights.',

  figure: figGuyedMast,
  model: guyedMast,
  live: null,

  items: [
    {
      ask: 'Determine the tension in each cable.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveBothCablesTogether', value: (v, r) => 2 * r.T },
        { name: 'solvedInThePlaneOnly', value: (v, r) => (v.F * Math.hypot(v.a, v.h)) / (2 * v.a) },
        { name: 'usedHeightForDistance', value: (v, r) => (v.F * r.len) / (2 * v.h) },
        { name: 'usedGroundDistance', value: (v, r) => (v.F * Math.hypot(v.a, v.b)) / (2 * v.a) },
        { name: 'usedSideDistance', value: (v, r) => (v.F * r.len) / (2 * v.b) },
      ],
    },
    {
      ask: 'Determine the compression in the mast.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOneCable', value: (v, r) => r.C / 2 },
        { name: 'invertedTheRatio', value: (v, r) => (v.F * v.a) / v.h },
        { name: 'usedGroundDistance', value: (v, r) => (v.F * v.h) / Math.hypot(v.a, v.b) },
        { name: 'usedSideDistance', value: (v, r) => (v.F * v.h) / v.b },
        { name: 'addedTheCableTensions', value: (v, r) => 2 * r.T },
      ],
    },
    {
      ask: 'Determine the angle between the two cables.',
      pick: 'angle', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveHalfTheAngle', value: (v, r) => r.angle / 2 },
        { name: 'gaveAngleOnTheGround', value: (v, r) => (2 * Math.atan(v.b / v.a) * 180) / Math.PI },
        { name: 'usedHeightOnly', value: (v, r) => (2 * Math.atan(v.b / v.h) * 180) / Math.PI },
        { name: 'gaveAngleWithTheMast', value: (v, r) => (Math.acos(v.h / r.len) * 180) / Math.PI },
      ],
    },
  ],

  solution: (v, r) => [
    `Length of a cable: √(${v.a}² + ${v.b}² + ${v.h}²) = ${g(r.len)} m.`,
    `At the top of the mast, east-west: 2T(${v.a}/${g(r.len)}) = ${v.F}, so T = ${f(r.T)} kN. The north-south parts cancel.`,
    `Vertical: the mast carries the downward pull of both cables, C = 2T(${v.h}/${g(r.len)}) = ${f(r.C)} kN.`,
    `The anchors are ${g(2 * v.b)} m apart, so half the angle between the cables is sin⁻¹(${v.b}/${g(r.len)}) and the whole angle is ${f(r.angle)}°.`,
  ],

  refs: ['Statics of concurrent forces in space: components in proportion to the sides of the cable’s length'],

  // Hand-solved: length 13; T = 12(13)/8 = 19.5; C = 12(12)/4 = 36; angle = 2 asin(3/13) = 26.68°.
  reference_instance: { vars: { F: 12, h: 12, a: 4, b: 3 }, answers: ['19.5', '36.0', '26.7'] },

  status: 'verified',
  bank_version: null,
};
