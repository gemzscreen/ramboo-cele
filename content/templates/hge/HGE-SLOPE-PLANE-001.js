// HGE-SLOPE-PLANE-001 — cut with a plane slip surface through the toe (Culmann): weight, factor of safety, critical height.
// Situation. Original scenario and wording (ROADMAP §3).
import { planeSlide } from '../../../js/models/planeSlide.js';
import { figPlaneSlide } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-SLOPE-PLANE-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Cut with a plane slip surface through the toe (Culmann): weight, factor of safety, critical height',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 4, max: 10, step: 0.5, unit: 'm' },
    beta: { min: 55, max: 85, step: 5, unit: '°' },
    theta: { min: 35, max: 55, step: 1, unit: '°' },
    c: { min: 12, max: 35, step: 1, unit: 'kPa' },
    phi: { min: 10, max: 24, step: 1, unit: '°' },
    g: { min: 16.5, max: 19.5, step: 0.1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the plane lies well between the friction angle and the face', test: (v) => v.theta >= v.phi + 15 && v.theta <= v.beta - 10 },
    { rule: 'factor of safety between 1.2 and 2.5', test: (v) => { if (v.theta <= v.phi || v.theta >= v.beta) return false; const { FS } = planeSlide(v); return FS >= 1.2 && FS <= 2.5; } },
    { rule: 'the soil above the plane and the soil cut away differ in weight', test: (v) => { const t = (x) => Math.tan((x * Math.PI) / 180); return Math.abs(t(v.beta) / t(v.theta) - 2) >= 0.15; } },
    { rule: 'the critical height is up to 25 m', test: (v) => { if (v.theta <= v.phi || v.theta >= v.beta) return false; return planeSlide(v).Hcr <= 25; } },
  ],

  stem: 'A cut {H} m high with a level top is made in soil with a unit weight of {g} kN/m³, a cohesion of {c} kPa and a friction angle of {phi}°. The face of the cut slopes at {beta}° with the horizontal. Sliding is to be checked along a plane through the toe at {theta}° with the horizontal, with the strength of the soil given above. There is no water, and no crack at the top. Consider a strip of cut 1 m long.',

  figure: figPlaneSlide,
  model: planeSlide,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the soil above the plane.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeTriangleToVertical', value: (v, r) => (0.5 * v.g * v.H * v.H) / Math.tan((v.theta * Math.PI) / 180) },
        { name: 'leftOutOneHalf', value: (v, r) => 2 * r.W },
        { name: 'usedSoilOutsideTheFace', value: (v, r) => (0.5 * v.g * v.H * v.H) / Math.tan((v.beta * Math.PI) / 180) },
        { name: 'usedTangents', value: (v, r) => 0.5 * v.g * v.H * v.H * (Math.tan((v.beta * Math.PI) / 180) - Math.tan((v.theta * Math.PI) / 180)) },
      ],
    },
    {
      ask: 'Determine the factor of safety against sliding along this plane.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => (v.c * r.L) / r.T },
        { name: 'leftOutCohesion', value: (v, r) => (r.N * Math.tan((v.phi * Math.PI) / 180)) / r.T },
        { name: 'usedHeightForLength', value: (v, r) => (v.c * v.H + r.N * Math.tan((v.phi * Math.PI) / 180)) / r.T },
        { name: 'usedFullWeightAsNormal', value: (v, r) => (v.c * r.L + r.W * Math.tan((v.phi * Math.PI) / 180)) / r.T },
        { name: 'dividedByWeight', value: (v, r) => (v.c * r.L + r.N * Math.tan((v.phi * Math.PI) / 180)) / r.W },
      ],
    },
    {
      ask: 'With the worst plane through the toe, what is the critical height of a cut with this slope?',
      pick: 'Hcr', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => (4 * v.c * Math.sin((v.beta * Math.PI) / 180)) / (v.g * (1 - Math.cos((v.beta * Math.PI) / 180))) },
        { name: 'usedVerticalCut', value: (v, r) => ((4 * v.c) / v.g) * Math.tan(((45 + v.phi / 2) * Math.PI) / 180) },
        { name: 'usedTwoForFour', value: (v, r) => r.Hcr / 2 },
        { name: 'multipliedByFactorOfSafety', value: (v, r) => v.H * r.FS },
        { name: 'leftOutSlopeAngles', value: (v, r) => (4 * v.c) / v.g },
      ],
    },
  ],

  solution: (v, r) => [
    `The soil above the plane is a triangle with its base on the level top: H(cot θ − cot β) = ${v.H}(cot ${v.theta}° − cot ${v.beta}°) = ${g((2 * r.W) / (v.g * v.H))} m. Weight: ½(${v.g})(${v.H})(${g((2 * r.W) / (v.g * v.H))}) = ${f(r.W)} kN.`,
    `Length of the plane: ${v.H}/sin ${v.theta}° = ${g(r.L)} m. Normal force W cos θ = ${g(r.N)} kN; driving force W sin θ = ${g(r.T)} kN.`,
    `Factor of safety: [${v.c}(${g(r.L)}) + ${g(r.N)} tan ${v.phi}°]/${g(r.T)} = ${f(r.FS)}.`,
    `The worst plane is at (β + φ)/2 = ${g(r.worst)}°. Critical height: H<sub>cr</sub> = (4c/γ)[sin β cos φ/(1 − cos(β − φ))] = (4 × ${v.c}/${v.g})[sin ${v.beta}° cos ${v.phi}°/(1 − cos ${g(v.beta - v.phi)}°)] = ${f(r.Hcr)} m.`,
  ],

  refs: ['Culmann’s method for a plane slip surface through the toe'],

  // Hand-solved: W = ½(18)(6)(6 cot45 - 6 cot70) = 206.07; FS = [20(8.4853) + 145.72 tan15]/145.72 = 1.4326; Hcr = (80/18)(0.93969 × 0.96593)/(1 - cos55) = 9.460 m.
  reference_instance: { vars: { H: 6, beta: 70, theta: 45, c: 20, phi: 15, g: 18 }, answers: ['206', '1.43', '9.46'] },

  status: 'verified',
  bank_version: null,
};
