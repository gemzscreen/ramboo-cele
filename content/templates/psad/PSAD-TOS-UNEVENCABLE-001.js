// PSAD-TOS-UNEVENCABLE-001 — cable with supports at different heights: place of the lowest point, horizontal tension, largest tension.
// Situation. Original scenario and wording (ROADMAP §3).
import { unevenCable } from '../../../js/models/unevenCable.js';
import { figUnevenCable } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-UNEVENCABLE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Cable with supports at different heights: place of the lowest point, horizontal tension, largest tension',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 40, max: 160, step: 5, unit: 'm' },
    c: { min: 2, max: 10, step: 0.5, unit: 'm' },
    s: { min: 3, max: 12, step: 0.5, unit: 'm' },
    w: { min: 2, max: 20, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'a flat cable', test: (v) => v.s + v.c <= 0.16 * v.L && v.s >= 0.04 * v.L },
    { rule: 'the heights differ clearly', test: (v) => v.c >= 0.4 * v.s && v.c <= 1.5 * v.s },
  ],

  stem: 'A cable of a footbridge hangs between two towers {L} m apart. Its left support A is {c} m higher than its right support B. The lowest point of the cable is {s} m below B. The deck loads the cable with {w} kN for each horizontal meter over the whole span. The cable takes the form of a parabola.',

  figure: figUnevenCable,
  model: unevenCable,
  live: null,

  items: [
    {
      ask: 'How far from B is the lowest point, measured horizontally?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'middle', value: (v, r) => v.L / 2 },
        { name: 'fromA', value: (v, r) => v.L - r.x },
        { name: 'byDepth', value: (v, r) => (v.L * v.s) / (2 * v.s + v.c) },
        { name: 'byDepthTurned', value: (v, r) => (v.L * (v.s + v.c)) / (2 * v.s + v.c) },
        { name: 'byDifference', value: (v, r) => (v.L * v.s) / (v.s + v.c) },
        { name: 'rootOfRatio', value: (v, r) => v.L * Math.sqrt(v.s / (2 * v.s + v.c)) },
        { name: 'quarter', value: (v, r) => v.L / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'Determine the horizontal part of the tension.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'level', value: (v, r) => (v.w * v.L ** 2) / (8 * v.s) },
        { name: 'deepest', value: (v, r) => (v.w * v.L ** 2) / (8 * (v.s + v.c)) },
        { name: 'meanSag', value: (v, r) => (v.w * v.L ** 2) / (8 * (v.s + v.c / 2)) },
        { name: 'wrongDepth', value: (v, r) => (v.w * r.x ** 2) / (2 * (v.s + v.c)) },
        { name: 'noHalf', value: (v, r) => 2 * r.H },
        { name: 'fromAWithB', value: (v, r) => (v.w * (v.L - r.x) ** 2) / (2 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the largest tension in the cable.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atB', value: (v, r) => r.Q },
        { name: 'horizontal', value: (v, r) => r.H },
        { name: 'sum', value: (v, r) => r.H + v.w * (v.L - r.x) },
        { name: 'allLoad', value: (v, r) => Math.hypot(r.H, v.w * v.L) },
        { name: 'uprightOnly', value: (v, r) => v.w * (v.L - r.x) },
        { name: 'halfLoad', value: (v, r) => Math.hypot(r.H, (v.w * v.L) / 2) },
        { name: 'difference', value: (v, r) => r.H - (r.T - r.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.012 * r.T,
    },
  ],

  solution: (v, r) => [
    `The depth of a parabola grows with the square of the distance from its lowest point: x²/(${v.L} − x)² = ${v.s}/${v.s + v.c}. So x = ${v.L}√${v.s}/(√${v.s} + √${v.s + v.c}) = ${say(r.x)} m from B, nearer to the lower support.`,
    `Moments of the part between the lowest point and B: H = wx²/(2s) = ${v.w}(${g(r.x)})²/[2(${v.s})] = ${say(r.H)} kN. It is the same all along the cable.`,
    `The slope is steepest at the higher support. The upright part there is ${v.w}(${v.L} − ${g(r.x)}) = ${g(v.w * (v.L - r.x))} kN. T = √(${g(r.H)}² + ${g(v.w * (v.L - r.x))}²) = ${say(r.T)} kN. At B it is ${g(r.Q)} kN.`,
  ],

  refs: ['Theory of structures: parabolic cable, supports at different heights'],

  // Hand-solved: 100 m, 5 m, 4 m, 10 kN/m: 40; 2000; 2088.1.
  reference_instance: { vars: { L: 100, c: 5, s: 4, w: 10 }, answers: ['40.0', '2000', '2090'] },

  status: 'verified',
  bank_version: null,
};
