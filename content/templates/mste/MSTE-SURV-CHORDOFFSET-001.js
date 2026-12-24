// MSTE-SURV-CHORDOFFSET-001 — circular curve set out from its long chord: offset at a point.
// Single item. Original scenario and wording (ROADMAP §3).
import { chordOffset } from '../../../js/models/chordOffset.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-CHORDOFFSET-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Circular curve set out from its long chord: offset at a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 60, max: 250, step: 10, unit: 'm' },
    C: { min: 50, max: 160, step: 10, unit: 'm' },
    x: { min: 10, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the point lies well inside the chord', test: (v) => v.x >= 0.12 * v.C && v.x <= 0.36 * v.C },
    { rule: 'the curve is clear', test: (v) => v.C <= 1.4 * v.R && v.C >= 0.5 * v.R },
  ],

  stem: 'A wall blocks the view to the center of a circular road curve, so the curve is set out from its long chord. The radius is {R} m and the long chord is {C} m. A point P lies on the chord, {x} m from its middle.',

  figure: null,
  model: chordOffset,
  live: null,

  items: [
    {
      ask: 'How long is the offset, square to the chord, from P to the curve?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'middle', value: (v, r) => r.M },
        { name: 'fromTangent', value: (v, r) => v.R - Math.sqrt(v.R ** 2 - v.x ** 2) },
        { name: 'straightLine', value: (v, r) => r.M * (1 - (2 * v.x) / v.C) },
        { name: 'fromEnd', value: (v, r) => Math.sqrt(v.R ** 2 - (v.C / 2 - v.x) ** 2) - r.b },
        { name: 'halfOnly', value: (v, r) => r.y / 2 },
        { name: 'approximateHalf', value: (v, r) => (v.C * v.C) / (4 * v.R) - (v.x * v.x) / v.R },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.025 * r.y,
    },
  ],

  solution: (v, r) => [
    `The center lies √(${v.R}² − ${v.C / 2}²) = ${r.b.toFixed(3)} m from the chord.`,
    `At ${v.x} m from the middle, the curve is √(${v.R}² − ${v.x}²) = ${(r.y + r.b).toFixed(3)} m from the line through the center that is parallel to the chord.`,
    `Offset: ${(r.y + r.b).toFixed(3)} − ${r.b.toFixed(3)} = ${say(r.y)} m. In the middle it is ${g(r.M)} m.`,
  ],

  refs: ['Surveying: simple curves, offsets from the long chord'],

  // Hand-solved: sqrt(9600) - 80 = 17.98 m.
  reference_instance: { vars: { R: 100, C: 120, x: 20 }, answers: ['18.0'] },

  status: 'verified',
  bank_version: null,
};
