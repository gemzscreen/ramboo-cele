// PSAD-TOS-LONGLOAD-001 — movable uniform load on a simple beam: influence ordinate, worst place of the load, largest moment at a section.
// Situation. Original scenario and wording (ROADMAP §3).
import { trainMoment } from '../../../js/models/trainMoment.js';
import { figLongTrain } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-LONGLOAD-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Movable uniform load on a simple beam: influence ordinate, worst place of the load, largest moment at a section',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 14, max: 30, step: 1, unit: 'm' },
    a: { min: 4, max: 12, step: 0.5, unit: 'm' },
    s: { min: 3, max: 10, step: 0.5, unit: 'm' },
    w: { min: 15, max: 60, step: 5, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the section is off the middle', test: (v) => v.a <= 0.45 * v.L && v.a >= 0.2 * v.L },
    { rule: 'the load is shorter than the span', test: (v) => v.s >= 0.2 * v.L && v.s <= 0.5 * v.L },
  ],

  stem: 'A bridge beam is simply supported over a span of {L} m. A heavy transporter acts on it as a uniform load of {w} kN/m over a length of {s} m and can stand anywhere on the span. Section C is {a} m from the left support. Only the moment from the transporter is asked, without the weight of the beam.',

  figure: figLongTrain,
  model: trainMoment,
  live: null,

  items: [
    {
      ask: 'Determine the largest ordinate of the influence line for the moment at C.',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'quarterSpan', value: (v, r) => v.L / 4 },
        { name: 'half', value: (v, r) => r.y / 2 },
        { name: 'distance', value: (v, r) => v.a },
        { name: 'shearOrdinate', value: (v, r) => (v.L - v.a) / v.L },
        { name: 'otherPart', value: (v, r) => (v.L - v.a) / 2 },
        { name: 'double', value: (v, r) => 2 * r.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'How far from the left support does the load begin when the moment at C is largest?',
      pick: 'o', unit: 'm', sig: 3,
      distractors: [
        { name: 'centered', value: (v, r) => v.a - v.s / 2 },
        { name: 'beginsAtC', value: (v, r) => v.a },
        { name: 'endsAtC', value: (v, r) => v.a - v.s },
        { name: 'otherShare', value: (v, r) => v.a - (v.s * (v.L - v.a)) / v.L },
        { name: 'middleOfSpan', value: (v, r) => (v.L - v.s) / 2 },
        { name: 'partLeft', value: (v, r) => r.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.o) >= 0.03 * r.o,
    },
    {
      ask: 'Determine the largest moment at C.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'peakOnly', value: (v, r) => v.w * v.s * r.y },
        { name: 'edgeOrdinate', value: (v, r) => v.w * v.s * r.y * (1 - v.s / v.L) },
        { name: 'halfPeak', value: (v, r) => (v.w * v.s * r.y) / 2 },
        { name: 'wholeSpan', value: (v, r) => (v.w * v.L * r.y) / 2 },
        { name: 'middleOfLoad', value: (v, r) => v.w * v.s * r.y * (1 - v.s / (4 * v.L)) },
        { name: 'beginsAtC', value: (v, r) => v.w * v.s * r.y * (1 - v.s / (2 * (v.L - v.a))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.025 * r.M,
    },
  ],

  solution: (v, r) => [
    `The influence line is a triangle with its top at C: ab/L = ${v.a}(${v.L - v.a})/${v.L} = ${say(r.y)} m.`,
    `The moment is largest when the ordinates at both ends of the load are equal. Then the load is divided by C as the span is: ${v.s}(${v.a}/${v.L}) = ${g(r.l)} m lie to the left of C. The load begins ${v.a} − ${g(r.l)} = ${say(r.o)} m from the support.`,
    `The ordinates at the ends of the load are ${g(r.y)}(1 − ${v.s}/${v.L}) = ${g(r.y * (1 - v.s / v.L))} m, so the mean ordinate is ${g(r.y * (1 - v.s / (2 * v.L)))} m. M = ${v.w}(${v.s})(${g(r.y * (1 - v.s / (2 * v.L)))}) = ${say(r.M)} kN·m.`,
  ],

  refs: ['Theory of structures: influence lines, uniform live load'],

  // Hand-solved: 20 m, 8 m, 5 m, 30 kN/m: 4.8; 6; 630.
  reference_instance: { vars: { L: 20, a: 8, s: 5, w: 30 }, answers: ['4.80', '6.00', '630'] },

  status: 'verified',
  bank_version: null,
};
