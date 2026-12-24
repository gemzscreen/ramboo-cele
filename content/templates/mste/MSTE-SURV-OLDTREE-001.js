// MSTE-SURV-OLDTREE-001 — road curve that must pass inside an old tree near the intersection of the tangents: radius.
// Single item. Original scenario and wording (ROADMAP §3).
import { bypassCurve } from '../../../js/models/bypassCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-OLDTREE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Road curve that must pass inside an old tree near the intersection of the tangents: radius',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    I: { min: 24, max: 90, step: 2, unit: '°' },
    E: { min: 5, max: 30, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a common radius', test: (v) => { let r; try { r = bypassCurve(v); } catch { return false; } return r.R >= 50 && r.R <= 500; } },
  ],

  stem: 'Two straight parts of a road meet at an intersection angle of {I}°. An old acacia tree stands at the point of intersection. To save the tree, the middle of the simple curve that joins the two parts must be {E} m from the point of intersection (the external distance).',

  figure: null,
  model: bypassCurve,
  live: null,

  items: [
    {
      ask: 'What radius must the curve have?',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'middleOrdinate', value: (v, r) => v.E / (1 - Math.cos((v.I * Math.PI) / 360)) },
        { name: 'fullAngle', value: (v, r) => v.E / (1 / Math.cos((v.I * Math.PI) / 180) - 1) },
        { name: 'tangent', value: (v, r) => v.E / Math.tan((v.I * Math.PI) / 360) },
        { name: 'fullMiddleOrdinate', value: (v, r) => v.E / (1 - Math.cos((v.I * Math.PI) / 180)) },
        { name: 'tangentLength', value: (v, r) => r.T },
        { name: 'quarterTangent', value: (v, r) => v.E / Math.tan((v.I * Math.PI) / 720) },
        { name: 'sine', value: (v, r) => v.E / Math.sin((v.I * Math.PI) / 360) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.025 * r.R,
    },
  ],

  solution: (v, r) => [
    `The line from the center to the point of intersection is the long side of a right triangle: it is R/cos(I/2) long, and the first R of it ends at the curve.`,
    `So E = R/cos(I/2) − R = R[1/cos ${v.I / 2}° − 1] = ${g(v.E / r.R)}R.`,
    `R = ${v.E}/${g(v.E / r.R)} = ${say(r.R)} m.`,
  ],

  refs: ['Surveying: simple curves, external distance'],

  // Hand-solved: 1/cos 20 - 1 = 0.0641778; 8/0.0641778 = 124.65.
  reference_instance: { vars: { I: 40, E: 8 }, answers: ['125'] },

  status: 'verified',
  bank_version: null,
};
