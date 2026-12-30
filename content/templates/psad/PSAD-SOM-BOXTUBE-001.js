// PSAD-SOM-BOXTUBE-001 — thin rectangular tube in torsion: shear stress, twist, round tube of the same steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { boxTube } from '../../../js/models/boxTube.js';
import { figBoxTube } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-BOXTUBE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Thin rectangular tube in torsion: shear stress, twist, round tube of the same steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 120, max: 260, step: 20, unit: 'mm' },
    h: { min: 160, max: 360, step: 20, unit: 'mm' },
    t: { min: 6, max: 12, step: 1, unit: 'mm' },
    T: { min: 20, max: 90, step: 5, unit: 'kN·m' },
    L: { min: 3, max: 7, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the tube is higher than wide', test: (v) => v.h >= v.b + 40 },
    { rule: 'the shear stress is 30 to 100 MPa', test: (v) => { let r; try { r = boxTube(v); } catch { return false; } return r.tau >= 30 && r.tau <= 100; } },
    { rule: 'the wall is thin', test: (v) => v.b >= 15 * v.t },
  ],

  stem: 'A closed rectangular steel tube carries a sign over a road. Measured to the middle of its walls, the section is {b} mm wide and {h} mm high, and the wall is {t} mm thick all around. A length of {L} m is twisted by a steady torque of {T} kN·m. Take G = 77 GPa, treat the wall as thin, and neglect the stress concentration at the corners.',

  figure: figBoxTube,
  model: boxTube,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress in the wall.',
      pick: 'tau', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.tau },
        { name: 'usedTwoWalls', value: (v, r) => r.tau / 2 },
        { name: 'usedRoundTubeFormula', value: (v, r) => r.tauR },
        { name: 'usedPerimeterTimesHalfHeight', value: (v, r) => (1e6 * v.T) / (v.t * (v.b + v.h) * v.h) },
        { name: 'usedTwiceTheWidthSquared', value: (v, r) => (1e6 * v.T) / (2 * v.b * v.b * v.t) },
        { name: 'usedHeightSquared', value: (v, r) => (1e6 * v.T) / (2 * v.h * v.h * v.t) },
      ],
    },
    {
      ask: 'Determine the angle of twist over the whole length.',
      pick: 'twist', unit: 'degrees', sig: 3,
      distractors: [
        { name: 'usedHalfPerimeter', value: (v, r) => r.twist / 2 },
        { name: 'usedTwoForFour', value: (v, r) => 2 * r.twist },
        { name: 'gaveRoundTube', value: (v, r) => (r.twist * r.tauR ** 2) / r.tau ** 2 },
        { name: 'usedOneShortSide', value: (v, r) => (r.twist * v.b) / (v.b + v.h) },
        { name: 'usedOneLongSide', value: (v, r) => (r.twist * v.h) / (v.b + v.h) },
      ],
    },
    {
      ask: 'The same plate could be rolled into a round tube with the same wall and the same length of wall around the section. Determine the shear stress in that tube under the same torque.',
      pick: 'tauR', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'keptSameArea', value: (v, r) => r.tau },
        { name: 'usedHalfPerimeterAsDiameter', value: (v, r) => (r.tauR * 4) / Math.PI ** 2 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.tauR },
        { name: 'usedMeanSideAsDiameter', value: (v, r) => (1e6 * v.T * 8) / (Math.PI * (v.b + v.h) ** 2 * v.t) },
        { name: 'usedShortSideAsDiameter', value: (v, r) => (1e6 * v.T * 2) / (Math.PI * v.b * v.b * v.t) },
        { name: 'usedSquareTube', value: (v, r) => (1e6 * v.T * 2) / ((v.b + v.h) ** 2 * v.t) },
      ],
    },
  ],

  solution: (v, r) => [
    `Area inside the middle line of the wall: ${v.b}(${v.h}) = ${g(r.A)} mm².`,
    `Shear flow: T/(2A) = ${v.T}(10⁶)/[2(${g(r.A)})] = ${g(r.q)} N/mm, the same in all four walls.`,
    `Shear stress: ${g(r.q)}/${v.t} = ${say(r.tau)} MPa.`,
    `Length of the middle line: 2(${v.b} + ${v.h}) = ${2 * (v.b + v.h)} mm. Twist: TL(${2 * (v.b + v.h)})/(4A²Gt) = ${g((r.twist * Math.PI) / 180)} rad = ${say(r.twist)}°.`,
    `A round tube with the same length of wall has a mean radius of ${2 * (v.b + v.h)}/(2π) = ${g((v.b + v.h) / Math.PI)} mm and encloses ${g((v.b + v.h) ** 2 / Math.PI)} mm². Its stress is ${v.T}(10⁶)/[2(${g((v.b + v.h) ** 2 / Math.PI)})(${v.t})] = ${say(r.tauR)} MPa, less than in the rectangular tube, because a circle encloses the most area for the same length of wall.`,
  ],

  refs: ['Strength of materials: torsion of thin closed tubes'],

  // Hand-solved: 60(10⁶)/[2(60 000)(8)] = 62.5; 0.02706 rad = 1.55°; 79 577 mm² inside: 47.1.
  reference_instance: { vars: { b: 200, h: 300, t: 8, T: 60, L: 4 }, answers: ['62.5', '1.55', '47.1'] },

  status: 'verified',
  bank_version: null,
};
