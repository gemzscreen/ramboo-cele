// PSAD-TOS-TWOSPAN-001 — continuous beam with two different spans: support moment, middle reaction, positive moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoSpansUnequal } from '../../../js/models/twoSpansUnequal.js';
import { figTwoSpans } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-TWOSPAN-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Continuous beam with two different spans: support moment, middle reaction, positive moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L1: { min: 5, max: 10, step: 0.5, unit: 'm' },
    L2: { min: 4, max: 9, step: 0.5, unit: 'm' },
    w: { min: 12, max: 40, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'AB is 1.1 to 1.7 times BC', test: (v) => v.L1 >= 1.1 * v.L2 && v.L1 <= 1.7 * v.L2 },
  ],

  stem: 'A continuous beam ABC of constant section rests on simple supports at A, B and C. AB is {L1} m and BC is {L2} m. The beam carries {w} kN/m over its whole length, including its own weight. The supports do not settle.',

  figure: figTwoSpans,
  model: twoSpansUnequal,
  live: null,

  items: [
    {
      ask: 'Determine the magnitude of the bending moment at B.',
      pick: 'MB', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedLongSpanOnly', value: (v, r) => (v.w * v.L1 ** 2) / 8 },
        { name: 'usedShortSpanOnly', value: (v, r) => (v.w * v.L2 ** 2) / 8 },
        { name: 'usedFixedEnd', value: (v, r) => (v.w * v.L1 ** 2) / 12 },
        { name: 'forgotOneTwo', value: (v, r) => 2 * r.MB },
        { name: 'usedTenth', value: (v, r) => (v.w * v.L1 ** 2) / 10 },
      ],
    },
    {
      ask: 'Determine the reaction at B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSimpleSpans', value: (v, r) => (v.w * (v.L1 + v.L2)) / 2 },
        { name: 'subtractedMoments', value: (v, r) => (v.w * (v.L1 + v.L2)) / 2 - r.MB / v.L1 - r.MB / v.L2 },
        { name: 'leftOutOneSpan', value: (v, r) => (v.w * (v.L1 + v.L2)) / 2 + r.MB / v.L1 },
        { name: 'tookThird', value: (v, r) => (v.w * (v.L1 + v.L2)) / 3 },
        { name: 'tookTotal', value: (v, r) => v.w * (v.L1 + v.L2) },
      ],
    },
    {
      ask: 'Determine the largest positive moment in span AB.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedSimpleSpan', value: (v, r) => (v.w * v.L1 ** 2) / 8 },
        { name: 'tookMidspan', value: (v, r) => (v.w * v.L1 ** 2) / 8 - r.MB / 2 },
        { name: 'subtractedWholeMoment', value: (v, r) => (v.w * v.L1 ** 2) / 8 - r.MB },
        { name: 'usedSimpleReaction', value: (v, r) => (v.w * v.L1 ** 2) / 8 - r.MB / 4 },
        { name: 'gaveSupportMoment', value: (v, r) => r.MB },
      ],
    },
  ],

  solution: (v, r) => [
    `Three-moment equation with M = 0 at A and C: 2M<sub>B</sub>(L₁ + L₂) = −w(L₁³ + L₂³)/4.`,
    `M<sub>B</sub> = −${v.w}(${v.L1}³ + ${v.L2}³)/[8(${g(v.L1 + v.L2)})], a magnitude of ${say(r.MB)} kN·m, tension at the top.`,
    `Free bodies of the spans: R<sub>A</sub> = ${v.w}(${v.L1})/2 − ${g(r.MB)}/${v.L1} = ${g(r.RA)} kN, and R<sub>C</sub> = ${v.w}(${v.L2})/2 − ${g(r.MB)}/${v.L2} = ${g(r.RC)} kN.`,
    `R<sub>B</sub> = ${g(v.w * (v.L1 + v.L2))} − ${g(r.RA)} − ${g(r.RC)} = ${say(r.RB)} kN.`,
    `In AB the shear is zero at x = ${g(r.RA)}/${v.w} = ${g(r.x)} m from A, so the largest positive moment is R<sub>A</sub>²/(2w) = ${say(r.M)} kN·m. It is not at midspan.`,
  ],

  refs: ['Three-moment equation (Clapeyron)'],

  // Hand-solved: 20(512 + 216)/112 = 130; 80 − 16.25 = 63.75, 60 − 21.667 = 38.333, 280 − 102.083 = 177.92; 63.75²/40 = 101.6.
  reference_instance: { vars: { L1: 8, L2: 6, w: 20 }, answers: ['130', '178', '102'] },

  status: 'verified',
  bank_version: null,
};
