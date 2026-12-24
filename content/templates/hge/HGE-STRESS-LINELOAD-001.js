// HGE-STRESS-LINELOAD-001 — two parallel wall loads: stress below one wall, from both, and midway.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoLineLoads } from '../../../js/models/twoLineLoads.js';
import { figTwoLineLoads } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-LINELOAD-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Two parallel wall loads: stress below one wall, from both, and midway',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 80, max: 200, step: 10, unit: 'kN/m' },
    q: { min: 80, max: 240, step: 10, unit: 'kN/m' },
    s: { min: 2, max: 5, step: 0.5, unit: 'm' },
    z: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the walls differ, and both count at this depth', test: (v) => Math.abs(v.p - v.q) >= 20 && v.s / v.z >= 0.6 && v.s / v.z <= 1.6 },
  ],

  stem: 'Two long parallel walls stand on the ground, {s} m apart. Wall A brings {p} kN/m and wall B brings {q} kN/m to the soil. Take both as line loads on the surface of an elastic half-space (Boussinesq). Stresses are asked at a depth of {z} m.',

  figure: figTwoLineLoads,
  model: twoLineLoads,
  live: null,

  items: [
    {
      ask: 'Determine the increase in vertical stress directly below wall A from wall A alone.',
      pick: 'one', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedPointLoad', value: (v, r) => (3 * v.p) / (2 * Math.PI * v.z * v.z) },
        { name: 'leftOutTwo', value: (v, r) => r.one / 2 },
        { name: 'leftOutPi', value: (v, r) => (2 * v.p) / v.z },
        { name: 'usedOtherWall', value: (v, r) => (r.one * v.q) / v.p },
        { name: 'squaredDepth', value: (v, r) => r.one / v.z },
        { name: 'spreadTwoToOne', value: (v, r) => v.p / v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.one) >= 0.05 * Math.abs(r.one),
    },
    {
      ask: 'Determine the increase in vertical stress directly below wall A from both walls.',
      pick: 'two', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedBothLoadsAbove', value: (v, r) => (r.one * (v.p + v.q)) / v.p },
        { name: 'leftOutSquare', value: (v, r) => r.one + r.other * (1 + (v.s / v.z) ** 2) },
        { name: 'leftOutOwnWall', value: (v, r) => r.other },
        { name: 'subtractedOtherWall', value: (v, r) => r.one - r.other },
        { name: 'usedFivePower', value: (v, r) => r.one + r.other / Math.sqrt(1 + (v.s / v.z) ** 2) },
        { name: 'usedHalfDistance', value: (v, r) => r.one + (2 * v.q) / (Math.PI * v.z * (1 + (v.s / (2 * v.z)) ** 2) ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.two) >= 0.05 * Math.abs(r.two),
    },
    {
      ask: 'Determine the increase in vertical stress midway between the walls.',
      pick: 'mid', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWholeDistance', value: (v, r) => (2 * (v.p + v.q)) / (Math.PI * v.z * (1 + (v.s / v.z) ** 2) ** 2) },
        { name: 'tookMeanOfBelowWalls', value: (v, r) => (r.two + (r.one * v.q) / v.p + (r.other * v.p) / v.q) / 2 },
        { name: 'leftOutSquare', value: (v, r) => r.mid * (1 + (v.s / (2 * v.z)) ** 2) },
        { name: 'usedOneWall', value: (v, r) => (r.mid * v.p) / (v.p + v.q) },
        { name: 'leftOutDistance', value: (v, r) => (2 * (v.p + v.q)) / (Math.PI * v.z) },
        { name: 'usedMeanLoad', value: (v, r) => r.mid / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.mid) >= 0.05 * Math.abs(r.mid),
    },
  ],

  solution: (v, r) => [
    `For a line load Δσ = 2q/{πz[1 + (x/z)²]²}. Below wall A x = 0: 2(${v.p})/[π(${v.z})] = ${say(r.one)} kPa.`,
    `Wall B is ${v.s} m to the side: 2(${v.q})/{π(${v.z})[1 + (${v.s}/${v.z})²]²} = ${g(r.other)} kPa. Together: ${g(r.one)} + ${g(r.other)} = ${say(r.two)} kPa.`,
    `Midway both walls are ${g(v.s / 2)} m to the side: 2(${v.p} + ${v.q})/{π(${v.z})[1 + (${g(v.s / 2)}/${v.z})²]²} = ${say(r.mid)} kPa.`,
  ],

  refs: ['Soil mechanics: stress increase below a line load (Boussinesq)'],

  // Hand-solved: 200/(3π) = 21.2; 21.22 + 31.83/4 = 29.2; 53.05/1.5625 = 34.0.
  reference_instance: { vars: { p: 100, q: 150, s: 3, z: 3 }, answers: ['21.2', '29.2', '34.0'] },

  status: 'verified',
  bank_version: null,
};
