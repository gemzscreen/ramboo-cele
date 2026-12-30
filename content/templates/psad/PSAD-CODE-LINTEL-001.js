// PSAD-CODE-LINTEL-001 — lintel over an opening in a masonry wall: weight of the triangle, moment, steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { masonryLintel } from '../../../js/models/masonryLintel.js';
import { figLintel } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-LINTEL-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.masonry-timber-provisions',
  archetype: 'Lintel over an opening in a masonry wall: weight of the triangle, moment, steel',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 1.4, max: 3.2, step: 0.1, unit: 'm' },
    t: { min: 150, max: 200, step: 50, unit: 'mm' },
    g: { min: 17, max: 22, step: 0.5, unit: 'kN/m³' },
    w0: { min: 0.6, max: 2, step: 0.1, unit: 'kN/m' },
    d: { min: 140, max: 320, step: 10, unit: 'mm' },
    fs: { min: 140, max: 140, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the depth fits the span', test: (v) => v.d >= 80 * v.L && v.d <= 130 * v.L },
    { rule: 'the weight fits the size of the lintel', test: (v) => Math.abs(v.w0 / (0.000024 * v.t * (v.d + 50)) - 1) <= 0.1 },
  ],

  stem: 'A lintel crosses an opening {L} m wide in a masonry wall {t} mm thick. The wall is much wider and higher than the opening, so it arches over it. The lintel carries only the wall inside a triangle whose two sides rise at 45° from the two edges of the opening. The wall weighs {g} kN/m³, and the lintel itself weighs {w0} kN/m. Treat it as a simple beam with this span and an effective depth of {d} mm. The allowable stress of the steel is {fs} MPa. Take j = 0.9.',

  figure: figLintel,
  model: masonryLintel,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the triangle of wall.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'squareOfWall', value: (v, r) => 4 * r.W },
        { name: 'fullHeight', value: (v, r) => 2 * r.W },
        { name: 'halfOnly', value: (v, r) => r.W / 2 },
        { name: 'equalSides', value: (v, r) => r.W * Math.sqrt(3) },
        { name: 'oneMeterHigh', value: (v, r) => (v.g * v.t * v.L) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'Determine the largest moment in the lintel.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'evenLoad', value: (v, r) => (r.W * v.L) / 8 + r.M2 },
        { name: 'loadAtMiddle', value: (v, r) => (r.W * v.L) / 4 + r.M2 },
        { name: 'leftOutLintel', value: (v, r) => r.M1 },
        { name: 'fixedEnds', value: (v, r) => (r.W * v.L) / 12 + r.M2 },
        { name: 'lintelOnly', value: (v, r) => r.M2 },
        { name: 'allAsEven', value: (v, r) => ((r.W + v.w0 * v.L) * v.L) / 12 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the steel area that the lintel needs.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutArm', value: (v, r) => 0.9 * r.As },
        { name: 'leftOutLintel', value: (v, r) => (1e6 * r.M1) / (0.9 * v.fs * v.d) },
        { name: 'evenLoad', value: (v, r) => (1e6 * ((r.W * v.L) / 8 + r.M2)) / (0.9 * v.fs * v.d) },
        { name: 'halfDepth', value: (v, r) => 2 * r.As },
        { name: 'loadAtMiddle', value: (v, r) => (1e6 * ((r.W * v.L) / 4 + r.M2)) / (0.9 * v.fs * v.d) },
        { name: 'usedHalfStress', value: (v, r) => r.As / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
  ],

  solution: (v, r) => [
    `The sides rise at 45°, so the triangle is ${v.L}/2 = ${g(v.L / 2)} m high. W = ${v.g}(${v.t / 1000})(${v.L})(${g(v.L / 2)})/2 = ${say(r.W)} kN.`,
    `For a triangular load with its peak at the middle, M = WL/6 = ${g(r.M1)} kN·m. The lintel adds ${v.w0}(${v.L})²/8 = ${g(r.M2)}. Together: ${say(r.M)} kN·m.`,
    `A<sub>s</sub> = M/(f<sub>s</sub>jd) = ${g(1e6 * r.M)}/[${v.fs}(0.9)(${v.d})] = ${say(r.As)} mm². If a floor beam rests on the wall inside the triangle, its load must be added.`,
  ],

  refs: ['Masonry: lintels with arching action, working stress design'],

  // Hand-solved: 4; 1.333 + 0.5; 97.0.
  reference_instance: { vars: { L: 2, t: 200, g: 20, w0: 1, d: 180, fs: 140 }, answers: ['4.00', '1.83', '80.8'] },

  status: 'verified',
  bank_version: null,
};
