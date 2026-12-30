// PSAD-SOM-STAVE-001 — wood-stave pipe with steel hoops: hoop force, spacing, largest head.
// Situation. Original scenario and wording (ROADMAP §3).
import { stavePipe } from '../../../js/models/stavePipe.js';
import { figStavePipe } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-STAVE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.pressure-vessels',
  archetype: 'Wood-stave pipe with steel hoops: hoop force, spacing, largest head',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 600, max: 1500, step: 100, unit: 'mm' },
    h: { min: 15, max: 45, step: 5, unit: 'm' },
    db: { min: 12, max: 20, step: 4, unit: 'mm' },
    fs: { min: 100, max: 140, step: 10, unit: 'MPa' },
    s: { min: 75, max: 300, step: 25, unit: 'mm' },
  },
  constraints: [
    { rule: 'the spacing needed is 80 to 350 mm', test: (v) => { let r; try { r = stavePipe(v); } catch { return false; } return r.smax >= 80 && r.smax <= 350; } },
    { rule: 'the spacing in use is at least 10% closer, and at least half of it', test: (v) => { let r; try { r = stavePipe(v); } catch { return false; } return v.s <= 0.9 * r.smax && v.s >= 0.5 * r.smax; } },
  ],

  stem: 'A pipe made of wood staves has an inside diameter of {D} mm. The staves only keep the water in: the whole pull from the pressure is taken by round steel hoops {db} mm in diameter, which may be stressed to {fs} MPa. The head of water at the center of the pipe is {h} m, and the change of pressure over the height of the pipe is neglected. On another stretch of the same pipe the hoops are {s} mm apart. Water weighs 9.81 kN/m³.',

  figure: figStavePipe,
  model: stavePipe,
  live: null,

  items: [
    {
      ask: 'Cut the pipe along its top. Determine the tension that the hoops carry across this one cut for each meter of pipe.',
      pick: 'F', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedWholeDiameter', value: (v, r) => 2 * r.F },
        { name: 'usedQuarter', value: (v, r) => r.F / 2 },
        { name: 'gavePressure', value: (v, r) => r.p },
        { name: 'usedCircumference', value: (v, r) => r.F * Math.PI },
      ],
    },
    {
      ask: 'Determine the largest spacing of the hoops.',
      pick: 'smax', unit: 'mm', sig: 3,
      distractors: [
        { name: 'countedOneSide', value: (v, r) => r.smax / 2 },
        { name: 'countedFourCuts', value: (v, r) => 2 * r.smax },
        { name: 'usedSquareArea', value: (v, r) => (r.smax * 4) / Math.PI },
        { name: 'usedDiameterForRadius', value: (v, r) => 4 * r.smax },
      ],
    },
    {
      ask: 'What head can the pipe carry on the other stretch?',
      pick: 'hs', unit: 'm', sig: 3,
      distractors: [
        { name: 'countedOneSide', value: (v, r) => r.hs / 2 },
        { name: 'scaledTheWrongWay', value: (v, r) => (v.h * v.s) / r.smax },
        { name: 'usedSquareArea', value: (v, r) => (r.hs * 4) / Math.PI },
        { name: 'keptTheHead', value: (v, r) => v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure: p = 9.81(${v.h}) = ${g(r.p)} kPa.`,
    `Half of the pipe is pushed by pD and held by the hoops on two sides. For each meter: F = pD/2 = ${g(r.p)}(${v.D / 1000})/2 = ${say(r.F)} kN/m.`,
    `One hoop can take (π/4)(${v.db})²(${v.fs})/1000 = ${g(r.cap)} kN.`,
    `Largest spacing: ${g(r.cap)}/${g(r.F)} = ${g(r.smax / 1000)} m = ${say(r.smax)} mm.`,
    `With a spacing of ${v.s} mm the hoops can take ${g(r.cap)}/${v.s / 1000} = ${g((1000 * r.cap) / v.s)} kN/m. p = 2(${g((1000 * r.cap) / v.s)})/${v.D / 1000} = ${g(9.81 * r.hs)} kPa.`,
    `Head: ${g(9.81 * r.hs)}/9.81 = ${say(r.hs)} m.`,
  ],

  refs: ['Thin-walled cylinder: hoop force pD/2 for each unit of length'],

  // Hand-solved: 294.3(0.45) = 132.4; 24.127/132.435 = 182 mm; 241.27(2)/0.9/9.81 = 54.7.
  reference_instance: { vars: { D: 900, h: 30, db: 16, fs: 120, s: 100 }, answers: ['132', '182', '54.7'] },

  status: 'verified',
  bank_version: null,
};
