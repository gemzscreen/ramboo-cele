// HGE-SOIL-PLANE-001 — plane through a c-φ soil: normal stress, shear stress, safety against slip.
// Situation. Original scenario and wording (ROADMAP §3).
import { stressOnPlane } from '../../../js/models/stressOnPlane.js';
import { figSoilPlane } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-PLANE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Plane through a c-φ soil: normal stress, shear stress, safety against slip',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s1: { min: 220, max: 480, step: 10, unit: 'kPa' },
    s3: { min: 60, max: 180, step: 10, unit: 'kPa' },
    a: { min: 25, max: 68, step: 1, unit: 'deg' },
    c: { min: 5, max: 30, step: 1, unit: 'kPa' },
    phi: { min: 22, max: 34, step: 1, unit: 'deg' },
  },
  constraints: [
    { rule: 'safety on the plane from 1.05 to 2.5', test: (v) => v.s1 > v.s3 && ((x) => x >= 1.05 && x <= 2.5)(stressOnPlane(v).FS) },
    { rule: 'the plane is not at 45°', test: (v) => Math.abs(v.a - 45) >= 4 },
    { rule: 'the soil is not failing on any plane', test: (v) => v.s1 <= 0.97 * (v.s3 * Math.tan(((45 + v.phi / 2) * Math.PI) / 180) ** 2 + 2 * v.c * Math.tan(((45 + v.phi / 2) * Math.PI) / 180)) },
  ],

  stem: 'At a point in a dry soil below a footing, the principal stresses are {s1} kPa vertical and {s3} kPa horizontal. A thin seam passes through the point at {a}° from the horizontal. Its cohesion is {c} kPa and its angle of internal friction is {phi}°.',

  figure: figSoilPlane,
  model: stressOnPlane,
  live: null,

  items: [
    {
      ask: 'Determine the normal stress on the seam.',
      pick: 'sn', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'measuredFromVertical', value: (v, r) => 2 * r.mid - r.sn },
        { name: 'usedSingleAngle', value: (v, r) => r.mid + r.R * Math.cos((v.a * Math.PI) / 180) },
        { name: 'gaveAverage', value: (v, r) => r.mid },
        { name: 'resolvedOnlyVertical', value: (v, r) => v.s1 * Math.cos((v.a * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => r.mid + r.R * Math.sin((2 * v.a * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the shear stress on the seam.',
      pick: 't', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.t },
        { name: 'usedSingleAngle', value: (v, r) => r.R * Math.sin((v.a * Math.PI) / 180) },
        { name: 'usedCosine', value: (v, r) => Math.abs(r.R * Math.cos((2 * v.a * Math.PI) / 180)) },
        { name: 'usedSumOfStresses', value: (v, r) => r.mid * Math.sin((2 * v.a * Math.PI) / 180) },
        { name: 'gaveStrength', value: (v, r) => r.strength },
      ],
    },
    {
      ask: 'Determine the factor of safety against slip along the seam.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutCohesion', value: (v, r) => (r.strength - v.c) / r.t },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.FS },
        { name: 'usedVerticalStress', value: (v, r) => (v.c + v.s1 * Math.tan((v.phi * Math.PI) / 180)) / r.t },
        { name: 'usedHorizontalStress', value: (v, r) => (v.c + v.s3 * Math.tan((v.phi * Math.PI) / 180)) / r.t },
        { name: 'usedSineOfFriction', value: (v, r) => (v.c + r.sn * Math.sin((v.phi * Math.PI) / 180)) / r.t },
      ],
    },
  ],

  solution: (v, r) => [
    `Center and radius of the Mohr circle: (${v.s1} + ${v.s3})/2 = ${g(r.mid)} kPa and (${v.s1} − ${v.s3})/2 = ${g(r.R)} kPa.`,
    `The vertical stress acts on a horizontal plane, so the seam is at 2(${v.a}°) = ${2 * v.a}° on the circle. Normal stress: ${g(r.mid)} + ${g(r.R)} cos ${2 * v.a}° = ${say(r.sn)} kPa.`,
    `Shear stress: ${g(r.R)} sin ${2 * v.a}° = ${say(r.t)} kPa.`,
    `Strength: c + σ<sub>n</sub> tan φ = ${v.c} + ${g(r.sn)} tan ${v.phi}° = ${g(r.strength)} kPa. Factor of safety: ${g(r.strength)}/${g(r.t)} = ${say(r.FS)}.`,
  ],

  refs: ['Stresses on an inclined plane from the Mohr circle', 'Mohr-Coulomb strength: s = c + σ tan φ'],

  // Hand-solved: 200 + 100 cos 100° = 182.64; 100 sin 100° = 98.48; (20 + 182.64 × 0.53171)/98.48 = 1.1891.
  reference_instance: { vars: { s1: 300, s3: 100, a: 50, c: 20, phi: 28 }, answers: ['183', '98.5', '1.19'] },

  status: 'verified',
  bank_version: null,
};
