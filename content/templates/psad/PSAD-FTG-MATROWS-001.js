// PSAD-FTG-MATROWS-001 — mat under three rows of columns: place of the resultant, largest pressure, longer side that evens it out.
// Situation. Original scenario and wording (ROADMAP §3).
import { matRows } from '../../../js/models/matRows.js';
import { figMatRows } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-MATROWS-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.combined-footings',
  archetype: 'Mat under three rows of columns: place of the resultant, largest pressure, longer side that evens it out',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P1: { min: 600, max: 1800, step: 50, unit: 'kN' },
    P2: { min: 1200, max: 3000, step: 50, unit: 'kN' },
    P3: { min: 1500, max: 3500, step: 50, unit: 'kN' },
    a: { min: 4, max: 6.5, step: 0.5, unit: 'm' },
    b: { min: 4, max: 6.5, step: 0.5, unit: 'm' },
    c: { min: 0.5, max: 1.5, step: 0.25, unit: 'm' },
    B: { min: 8, max: 16, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the resultant is clearly off center', test: (v) => { let r; try { r = matRows(v); } catch { return false; } return r.e >= 0.04 * r.L && r.e <= 0.15 * r.L; } },
    { rule: 'the pressure is 30 to 150 kPa', test: (v) => { let r; try { r = matRows(v); } catch { return false; } return r.q >= 30 && r.q <= 150; } },
    { rule: 'the bays differ', test: (v) => v.a !== v.b },
  ],

  stem: 'A stiff mat carries three parallel rows of columns. The total loads of the rows are {P1}, {P2} and {P3} kN from left to right. The rows are {a} m and {b} m apart. The mat extends {c} m beyond the centers of the outer rows, and along the rows it is {B} m long. The loads are centered along this length. Neglect the weight of the mat, and take the soil pressure as linear.',

  figure: figMatRows,
  model: matRows,
  live: null,

  items: [
    {
      ask: 'How far is the resultant of the loads from the left edge of the mat?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'center', value: (v, r) => r.L / 2 },
        { name: 'fromRow', value: (v, r) => r.x - v.c },
        { name: 'fromRight', value: (v, r) => r.L - r.x },
        { name: 'leftOutFirst', value: (v, r) => (v.P2 * (v.c + v.a) + v.P3 * (v.c + v.a + v.b)) / (v.P2 + v.P3) },
        { name: 'leftOutMiddle', value: (v, r) => (v.P1 * v.c + v.P3 * (v.c + v.a + v.b)) / (v.P1 + v.P3) },
        { name: 'swappedBays', value: (v, r) => (v.P1 * v.c + v.P2 * (v.c + v.b) + v.P3 * (v.c + v.a + v.b)) / r.P },
        { name: 'plusEdge', value: (v, r) => r.x + v.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'Determine the largest soil pressure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'uniform', value: (v, r) => r.q0 },
        { name: 'least', value: (v, r) => r.q0 * (1 - (6 * r.e) / r.L) },
        { name: 'threeTimes', value: (v, r) => r.q0 * (1 + (3 * r.e) / r.L) },
        { name: 'twelve', value: (v, r) => r.q0 * (1 + (12 * r.e) / r.L) },
        { name: 'fromEdge', value: (v, r) => r.q0 * (1 + r.e / r.L) },
        { name: 'shorterMat', value: (v, r) => (r.P / ((r.L - 2 * v.c) * v.B)) * (1 + (6 * r.e) / (r.L - 2 * v.c)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'By how much must the mat be made wider on the right side, so that the pressure becomes uniform?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'once', value: (v, r) => r.e },
        { name: 'threeTimes', value: (v, r) => 3 * r.e },
        { name: 'fourTimes', value: (v, r) => 4 * r.e },
        { name: 'fromRow', value: (v, r) => Math.abs(2 * r.e - v.c) },
        { name: 'plusEdge', value: (v, r) => 2 * r.e + v.c },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The mat is ${g(r.L)} m wide across the rows, and the total load is ${r.P} kN. Moments about the left edge: x = [${v.P1}(${v.c}) + ${v.P2}(${g(v.c + v.a)}) + ${v.P3}(${g(v.c + v.a + v.b)})]/${r.P} = ${say(r.x)} m.`,
    `The center of the mat is at ${g(r.L / 2)} m, so e = ${g(r.e)} m to the right. q = [P/(LB)](1 + 6e/L) = [${r.P}/(${g(r.L)} × ${v.B})][1 + 6(${g(r.e)})/${g(r.L)}] = ${g(r.q0)}(${g(1 + (6 * r.e) / r.L)}) = ${say(r.q)} kPa, at the right edge.`,
    `The pressure is uniform when the center of the mat lies under the resultant. The width must be 2x = 2(${g(r.x)}) = ${g(2 * r.x)} m, which is ${say(r.y)} m more than now. Then the pressure is ${g(r.P / (2 * r.x * v.B))} kPa everywhere.`,
  ],

  refs: ['Foundation engineering: rigid mat, resultant of the loads'],

  // Hand-solved: L = 13; (1000 + 12 000 + 33 600)/5800 = 8.0345; e = 1.5345; 37.179(1 + 0.70822).
  reference_instance: { vars: { P1: 1000, P2: 2000, P3: 2800, a: 5, b: 6, c: 1, B: 12 }, answers: ['8.03', '63.5', '3.07'] },

  status: 'verified',
  bank_version: null,
};
