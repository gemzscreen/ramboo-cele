// MSTE-SURV-OFFSET-001 — curve set out by offsets from the tangent.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tangentOffset } from '../../../js/models/tangentOffset.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-OFFSET-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Curve set out by offsets from the tangent',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    R: { min: 80, max: 400, step: 10, unit: 'm' },
    x: { min: 20, max: 120, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the offset is 2 m or more, and the short formula is off by 3% or more', test: (v) => { let r; try { r = tangentOffset(v); } catch { return false; } return r.y >= 2 && v.x <= 0.6 * v.R && r.half / r.y <= 0.97; } },
  ],

  stem: 'The edge of a road bends along a circular curve with a radius of {R} m. A crew sets it out with a tape only, by offsets at right angles to the tangent at the start of the curve.',

  figure: null,
  model: tangentOffset,
  live: null,

  items: [
    {
      ask: 'What exact offset gives the point of the curve that lies opposite a mark {x} m from the start, measured along the tangent?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedShortFormula', value: (v, r) => r.half },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.half },
        { name: 'addedSquares', value: (v, r) => Math.sqrt(v.R * v.R + v.x * v.x) - v.R },
        { name: 'usedQuarter', value: (v, r) => r.half / 2 },
        { name: 'usedSecant', value: (v, r) => (v.R * v.R) / Math.sqrt(v.R * v.R - v.x * v.x) - v.R },
        { name: 'usedTangentOfAngle', value: (v, r) => v.x * Math.tan(Math.asin(v.x / v.R)) },
      ],
      valid: (x) => x > 0.3,
    },
  ],

  solution: (v, r) => [
    `The center lies ${v.R} m from the tangent, measured at right angles to it from the start of the curve.`,
    `From the center to the point: ${v.x} m along the tangent and √(${v.R}² − ${v.x}²) = ${g(v.R - r.y)} m toward it.`,
    `Offset: ${v.R} − ${g(v.R - r.y)} = ${say(r.y)} m. The short formula x²/(2R) gives ${g(r.half)} m, which is good only for small distances.`,
  ],

  refs: ['Surveying: laying out a circular curve by tangent offsets'],

  // Hand-solved: 130 − √(16,900 − 2500) = 130 − 120 = 10.0.
  reference_instance: { vars: { R: 130, x: 50 }, answers: ['10.0'] },

  status: 'verified',
  bank_version: null,
};
