// PSAD-STEEL-CHANNELS-001 — column of two channels: radius of gyration, backs in contact, gap for equal strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoChannels } from '../../../js/models/twoChannels.js';
import { figTwoChannels } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-CHANNELS-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Column of two channels: radius of gyration, backs in contact, gap for equal strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 2400, max: 6000, step: 200, unit: 'mm²' },
    Ix: { min: 14, max: 70, step: 2, unit: '10⁶ mm⁴' },
    Iy: { min: 0.8, max: 3, step: 0.2, unit: '10⁶ mm⁴' },
    x: { min: 13, max: 18, step: 0.5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the section is like a rolled channel', test: (v) => { let r; try { r = twoChannels(v); } catch { return false; } return r.r >= 75 && r.r <= 120 && (1e6 * v.Iy) / v.A >= 256 && (1e6 * v.Iy) / v.A <= 625; } },
  ],

  stem: 'A steel column is built of two equal channels that stand with their backs toward each other, flanges outward, and are laced together. Each channel has an area of {A:comma} mm². Its moment of inertia is {Ix} × 10⁶ mm⁴ about its axis perpendicular to the web and {Iy} × 10⁶ mm⁴ about its axis parallel to the web. Its centroid is {x} mm from the back of the web. The column has the same effective length about both axes. Treat the two channels as acting together.',

  figure: figTwoChannels,
  model: twoChannels,
  live: null,

  items: [
    {
      ask: 'Determine the radius of gyration of the column about the axis perpendicular to the webs.',
      pick: 'r', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOneAreaForTwo', value: (v, r) => r.r * Math.SQRT2 },
        { name: 'usedTwoAreasForOne', value: (v, r) => r.r / Math.SQRT2 },
        { name: 'addedRadii', value: (v, r) => 2 * r.r },
        { name: 'halvedRadius', value: (v, r) => r.r / 2 },
        { name: 'usedOtherAxis', value: (v, r) => Math.sqrt((1e6 * v.Iy) / v.A) },
      ],
    },
    {
      ask: 'If the backs touched each other, what would be the moment of inertia of the column about the axis parallel to the webs?',
      pick: 'I0', unit: '× 10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutTransfer', value: (v, r) => 2 * v.Iy },
        { name: 'usedOneChannel', value: (v, r) => r.I0 / 2 },
        { name: 'leftOutOwnPart', value: (v, r) => (2 * v.A * v.x ** 2) / 1e6 },
        { name: 'usedTwiceDistance', value: (v, r) => 2 * (v.Iy + (4 * v.A * v.x ** 2) / 1e6) },
        { name: 'transferredOnce', value: (v, r) => 2 * v.Iy + (v.A * v.x ** 2) / 1e6 },
      ],
    },
    {
      ask: 'What clear gap between the backs gives the column the same resistance to buckling about both axes?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutCentroid', value: (v, r) => r.s + 2 * v.x },
        { name: 'gaveHalf', value: (v, r) => r.s / 2 },
        { name: 'addedCentroid', value: (v, r) => r.s + 4 * v.x },
        { name: 'subtractedOnce', value: (v, r) => r.s + v.x },
        { name: 'usedRadiusAsGap', value: (v, r) => r.r },
        { name: 'addedCentroidGaveHalf', value: (v, r) => r.s / 2 + 2 * v.x },
      ],
    },
  ],

  solution: (v, r) => [
    `Both channels bend about the same axis across the webs, so I and A double together: r = √[${v.Ix}(10⁶)/${v.A}] = ${say(r.r)} mm.`,
    `With the backs in contact each centroid is ${v.x} mm from the axis: I = 2[${v.Iy} + ${v.A}(${v.x})²/10⁶] = ${say(r.I0)} × 10⁶ mm⁴.`,
    `Equal strength needs equal moments of inertia: ${v.Ix} = ${v.Iy} + ${v.A}z²/10⁶, so z = ${g(r.s / 2 + v.x)} mm from the axis to each centroid.`,
    `The centroid lies ${v.x} mm outside the back, so the gap is 2(${g(r.s / 2 + v.x)} − ${v.x}) = ${say(r.s)} mm.`,
  ],

  refs: ['Steel design: built-up compression members, parallel axis theorem'],

  // Hand-solved: √(40(10⁶)/4000) = 100; 2(1.5 + 1.024) = 5.05; 2(98.11 − 16) = 164.
  reference_instance: { vars: { A: 4000, Ix: 40, Iy: 1.5, x: 16 }, answers: ['100', '5.05', '164'] },

  status: 'verified',
  bank_version: null,
};
