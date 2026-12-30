// PSAD-FTG-TWOCOLS-001 — one footing under two columns with different loads: largest and smallest pressure, shift that evens it out.
// Situation. Original scenario and wording (ROADMAP §3).
import { unevenColumns } from '../../../js/models/unevenColumns.js';
import { figTwoColumns } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-TWOCOLS-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.combined-footings',
  archetype: 'One footing under two columns with different loads: largest and smallest pressure, shift that evens it out',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 8, step: 0.5, unit: 'm' },
    B: { min: 1.6, max: 2.8, step: 0.2, unit: 'm' },
    s: { min: 3, max: 5, step: 0.5, unit: 'm' },
    P1: { min: 300, max: 800, step: 50, unit: 'kN' },
    P2: { min: 500, max: 1300, step: 50, unit: 'kN' },
  },
  constraints: [
    { rule: 'the columns stand at least 0.5 m from the ends', test: (v) => v.s <= v.L - 1 },
    { rule: 'the loads clearly differ and the whole footing presses', test: (v) => v.P2 >= 1.2 * v.P1 && v.P2 <= 2 * v.P1 },
    { rule: 'the net pressure stays below 250 kPa', test: (v) => { let r; try { r = unevenColumns(v); } catch { return false; } return r.q1 <= 250 && r.q2 >= 0.2 * r.q1; } },
  ],

  stem: 'Two columns {s} m apart stand on one stiff rectangular footing, {L} m long and {B} m wide. They are placed evenly about its middle, on its long center line. They carry {P1} kN and {P2} kN. Find the net pressures from these loads, without the footing and the soil on it.',

  figure: figTwoColumns,
  model: unevenColumns,
  live: null,

  items: [
    {
      ask: 'Determine the largest net pressure under the footing.',
      pick: 'q1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'evenPressure', value: (v, r) => r.q0 },
        { name: 'usedWholeArm', value: (v, r) => r.q0 + 2 * (r.q1 - r.q0) },
        { name: 'halfFooting', value: (v, r) => (2 * v.P2) / (v.L * v.B) },
        { name: 'swappedSides', value: (v, r) => r.q0 + (6 * r.M) / (v.L * v.B * v.B) },
        { name: 'usedTwelve', value: (v, r) => r.q0 + (r.q1 - r.q0) / 2 },
        { name: 'heavierOnly', value: (v, r) => v.P2 / (v.L * v.B) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q1) >= 0.03 * r.q1,
    },
    {
      ask: 'Determine the smallest net pressure under the footing.',
      pick: 'q2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'evenPressure', value: (v, r) => r.q0 },
        { name: 'halfFooting', value: (v, r) => (2 * v.P1) / (v.L * v.B) },
        { name: 'usedTwelve', value: (v, r) => r.q0 - (r.q1 - r.q0) / 2 },
        { name: 'changeOnly', value: (v, r) => r.q1 - r.q0 },
        { name: 'lighterOnly', value: (v, r) => v.P1 / (v.L * v.B) },
        { name: 'halfOnly', value: (v, r) => r.q2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q2) >= 0.03 * r.q2,
    },
    {
      ask: 'How far must the footing be moved along its length, with the columns where they are, to make the pressure even?',
      pick: 'e', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromHeavier', value: (v, r) => (v.P1 * v.s) / r.P },
        { name: 'fromLighter', value: (v, r) => (v.P2 * v.s) / r.P },
        { name: 'usedWholeArm', value: (v, r) => 2 * r.e },
        { name: 'ratioOfLoads', value: (v, r) => (v.s * (v.P2 - v.P1)) / v.P2 },
        { name: 'halfOnly', value: (v, r) => r.e / 2 },
        { name: 'sixth', value: (v, r) => v.L / 6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
  ],

  solution: (v, r) => [
    `Even part: (${v.P1} + ${v.P2})/[${v.L}(${v.B})] = ${g(r.q0)} kPa. Moment about the middle: (${v.P2} − ${v.P1})(${v.s}/2) = ${g(r.M)} kN·m. It adds 6M/(BL²) = 6(${g(r.M)})/[${v.B}(${v.L})²] = ${g(r.q1 - r.q0)} kPa at the end of the heavier column: ${say(r.q1)} kPa.`,
    `At the other end the same amount is taken away: ${g(r.q0)} − ${g(r.q1 - r.q0)} = ${say(r.q2)} kPa. It is above zero, so the whole footing presses on the soil.`,
    `The middle of the footing must lie below the resultant: e = ${g(r.M)}/${r.P} = ${say(r.e)} m toward the heavier column. Even pressure keeps the footing from tilting on soft soil.`,
  ],

  refs: ['Footings: combined footings, eccentric load'],

  // Hand-solved: 100 + 33.3; 100 - 33.3; 400/1200.
  reference_instance: { vars: { L: 6, B: 2, s: 4, P1: 500, P2: 700 }, answers: ['133', '66.7', '0.333'] },

  status: 'verified',
  bank_version: null,
};
