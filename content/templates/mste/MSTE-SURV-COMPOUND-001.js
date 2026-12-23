// MSTE-SURV-COMPOUND-001 — compound curve: tangent from the point of intersection to the start.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { compoundTangent } from '../../../js/models/compoundTangent.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-COMPOUND-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Compound curve: tangent from the point of intersection to the start',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R1: { min: 200, max: 500, step: 20, unit: 'm' },
    R2: { min: 120, max: 400, step: 20, unit: 'm' },
    I1: { min: 15, max: 40, step: 1, unit: '°' },
    I2: { min: 15, max: 45, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the radii clearly differ, and by less than half', test: (v) => v.R1 >= 1.2 * v.R2 && v.R1 <= 1.5 * v.R2 },
    { rule: 'the turn is at most 80°', test: (v) => v.I1 + v.I2 <= 80 },
  ],

  stem: 'Two straight roads are joined by a compound curve. Its first arc has a radius of {R1} m and a central angle of {I1}°. Its second arc turns the same way, with a radius of {R2} m and a central angle of {I2}°.',

  figure: null,
  model: compoundTangent,
  live: null,

  items: [
    {
      ask: 'Determine the distance along the first road from the start of the curve to the point where the two straight roads would meet.',
      pick: 'T1', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveOtherTangent', value: (v, r) => r.T2 },
        { name: 'usedFirstRadiusOnly', value: (v, r) => v.R1 * Math.tan(((v.I1 + v.I2) * Math.PI) / 360) },
        { name: 'usedSecondRadiusOnly', value: (v, r) => v.R2 * Math.tan(((v.I1 + v.I2) * Math.PI) / 360) },
        { name: 'gaveCommonTangent', value: (v, r) => r.base },
        { name: 'leftOutFirstPart', value: (v, r) => r.T1 - r.t1 },
        { name: 'switchedAngles', value: (v, r) => r.t1 + r.T2 - r.t2 },
        { name: 'addedBothParts', value: (v, r) => r.t1 + r.base },
      ],
    },
  ],

  solution: (v, r) => [
    `Tangents of the two arcs: ${v.R1} tan ${v.I1 / 2}° = ${g(r.t1)} m and ${v.R2} tan ${v.I2 / 2}° = ${g(r.t2)} m. The common tangent is ${g(r.base)} m long.`,
    `The common tangent and the two roads form a triangle with the angles ${v.I1}° and ${v.I2}° at its ends. The third angle is 180° − ${v.I1 + v.I2}°.`,
    `Law of sines: the side on the first road is ${g(r.base)} sin ${v.I2}°/sin ${v.I1 + v.I2}° = ${g(r.T1 - r.t1)} m.`,
    `Distance: ${g(r.t1)} + ${g(r.T1 - r.t1)} = ${say(r.T1)} m.`,
  ],

  refs: ['Route surveying: compound curves'],

  // Hand-solved: 63.77 + 128.75 sin 36°/sin 60° = 63.77 + 87.39 = 151.
  reference_instance: { vars: { R1: 300, R2: 200, I1: 24, I2: 36 }, answers: ['151'] },

  status: 'verified',
  bank_version: null,
};
