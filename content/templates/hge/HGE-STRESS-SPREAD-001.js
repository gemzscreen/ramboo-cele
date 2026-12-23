// HGE-STRESS-SPREAD-001 — rectangular footing with the 2:1 method: contact pressure, stress increase, depth for a given stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoToOneSpread } from '../../../js/models/twoToOneSpread.js';
import { figSpread } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-SPREAD-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Rectangular footing with the 2:1 method: contact pressure, stress increase, depth for a given stress',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1.5, max: 3, step: 0.25, unit: 'm' },
    L: { min: 2, max: 4.5, step: 0.25, unit: 'm' },
    Q: { min: 600, max: 2400, step: 50, unit: 'kN' },
    z: { min: 1.5, max: 5, step: 0.5, unit: 'm' },
    p: { min: 10, max: 40, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the footing is longer than it is wide', test: (v) => v.L >= v.B + 0.5 },
    { rule: 'contact pressure from 100 to 300 kPa', test: (v) => { let r; try { r = twoToOneSpread(v); } catch { return false; } return r.q >= 100 && r.q <= 300; } },
    { rule: 'the second depth is from 1.5 to 9 m and not close to the first', test: (v) => { let r; try { r = twoToOneSpread(v); } catch { return false; } return r.zp >= 1.5 && r.zp <= 9 && Math.abs(r.zp - v.z) >= 0.5; } },
  ],

  stem: 'A rectangular footing {B} m by {L} m puts a net load of {Q:comma} kN on the soil at its base. Take the load as spreading with depth at 2 vertical to 1 horizontal on all four sides. Level A is {z} m below the base. At level B, the average increase in vertical stress is {p} kPa.',

  figure: figSpread,
  model: twoToOneSpread,
  live: null,

  items: [
    {
      ask: 'Determine the net pressure on the soil at the base of the footing.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedSquareOnWidth', value: (v, r) => v.Q / v.B ** 2 },
        { name: 'usedSquareOnLength', value: (v, r) => v.Q / v.L ** 2 },
        { name: 'usedPerimeter', value: (v, r) => v.Q / (2 * (v.B + v.L)) },
        { name: 'leftOutLength', value: (v, r) => v.Q / v.B },
      ],
    },
    {
      ask: 'Determine the average increase in vertical stress at level A.',
      pick: 'dq', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'spreadOneWay', value: (v, r) => v.Q / ((v.B + v.z) * v.L) },
        { name: 'usedTwiceTheSpread', value: (v, r) => v.Q / ((v.B + 2 * v.z) * (v.L + 2 * v.z)) },
        { name: 'usedHalfTheSpread', value: (v, r) => v.Q / ((v.B + v.z / 2) * (v.L + v.z / 2)) },
        { name: 'leftOutFooting', value: (v, r) => v.Q / v.z ** 2 },
      ],
    },
    {
      ask: 'Determine the depth of level B below the base.',
      pick: 'zp', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutFooting', value: (v, r) => Math.sqrt(v.Q / v.p) },
        { name: 'usedSquareFooting', value: (v, r) => Math.sqrt(v.Q / v.p) - v.B },
        { name: 'usedLengthOnly', value: (v, r) => Math.sqrt(v.Q / v.p) - v.L },
        { name: 'usedTwiceTheSpread', value: (v, r) => r.zp / 2 },
        { name: 'spreadOneWay', value: (v, r) => v.Q / (v.p * v.L) - v.B },
      ],
      valid: (x) => x > 0,
    },
  ],

  solution: (v, r) => [
    `At the base: ${v.Q.toLocaleString('en-US')}/(${v.B} × ${v.L}) = ${say(r.q)} kPa.`,
    `At a depth z, each side is longer by z. At A: ${v.Q.toLocaleString('en-US')}/[(${v.B} + ${v.z})(${v.L} + ${v.z})] = ${say(r.dq)} kPa.`,
    `At B: (${v.B} + z)(${v.L} + z) = ${v.Q.toLocaleString('en-US')}/${v.p} = ${g(v.Q / v.p)} m².`,
    `z² + ${g(v.B + v.L)}z + ${g(v.B * v.L)} = ${g(v.Q / v.p)}, so z = ${say(r.zp)} m.`,
  ],

  refs: ['Approximate 2:1 method for the increase in vertical stress'],

  // Hand-solved: 900/6 = 150; 900/24.75 = 36.36; (−5 + √145)/2 = 3.521.
  reference_instance: { vars: { B: 2, L: 3, Q: 900, z: 2.5, p: 25 }, answers: ['150', '36.4', '3.52'] },

  status: 'verified',
  bank_version: null,
};
