// PSAD-STEEL-LOADSTIFFENERS-001 — pair of stiffeners under a load on a plate girder: bearing strength, radius of gyration, compression strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { loadStiffeners } from '../../../js/models/loadStiffeners.js';
import { figLoadStiffeners } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-LOADSTIFFENERS-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Pair of stiffeners under a load on a plate girder: bearing strength, radius of gyration, compression strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 100, max: 200, step: 10, unit: 'mm' },
    t: { min: 10, max: 20, step: 2, unit: 'mm' },
    w: { min: 8, max: 14, step: 1, unit: 'mm' },
    h: { min: 800, max: 1600, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'no local buckling of a stiffener', test: (v) => v.b / v.t <= 0.56 * Math.sqrt(200000 / 248) },
    { rule: 'the slenderness is 25 or less, with room for rounding', test: (v) => (0.75 * v.h) / Math.sqrt((v.t * (2 * v.b + v.w) ** 3) / 12 / (2 * v.b * v.t + 25 * v.w * v.w)) <= 24 },
    { rule: 'a web of a plate girder', test: (v) => v.h / v.w >= 80 && v.h / v.w <= 150 },
  ],

  stem: 'A plate girder of A36 steel (F<sub>y</sub> = 248 MPa) carries a heavy load between its supports. Under the load a stiffener of {b} mm × {t} mm is welded to each side of the web, over the full height of the web. The web is {w} mm thick and {h} mm high. The inner corners of the stiffeners are cut off by 25 mm to clear the welds of the flange, so only the rest of the width bears on the flange. Use NSCP 2015 with LRFD (φ = 0.75 for bearing, φ = 0.90 for compression).',

  figure: figLoadStiffeners,
  model: loadStiffeners,
  live: null,

  items: [
    {
      ask: 'Determine the design bearing strength of the two stiffeners where they are milled to bear on the flange.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullWidth', value: (v, r) => (0.75 * 1.8 * 248 * 2 * v.b * v.t) / 1000 },
        { name: 'oneStiffener', value: (v, r) => r.B / 2 },
        { name: 'noFactor', value: (v, r) => r.B / 1.8 },
        { name: 'compressionFactor', value: (v, r) => r.B * 1.2 },
        { name: 'noPhi', value: (v, r) => r.B / 0.75 },
        { name: 'bothCorners', value: (v, r) => (0.75 * 1.8 * 248 * 2 * (v.b - 50) * v.t) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'The two stiffeners and a strip of the web, 25 times as long as the web is thick, act as one column with a cross-shaped section. Determine its radius of gyration about the middle plane of the web. Count the area of the strip, but neglect the moment of inertia of the strip.',
      pick: 'r', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noStrip', value: (v, r) => Math.sqrt((v.t * (2 * v.b + v.w) ** 3) / 12 / (2 * v.b * v.t)) },
        { name: 'noWebThickness', value: (v, r) => Math.sqrt((v.t * (2 * v.b) ** 3) / 12 / r.A) },
        { name: 'oneStiffener', value: (v, r) => v.b / Math.sqrt(12) },
        { name: 'solidPlate', value: (v, r) => (2 * v.b + v.w) / Math.sqrt(12) },
        { name: 'aboutEdge', value: (v, r) => Math.sqrt((v.t * (2 * v.b + v.w) ** 3) / 3 / r.A) },
        { name: 'halfStrip', value: (v, r) => Math.sqrt((v.t * (2 * v.b + v.w) ** 3) / 12 / (2 * v.b * v.t + 12 * v.w * v.w)) },
        { name: 'separate', value: (v, r) => Math.sqrt((2 * v.t * v.b ** 3) / 12 / r.A) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.03 * r.r,
    },
    {
      ask: 'Determine the design strength of this column in compression. Its effective length is 0.75 times the height of the web.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noStrip', value: (v, r) => (0.9 * 248 * 2 * v.b * v.t) / 1000 },
        { name: 'noPhi', value: (v, r) => r.P / 0.9 },
        { name: 'bearingPhi', value: (v, r) => (0.75 * 248 * r.A) / 1000 },
        { name: 'oneStiffener', value: (v, r) => (0.9 * 248 * (v.b * v.t + 25 * v.w * v.w)) / 1000 },
        { name: 'endStrip', value: (v, r) => (0.9 * 248 * (2 * v.b * v.t + 12 * v.w * v.w)) / 1000 },
        { name: 'cutCorners', value: (v, r) => (0.9 * 248 * (2 * (v.b - 25) * v.t + 25 * v.w * v.w)) / 1000 },
        { name: 'bearing', value: (v, r) => r.B },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `A<sub>pb</sub> = 2(${v.b} − 25)(${v.t}) = ${g(2 * (v.b - 25) * v.t)} mm². φR<sub>n</sub> = 0.75(1.8)(248)(${g(2 * (v.b - 25) * v.t)})/1000 = ${say(r.B)} kN (NSCP 510.7).`,
    `Area: 2(${v.b})(${v.t}) + 25(${v.w})² = ${g(r.A)} mm². I = ${v.t}(2 × ${v.b} + ${v.w})³/12 = ${g(r.A * r.r * r.r / 1e6)} × 10⁶ mm⁴. r = √(I/A) = ${say(r.r)} mm.`,
    `KL/r = 0.75(${v.h})/${g(r.r)} = ${g(r.k)}, not more than 25, so buckling does not count and F<sub>cr</sub> = F<sub>y</sub> (NSCP 510.4.4). φP<sub>n</sub> = 0.9(248)(${g(r.A)})/1000 = ${say(r.P)} kN. The smaller of this and the bearing strength limits the stiffeners.`,
  ],

  refs: ['NSCP 2015 Sections 510.7, 510.4.4 and 510.10.8: stiffeners under a load'],

  // Hand-solved: 150 x 12, web 10, 1000 mm: 1004.4; 69.88; 1361.5.
  reference_instance: { vars: { b: 150, t: 12, w: 10, h: 1000 }, answers: ['1000', '69.9', '1360'] },

  status: 'verified',
  bank_version: null,
};
