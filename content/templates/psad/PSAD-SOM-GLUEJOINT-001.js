// PSAD-SOM-GLUEJOINT-001 — glued joint that slants across a pulled timber: shear and tension on the joint, largest pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { slantJoint } from '../../../js/models/slantJoint.js';
import { figScarfJoint } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-GLUEJOINT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Glued joint that slants across a pulled timber: shear and tension on the joint, largest pull',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 12, max: 40, step: 2, unit: 'kN' },
    b: { min: 80, max: 120, step: 10, unit: 'mm' },
    h: { min: 120, max: 200, step: 10, unit: 'mm' },
    q: { min: 15, max: 40, step: 1, unit: '°' },
    ta: { min: 0.7, max: 1.2, step: 0.1, unit: 'MPa' },
    sa: { min: 0.3, max: 0.6, step: 0.05, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the two limits differ by 10% or more', test: (v) => { let r; try { r = slantJoint(v); } catch { return false; } return Math.abs(r.Pt / r.Ps - 1) >= 0.1; } },
    { rule: 'the joint is safe', test: (v) => { let r; try { r = slantJoint(v); } catch { return false; } return r.Pa >= 1.05 * v.P; } },
  ],

  stem: 'Two pieces of timber, {b} mm by {h} mm, are glued together end to end. The glued joint slants across the depth at an angle of {q}° with the length of the timber. The timber is pulled along its axis with {P} kN. The glue may carry {ta} MPa in shear and {sa} MPa in tension at a right angle to the joint. Check each limit by itself.',

  figure: figScarfJoint,
  model: slantJoint,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress along the joint.',
      pick: 't', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveWholeStress', value: (v, r) => r.p },
        { name: 'gaveTension', value: (v, r) => r.s },
        { name: 'leftOutArea', value: (v, r) => r.p * Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedSineTwo', value: (v, r) => 2 * r.t },
        { name: 'usedCosineSquared', value: (v, r) => r.p * Math.cos((v.q * Math.PI) / 180) ** 2 },
        { name: 'usedSineOnly', value: (v, r) => r.p * Math.sin((v.q * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'Determine the tensile stress at a right angle to the joint.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveWholeStress', value: (v, r) => r.p },
        { name: 'gaveShear', value: (v, r) => r.t },
        { name: 'usedSineOnly', value: (v, r) => r.p * Math.sin((v.q * Math.PI) / 180) },
        { name: 'usedCosineSquared', value: (v, r) => r.p * Math.cos((v.q * Math.PI) / 180) ** 2 },
        { name: 'usedTangent', value: (v, r) => r.p * Math.tan((v.q * Math.PI) / 180) ** 2 },
        { name: 'halved', value: (v, r) => r.s / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Determine the largest pull that the joint may carry.',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'otherLimit', value: (v, r) => Math.max(r.Pt, r.Ps) },
        { name: 'usedStraightJoint', value: (v, r) => (v.sa * v.b * v.h) / 1000 },
        { name: 'usedShearOnArea', value: (v, r) => (v.ta * v.b * v.h) / 1000 },
        { name: 'sumOfLimits', value: (v, r) => r.Pt + r.Ps },
        { name: 'meanOfLimits', value: (v, r) => (r.Pt + r.Ps) / 2 },
        { name: 'halved', value: (v, r) => r.Pa / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
  ],

  solution: (v, r) => [
    `Stress on a straight cut: ${1000 * v.P}/(${v.b} × ${v.h}) = ${g(r.p)} MPa. The slanting joint is 1/sin ${v.q}° times as long as a straight cut, and the part of the pull along it is P cos ${v.q}°. τ = ${g(r.p)} sin ${v.q}° cos ${v.q}° = ${say(r.t)} MPa.`,
    `The part at a right angle to the joint is P sin ${v.q}°: σ = ${g(r.p)} sin² ${v.q}° = ${say(r.s)} MPa.`,
    `Shear limit: ${v.P}(${v.ta}/${g(r.t)}) = ${g(r.Pt)} kN. Tension limit: ${v.P}(${v.sa}/${g(r.s)}) = ${g(r.Ps)} kN. The smaller one governs: ${say(r.Pa)} kN.`,
  ],

  refs: ['Strength of materials: stress on an inclined plane'],

  // Hand-solved: 0.577; 0.333; 24.0.
  reference_instance: { vars: { P: 20, b: 100, h: 150, q: 30, ta: 0.9, sa: 0.4 }, answers: ['0.577', '0.333', '24.0'] },

  status: 'verified',
  bank_version: null,
};
