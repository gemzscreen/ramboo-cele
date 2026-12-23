// MSTE-SURV-TREE-001 — simple curve that must pass through a given point.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { curveThroughPoint } from '../../../js/models/curveThroughPoint.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-TREE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Simple curve that must pass through a given point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    I: { min: 30, max: 80, step: 2, unit: '°' },
    d: { min: 12, max: 60, step: 1, unit: 'm' },
    q: { min: 40, max: 80, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the point is on the arc, not near its start', test: (v) => v.q <= 175 - v.I && v.q >= 0.6 * (90 - v.I / 2) },
    { rule: 'the radius is 60 to 500 m', test: (v) => { let r; try { r = curveThroughPoint(v); } catch { return false; } return r.R >= 60 && r.R <= 500 && r.X < 0.8 * r.T; } },
    { rule: 'the culvert is well away from the middle of the curve', test: (v) => { let r; try { r = curveThroughPoint(v); } catch { return false; } return Math.abs(v.d / (1 / Math.cos((v.I * Math.PI) / 360) - 1) / r.R - 1) >= 0.06; } },
  ],

  stem: 'Two straight roads meet at a vertex V with a deflection angle of {I}°. A circular curve must join them and pass over an old culvert. The culvert is {d} m from V, and the line from V to it makes an angle of {q}° with the back tangent, toward the inside of the curve.',

  figure: null,
  model: curveThroughPoint,
  live: null,

  items: [
    {
      ask: 'Determine the radius of the curve.',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookPointAsMiddle', value: (v, r) => v.d / (1 / Math.cos((v.I * Math.PI) / 360) - 1) },
        { name: 'tookSmallerRoot', value: (v, r) => (r.s - Math.sqrt(r.s * r.s - r.t * r.t * v.d * v.d)) / (r.t * r.t) },
        { name: 'gaveTangentDistance', value: (v, r) => r.T },
        { name: 'leftOutRoot', value: (v, r) => (2 * r.s) / (r.t * r.t) },
        { name: 'tookOneRootTerm', value: (v, r) => r.s / (r.t * r.t) },
        { name: 'usedWholeAngle', value: (v, r) => v.d / (1 / Math.cos((v.I * Math.PI) / 180) - 1) },
        { name: 'usedOffsetOnly', value: (v, r) => r.Y / (1 - Math.cos((v.I * Math.PI) / 360)) },
      ],
      valid: (x) => x > 5 && x < 5000,
    },
  ],

  solution: (v, r) => [
    `Put the origin at V and x along the back tangent. The culvert is at x = ${v.d} cos ${v.q}° = ${g(r.X)} m and y = ${v.d} sin ${v.q}° = ${g(r.Y)} m.`,
    `The center is at x = R tan ${v.I / 2}° = ${g(r.t)}R and y = R.`,
    `The culvert is on the circle: (${g(r.t)}R − ${g(r.X)})² + (R − ${g(r.Y)})² = R², or ${g(r.t * r.t)}R² − ${g(2 * r.s)}R + ${g(v.d * v.d)} = 0.`,
    `The larger root is the curve that passes the culvert on its near side: R = ${say(r.R)} m. With the smaller root the culvert would be on the far side of the circle.`,
  ],

  refs: ['Surveying: simple curve through a fixed point'],

  // Hand-solved: t = 0.57735; X = 3.4730, Y = 19.6962; s = 21.7013; R = [21.7013 + √(470.95 − 133.33)]/0.33333 = 120.
  reference_instance: { vars: { I: 60, d: 20, q: 80 }, answers: ['120'] },

  status: 'verified',
  bank_version: null,
};
