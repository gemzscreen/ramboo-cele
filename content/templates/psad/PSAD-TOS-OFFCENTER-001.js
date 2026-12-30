// PSAD-TOS-OFFCENTER-001 — fixed-ended beam with a load that is not at the middle: end moment, reaction, moment under the load.
// Situation. Original scenario and wording (ROADMAP §3).
import { offCenterFixed } from '../../../js/models/offCenterFixed.js';
import { figOffCenter } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-OFFCENTER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Fixed-ended beam with a load that is not at the middle: end moment, reaction, moment under the load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 12, step: 0.5, unit: 'm' },
    a: { min: 1.5, max: 5, step: 0.5, unit: 'm' },
    P: { min: 40, max: 260, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the load is clearly nearer to A', test: (v) => v.a >= 0.25 * v.L && v.a <= 0.44 * v.L },
    { rule: 'the reaction and the moment are different numbers', test: (v) => { let r; try { r = offCenterFixed(v); } catch { return false; } return Math.abs(r.A - r.R) >= 0.05 * r.R; } },
  ],

  stem: 'A beam of constant section is built into heavy walls at both ends, A and B, which cannot turn. Its span is {L} m. A machine puts a load of {P} kN on it, {a} m from A. Neglect the weight of the beam.',

  figure: figOffCenter,
  model: offCenterFixed,
  live: null,

  items: [
    {
      ask: 'Determine the moment at A, without its sign.',
      pick: 'A', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'atB', value: (v, r) => r.B },
        { name: 'middle', value: (v, r) => (v.P * v.L) / 8 },
        { name: 'propped', value: (v, r) => r.A + r.B / 2 },
        { name: 'simpleBeam', value: (v, r) => (v.P * v.a * r.b) / v.L },
        { name: 'cantilever', value: (v, r) => v.P * v.a },
        { name: 'underLoad', value: (v, r) => r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Determine the reaction at A.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => (v.P * r.b) / v.L },
        { name: 'atB', value: (v, r) => v.P - r.R },
        { name: 'momentsTurned', value: (v, r) => (v.P * r.b - r.A + r.B) / v.L },
        { name: 'half', value: (v, r) => v.P / 2 },
        { name: 'oneMoment', value: (v, r) => (v.P * r.b + r.A) / v.L },
        { name: 'whole', value: (v, r) => v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.02 * r.R,
    },
    {
      ask: 'Determine the moment under the load.',
      pick: 'C', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => (v.P * v.a * r.b) / v.L },
        { name: 'meanOfEnds', value: (v, r) => (v.P * v.a * r.b) / v.L - (r.A + r.B) / 2 },
        { name: 'endAOnly', value: (v, r) => (v.P * v.a * r.b) / v.L - r.A },
        { name: 'endBOnly', value: (v, r) => (v.P * v.a * r.b) / v.L - r.B },
        { name: 'middle', value: (v, r) => (v.P * v.L) / 8 },
        { name: 'noTwo', value: (v, r) => r.C / 2 },
        { name: 'reactionOnly', value: (v, r) => r.R * v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `b = ${v.L} − ${v.a} = ${r.b} m. M<sub>A</sub> = Pab²/L² = ${v.P}(${v.a})(${r.b})²/${v.L}² = ${say(r.A)} kN·m. A is nearer to the load and has the larger moment. At the other end M<sub>B</sub> = Pa²b/L² = ${g(r.B)} kN·m.`,
    `Moments about B: R<sub>A</sub> = (${v.P}(${r.b}) + ${g(r.A)} − ${g(r.B)})/${v.L} = ${say(r.R)} kN. This is more than the ${g((v.P * r.b) / v.L)} kN of a simple beam.`,
    `M<sub>C</sub> = ${g(r.R)}(${v.a}) − ${g(r.A)} = ${say(r.C)} kN·m, with tension at the bottom. A simple beam would have ${g((v.P * v.a * r.b) / v.L)} kN·m there.`,
  ],

  refs: ['Theory of structures: fixed-end moments'],

  // Hand-solved: 10 m, 4 m, 100 kN: 144; 64.8; 115.2.
  reference_instance: { vars: { L: 10, a: 4, P: 100 }, answers: ['144', '64.8', '115'] },

  status: 'verified',
  bank_version: null,
};
