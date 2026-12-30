// HGE-STRESS-FOURCOLUMNS-001 — four columns at the corners of a square: stress from one load, stress below a column, stress below the center.
// Situation. Original scenario and wording (ROADMAP §3).
import { fourColumns } from '../../../js/models/fourColumns.js';
import { figFourColumns } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-FOURCOLUMNS-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Four columns at the corners of a square: stress from one load, stress below a column, stress below the center',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 8, step: 0.5, unit: 'm' },
    P: { min: 200, max: 1600, step: 25, unit: 'kN' },
    z: { min: 2, max: 7, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the loads act together', test: (v) => v.z >= 0.7 * v.a && v.z <= 1.4 * v.a },
    { rule: 'footings that fit between each other', test: (v) => v.P / 250 <= (0.42 * v.a) ** 2 },
    { rule: 'a stress that counts', test: (v) => { let r; try { r = fourColumns(v); } catch { return false; } return r.o >= 8 && r.o <= 200; } },
  ],

  stem: 'A tower stands on four columns at the corners of a square with sides of {a} m. Each column brings {P} kN to a small footing at the surface of a deep clay. Treat the four loads as point loads. Use the equation of Boussinesq for the vertical stress at a depth of {z} m.',

  figure: figFourColumns,
  model: fourColumns,
  live: null,

  items: [
    {
      ask: 'Determine the stress increase at this depth directly below column A, from its own load alone.',
      pick: 'o', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'flat', value: (v, r) => v.P / v.z ** 2 },
        { name: 'noDepthSquare', value: (v, r) => (3 * v.P) / (2 * Math.PI * v.z) },
        { name: 'noThree', value: (v, r) => v.P / (2 * Math.PI * v.z ** 2) },
        { name: 'noTwo', value: (v, r) => (3 * v.P) / (Math.PI * v.z ** 2) },
        { name: 'square', value: (v, r) => v.P / (v.a + v.z) ** 2 },
        { name: 'westergaard', value: (v, r) => v.P / (Math.PI * v.z ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.o) >= 0.03 * r.o,
    },
    {
      ask: 'Determine the stress increase at this depth below column A from all four loads.',
      pick: 'A', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'ownOnly', value: (v, r) => r.o },
        { name: 'four', value: (v, r) => 4 * r.o },
        { name: 'noDiagonal', value: (v, r) => r.o + 2 * r.s },
        { name: 'threeSides', value: (v, r) => r.o + 3 * r.s },
        { name: 'othersOnly', value: (v, r) => r.A - r.o },
        { name: 'spread', value: (v, r) => (4 * v.P) / (v.a + v.z) ** 2 },
        { name: 'oneSide', value: (v, r) => r.o + r.s + r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.015 * r.A,
    },
    {
      ask: 'Determine the stress increase at this depth below the center of the square from all four loads.',
      pick: 'M', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'oneLoad', value: (v, r) => r.M / 4 },
        { name: 'allAtCenter', value: (v, r) => 4 * r.o },
        { name: 'halfSide', value: (v, r) => (4 * r.o) / (1 + (v.a / 2 / v.z) ** 2) ** 2.5 },
        { name: 'wholeDiagonal', value: (v, r) => 4 * r.d },
        { name: 'wholeSide', value: (v, r) => 4 * r.s },
        { name: 'column', value: (v, r) => r.A },
        { name: 'spread', value: (v, r) => (4 * v.P) / (v.a + v.z) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.02 * r.M,
    },
  ],

  solution: (v, r) => [
    `3P/(2πz²) = 3(${v.P})/[2π(${v.z})²] = ${say(r.o)} kPa.`,
    `At a level distance r the stress is smaller by the factor 1/[1 + (r/z)²]<sup>2.5</sup>. Two columns are ${v.a} m away and give ${g(r.s)} kPa each. The one across the diagonal is ${g(v.a * Math.SQRT2)} m away and gives ${g(r.d)} kPa. Sum: ${g(r.o)} + 2(${g(r.s)}) + ${g(r.d)} = ${say(r.A)} kPa.`,
    `All four are ${v.a}/√2 = ${g(v.a / Math.SQRT2)} m from the center: 4(${g(r.M / 4)}) = ${say(r.M)} kPa. ${r.M > r.A ? 'At this depth the center is loaded more than the ground below the columns.' : 'At this depth the ground below a column still carries more than the center. Deeper down this turns around.'}`,
  ],

  refs: ['Soil mechanics: Boussinesq, several point loads'],

  // Hand-solved: 4 m, 600 kN, 4 m: 17.90; 25.38; 25.99.
  reference_instance: { vars: { a: 4, P: 600, z: 4 }, answers: ['17.9', '25.4', '26.0'] },

  status: 'verified',
  bank_version: null,
};
