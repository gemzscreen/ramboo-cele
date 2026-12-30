// PSAD-RC-WALLBEAMS-001 — concrete wall that carries roof beams: length of wall for one beam, design strength, spacing of the horizontal bars.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamsOnWall } from '../../../js/models/beamsOnWall.js';
import { figBeamsOnWall } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-WALLBEAMS-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.concrete-steel-provisions',
  archetype: 'Concrete wall that carries roof beams: length of wall for one beam, design strength, spacing of the horizontal bars',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 150, max: 200, step: 10, unit: 'mm' },
    B: { min: 200, max: 350, step: 25, unit: 'mm' },
    s: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    H: { min: 2.8, max: 4, step: 0.1, unit: 'm' },
    k: { min: 0.8, max: 1, step: 0.2, unit: '' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the wall is thick enough for the simplified method', test: (v) => 1000 * v.H <= 25 * v.h },
    { rule: 'the beams are farther apart than the working length', test: (v) => 1000 * v.s >= v.B + 4 * v.h + 100 },
  ],

  stem: 'A concrete wall {h} mm thick and {H} m high between its supports carries roof beams that stand {s} m apart. Each beam rests on the full thickness of the wall over a width of {B} mm, and its load passes through the middle third of the wall. The wall is held at the top and the bottom, with an effective length factor of {k}. f′<sub>c</sub> = {fc} MPa. Use the simplified method of NSCP 2015 with φ = 0.65. The bearing stress under each beam is checked separately.',

  figure: figBeamsOnWall,
  model: beamsOnWall,
  live: null,

  items: [
    {
      ask: 'What length of wall may be counted for one beam?',
      pick: 'b', unit: 'mm', sig: 3,
      distractors: [
        { name: 'beamSpacing', value: (v, r) => 1000 * v.s },
        { name: 'seatOnly', value: (v, r) => v.B },
        { name: 'twoThick', value: (v, r) => v.B + 2 * v.h },
        { name: 'leftOutSeat', value: (v, r) => 4 * v.h },
        { name: 'eightThick', value: (v, r) => v.B + 8 * v.h },
        { name: 'sixThick', value: (v, r) => v.B + 6 * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
    {
      ask: 'Determine the design axial strength of this length of wall.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHeight', value: (v, r) => r.P / r.c },
        { name: 'nominal', value: (v, r) => r.P / 0.65 },
        { name: 'likeColumn', value: (v, r) => (0.8 * 0.65 * 0.85 * v.fc * r.b * v.h) / 1000 },
        { name: 'notSquared', value: (v, r) => (0.3575 * v.fc * r.b * v.h * (1 - Math.sqrt(1 - r.c))) / 1000 },
        { name: 'seatOnly', value: (v, r) => (r.P * v.B) / r.b },
        { name: 'wholeSpacing', value: (v, r) => (r.P * 1000 * v.s) / r.b },
        { name: 'otherFactor', value: (v, r) => (0.3575 * v.fc * r.b * v.h * (1 - (1 - r.c) * (v.k === 1 ? 0.64 : 1.5625))) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'For this cast-in-place wall with Grade 420 bars, the least horizontal steel is 0.0020 of the wall section. How far apart may 12 mm bars be placed in one layer?',
      pick: 'sb', unit: 'mm', sig: 3,
      distractors: [
        { name: 'verticalRatio', value: (v, r) => (r.sb * 0.002) / 0.0012 },
        { name: 'ratioTwentyFive', value: (v, r) => (r.sb * 0.002) / 0.0025 },
        { name: 'twoLayers', value: (v, r) => 2 * r.sb },
        { name: 'halfOnly', value: (v, r) => r.sb / 2 },
        { name: 'squareBars', value: (v, r) => 144 / (0.002 * v.h) },
        { name: 'threeThick', value: (v, r) => 3 * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.sb) >= 0.03 * r.sb,
    },
  ],

  solution: (v, r) => [
    `The load spreads into the wall. The code counts the width of the seat plus 4 times the thickness, but not more than the distance between the beams: ${v.B} + 4(${v.h}) = ${say(r.b)} mm.`,
    `φP<sub>n</sub> = 0.55φf′<sub>c</sub>A<sub>g</sub>[1 − (kℓ<sub>c</sub>/32h)²] = 0.55(0.65)(${v.fc})(${r.b})(${v.h})[1 − (${g(1000 * v.k * v.H)}/${32 * v.h})²]/1000 = ${say(r.P)} kN. The bracket is ${g(r.c)} and covers slenderness, while 0.55 covers a load that stands off the center by up to a sixth of the thickness. The bearing right under the seat has its own limit: 0.65(0.85)(${v.fc})(${v.B})(${v.h})/1000 = ${g((0.5525 * v.fc * v.B * v.h) / 1000)} kN.`,
    `One meter of height needs 0.0020(1000)(${v.h}) = ${2 * v.h} mm². A bar has 113.1 mm²: 1000(113.1)/${2 * v.h} = ${say(r.sb)} mm. This is below the limits of 3 times the thickness and 450 mm.`,
  ],

  refs: ['NSCP 2015, Section 411.5.3 (simplified design of walls)', 'NSCP 2015, Section 411.2.3 (length of wall for a load)', 'NSCP 2015, Section 411.6 (least reinforcement)'],

  // Hand-solved: 1000; 1500; 283.
  reference_instance: { vars: { h: 200, B: 250, s: 2.5, H: 3.2, k: 1, fc: 28 }, answers: ['1050', '1580', '283'] },

  status: 'verified',
  bank_version: null,
};
