// MSTE-SURV-CREST-001 — crest vertical curve: height above its starting point.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { crestRise } from '../../../js/models/crestRise.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-SURV-CREST-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.vertical-curves',
  archetype: 'Crest vertical curve: height above its starting point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    g1: { min: 2, max: 5, step: 0.5, unit: '%' },
    g2: { min: 1.5, max: 5, step: 0.5, unit: '%' },
    L: { min: 160, max: 320, step: 20, unit: 'm' },
    x: { min: 60, max: 140, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'the point is not at midlength', test: (v) => Math.abs(v.x - v.L / 2) >= 10 && v.x <= 0.75 * v.L },
    { rule: 'the offset is 0.3 m or more and the road there is 0.5 m or more above the start', test: (v) => { const y = ((v.g1 + v.g2) * v.x * v.x) / (200 * v.L); return y >= 0.3 && (v.g1 * v.x) / 100 - y >= 0.5; } },
  ],

  stem: 'A road rises at {g1}% and then falls at {g2}%. The grades are joined by a symmetrical parabolic curve {L} m long, measured horizontally. A culvert crosses under the road {x} m from the start of the curve, measured horizontally.',

  figure: null,
  model: crestRise,
  live: null,

  items: [
    {
      ask: 'How much higher is the finished road at the culvert than at the start of the curve?',
      pick: 'rise', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveTangent', value: (v, r) => r.tangent },
        { name: 'leftOutHalf', value: (v, r) => r.tangent - 2 * r.y },
        { name: 'usedDifferenceOfGrades', value: (v, r) => r.tangent - (Math.abs(v.g1 - v.g2) * v.x * v.x) / (200 * v.L) },
        { name: 'addedOffset', value: (v, r) => r.tangent + r.y },
        { name: 'gaveOffset', value: (v, r) => r.y },
      ],
    },
  ],

  solution: (v, r) => [
    `On the first grade line, the rise is ${p(v.g1 / 100)}(${v.x}) = ${p(r.tangent)} m.`,
    `Change of grade: ${v.g1} + ${v.g2} = ${v.g1 + v.g2}%. Offset: ${p((v.g1 + v.g2) / 100)}(${v.x})²/(2 × ${v.L}) = ${g(r.y)} m.`,
    `The road is ${p(r.tangent)} − ${g(r.y)} = ${say(r.rise)} m higher than at the start.`,
  ],

  refs: ['Parabolic vertical curve: y = (g₁ + g₂)x²/(2L) for a crest'],

  // Hand-solved: 2.40 − 0.80 = 1.60.
  reference_instance: { vars: { g1: 3, g2: 2, L: 200, x: 80 }, answers: ['1.60'] },

  status: 'verified',
  bank_version: null,
};
