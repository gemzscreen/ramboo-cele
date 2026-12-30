// PSAD-TOS-THREESPANS-001 — beam over three spans: moment over a support, outer reaction, center span with live load on it alone.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeSpans } from '../../../js/models/threeSpans.js';
import { figThreeSpans } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-THREESPANS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Beam over three spans: moment over a support, outer reaction, center span with live load on it alone',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L1: { min: 4, max: 9, step: 0.5, unit: 'm' },
    L2: { min: 5, max: 11, step: 0.5, unit: 'm' },
    D: { min: 8, max: 30, step: 1, unit: 'kN/m' },
    W: { min: 6, max: 30, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the center span is the longer one', test: (v) => v.L2 >= 1.1 * v.L1 && v.L2 <= 1.45 * v.L1 },
    { rule: 'the live load counts', test: (v) => v.W >= 0.5 * v.D && v.W <= 1.5 * v.D && v.W !== v.D },
  ],

  stem: 'A continuous beam with constant EI rests on four supports A, B, C and D that do not move. The outer spans AB and CD are {L1} m long, and the center span BC is {L2} m long. The beam carries a uniform dead load of {D} kN/m on its whole length and a uniform live load of {W} kN/m that can stand on any of the spans.',

  figure: figThreeSpans,
  model: threeSpans,
  live: null,

  items: [
    {
      ask: 'All three spans carry the dead and the live load. How large is the bending moment over support B?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixedEnds', value: (v, r) => (r.w * v.L2 ** 2) / 12 },
        { name: 'equalSpans', value: (v, r) => (r.w * ((2 * v.L1 + v.L2) / 3) ** 2) / 10 },
        { name: 'centerSpanTenth', value: (v, r) => (r.w * v.L2 ** 2) / 10 },
        { name: 'outerSpanTenth', value: (v, r) => (r.w * v.L1 ** 2) / 10 },
        { name: 'propped', value: (v, r) => (r.w * v.L1 ** 2) / 8 },
        { name: 'leftOutOuter', value: (v, r) => (r.w * v.L2 ** 3) / r.k },
        { name: 'twoSpanTerm', value: (v, r) => (r.w * (v.L1 ** 3 + v.L2 ** 3)) / (8 * (v.L1 + v.L2)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'What is the reaction at A under these loads?',
      pick: 'A', unit: 'kN', sig: 3,
      distractors: [
        { name: 'simpleSpan', value: (v, r) => (r.w * v.L1) / 2 },
        { name: 'added', value: (v, r) => (r.w * v.L1) / 2 + r.M / v.L1 },
        { name: 'halfMoment', value: (v, r) => (r.w * v.L1) / 2 - r.M / (2 * v.L1) },
        { name: 'equalSpans', value: (v, r) => 0.4 * r.w * v.L1 },
        { name: 'centerSpan', value: (v, r) => (r.w * v.L1) / 2 - r.M / v.L2 },
        { name: 'propped', value: (v, r) => 0.375 * r.w * v.L1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Now the live load stands on the center span alone, and the dead load stays on all spans. What is the bending moment in the middle of the center span?',
      pick: 'mid', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'allSpans', value: (v, r) => (r.w * v.L2 ** 2) / 8 - r.M },
        { name: 'simpleSpan', value: (v, r) => (r.w * v.L2 ** 2) / 8 },
        { name: 'fixedEnds', value: (v, r) => (r.w * v.L2 ** 2) / 24 },
        { name: 'halfMoment', value: (v, r) => (r.w * v.L2 ** 2) / 8 - r.Mc / 2 },
        { name: 'supportMoment', value: (v, r) => r.Mc },
        { name: 'deadOnlySupport', value: (v, r) => (r.w * v.L2 ** 2) / 8 - (v.D * (v.L1 ** 3 + v.L2 ** 3)) / r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.mid) >= 0.03 * r.mid,
    },
  ],

  solution: (v, r) => [
    `The beam and its load are symmetric, so M<sub>B</sub> = M<sub>C</sub> = M. The three-moment equation for A, B and C gives 2M(L₁ + L₂) + ML₂ = wL₁³/4 + wL₂³/4, so M = w(L₁³ + L₂³)/[4(2L₁ + 3L₂)] = ${r.w}(${g(v.L1 ** 3)} + ${g(v.L2 ** 3)})/${g(r.k)} = ${say(r.M)} kN·m. It bends the beam downward on both sides, with tension at the top.`,
    `Take moments about B on the part AB: A(${v.L1}) = ${r.w}(${v.L1})²/2 − ${g(r.M)}, so A = ${say(r.A)} kN.`,
    `Now the outer spans carry only ${v.D} kN/m: M = [${v.D}(${g(v.L1 ** 3)}) + ${r.w}(${g(v.L2 ** 3)})]/${g(r.k)} = ${g(r.Mc)} kN·m. In the middle of BC: ${r.w}(${v.L2})²/8 − ${g(r.Mc)} = ${say(r.mid)} kN·m. This is more than the ${g((r.w * v.L2 ** 2) / 8 - r.M)} kN·m with all spans loaded, because load on the outer spans lifts the center span.`,
  ],

  refs: ['Theory of structures: three-moment equation, pattern loading'],

  // Hand-solved: 30 kN/m: 30(216 + 512)/144 = 151.667; 90 - 25.278 = 64.722; (18(216) + 30(512))/144 = 133.667; 240 - 133.667 = 106.333.
  reference_instance: { vars: { L1: 6, L2: 8, D: 18, W: 12 }, answers: ['152', '64.7', '106'] },

  status: 'verified',
  bank_version: null,
};
