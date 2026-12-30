// PSAD-TOS-CONTLINE-001 — wheel that rolls over two equal spans: moment over the support, its largest value, middle reaction.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoSpanLine } from '../../../js/models/twoSpanLine.js';
import { figTwoSpanLine } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CONTLINE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Wheel that rolls over two equal spans: moment over the support, its largest value, middle reaction',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 12, step: 0.5, unit: 'm' },
    P: { min: 30, max: 150, step: 5, unit: 'kN' },
    x: { min: 1.5, max: 10, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the wheel is on the first span, not close to the worst place', test: (v) => v.x >= 0.25 * v.L && v.x <= 0.88 * v.L && Math.abs(v.x / v.L - 0.577) >= 0.09 },
  ],

  stem: 'A crane beam of constant section runs over three supports A, B and C, with two equal spans of {L} m. The supports can also hold the beam down. One wheel with a load of {P} kN rolls along the beam. Neglect the weight of the beam.',

  figure: figTwoSpanLine,
  model: twoSpanLine,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment over support B when the wheel stands {x} m from A.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixedEnd', value: (v, r) => (v.P * v.x * (v.L * v.L - v.x * v.x)) / (2 * v.L * v.L) },
        { name: 'simpleSpan', value: (v, r) => (v.P * v.x * (v.L - v.x)) / v.L },
        { name: 'fromTheOtherEnd', value: (v, r) => (v.P * (v.L - v.x) * (v.L * v.L - (v.L - v.x) ** 2)) / (4 * v.L * v.L) },
        { name: 'fixedBoth', value: (v, r) => (v.P * v.x * v.x * (v.L - v.x)) / (v.L * v.L) },
        { name: 'halfAgain', value: (v, r) => r.M / 2 },
        { name: 'noSquare', value: (v, r) => (v.P * v.x * (v.L - v.x)) / (4 * v.L) },
        { name: 'eighth', value: (v, r) => (v.P * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'What is the largest moment over support B for any position of the wheel?',
      pick: 'Mm', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'wheelAtMiddle', value: (v, r) => (3 * v.P * v.L) / 32 },
        { name: 'fixedEnd', value: (v, r) => (v.P * v.L) / (3 * Math.sqrt(3)) },
        { name: 'eighth', value: (v, r) => (v.P * v.L) / 8 },
        { name: 'quarter', value: (v, r) => (v.P * v.L) / 4 },
        { name: 'sixteenth', value: (v, r) => (v.P * v.L) / 16 },
        { name: 'fixedBoth', value: (v, r) => (4 * v.P * v.L) / 27 },
        { name: 'twelfth', value: (v, r) => (v.P * v.L) / 12 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mm) >= 0.025 * r.Mm,
    },
    {
      ask: 'Determine the reaction at support B when the wheel stands {x} m from A.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'simpleSpan', value: (v, r) => (v.P * v.x) / v.L },
        { name: 'oneMoment', value: (v, r) => (v.P * v.x) / v.L + r.M / v.L },
        { name: 'momentTakenOff', value: (v, r) => (v.P * v.x) / v.L - (2 * r.M) / v.L },
        { name: 'fromTheOtherEnd', value: (v, r) => (v.P * (v.L - v.x)) / v.L + (2 * r.M) / v.L },
        { name: 'pullAdded', value: (v, r) => (v.P * v.x) / v.L + (3 * r.M) / v.L },
        { name: 'allOfIt', value: (v, r) => v.P },
        { name: 'elevenSixteenths', value: (v, r) => (11 * v.P) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
  ],

  solution: (v, r) => [
    `For a load on one of two equal spans, the three-moment equation gives 4M<sub>B</sub>L = Px(L² − x²)/L. M<sub>B</sub> = ${v.P}(${v.x})(${v.L}² − ${v.x}²)/[4(${v.L})²] = ${say(r.M)} kN·m, with tension at the top of the beam.`,
    `This is also the influence line. d/dx (L²x − x³) = 0 gives x = L/√3 = ${g(r.xm)} m, a little past the middle of the span. There M<sub>B</sub> = PL/(6√3) = ${v.P}(${v.L})/10.392 = ${say(r.Mm)} kN·m.`,
    `As a simple span, AB gives ${v.P}(${v.x})/${v.L} = ${g((v.P * v.x) / v.L)} kN to B. The moment over B adds M<sub>B</sub>/L from each span: 2(${g(r.M)})/${v.L} = ${g((2 * r.M) / v.L)} kN. R<sub>B</sub> = ${say(r.B)} kN.`,
    `At C the beam pulls upward with M<sub>B</sub>/L = ${g(r.U)} kN, so its fastening there must hold it down.`,
  ],

  refs: ['Theory of structures: influence lines, continuous beams, three-moment equation'],

  // Hand-solved: 10 m, 80 kN at 4 m: 80(4)(84)/400 = 67.2; 800/10.3923 = 76.980; 32 + 13.44 = 45.44.
  reference_instance: { vars: { L: 10, P: 80, x: 4 }, answers: ['67.2', '77.0', '45.4'] },

  status: 'verified',
  bank_version: null,
};
