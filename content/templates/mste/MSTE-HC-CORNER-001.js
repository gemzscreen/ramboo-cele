// MSTE-HC-CORNER-001 — land between a simple curve and its two tangents.
// Single item. Original scenario and wording (ROADMAP §3).
import { curveCorner } from '../../../js/models/curveCorner.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HC-CORNER-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Land between a simple curve and its two tangents',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 60, max: 300, step: 10, unit: 'm' },
    I: { min: 30, max: 100, step: 2, unit: '°' },
  },
  constraints: [
  ],

  stem: 'Two straight roads are joined by a simple curve with a radius of {R} m. The angle of intersection (deflection angle) is I = {I}°. The government buys the corner of land that lies between the centerline of the curve and the two tangents.',

  figure: null,
  model: curveCorner,
  live: null,

  items: [
    {
      ask: 'Determine the area of this land.',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'usedSegment', value: (v, r) => (v.R * v.R * ((v.I * Math.PI) / 180 - Math.sin((v.I * Math.PI) / 180))) / 2 },
        { name: 'oneTriangle', value: (v, r) => Math.abs(r.K / 2 - r.S) },
        { name: 'trianglesOnly', value: (v, r) => r.K },
        { name: 'sectorOnly', value: (v, r) => r.S },
        { name: 'triangleOfTangents', value: (v, r) => (r.T * r.T * Math.sin((v.I * Math.PI) / 180)) / 2 },
        { name: 'halfOnly', value: (v, r) => r.A / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `Tangent: ${v.R} tan ${g(v.I / 2)}° = ${g(r.T)} m. The two radii and the two tangents enclose ${v.R}(${g(r.T)}) = ${g(r.K)} m².`,
    `Sector of the curve: π(${v.R})²(${v.I}/360) = ${g(r.S)} m².`,
    `Land: ${g(r.K)} − ${g(r.S)} = ${say(r.A)} m².`,
  ],

  refs: ['Surveying: simple curves, areas'],

  // Hand-solved: 10000 (1 - pi/4).
  reference_instance: { vars: { R: 100, I: 90 }, answers: ['2150'] },

  status: 'verified',
  bank_version: null,
};
