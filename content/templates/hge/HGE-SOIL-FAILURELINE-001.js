// HGE-SOIL-FAILURELINE-001 — failure line in a plot of half difference against half sum: friction angle, cohesion, axial stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { failureLine } from '../../../js/models/failureLine.js';
import { figFailureLine } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-FAILURELINE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Failure line in a plot of half difference against half sum: friction angle, cohesion, axial stress',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 6, max: 36, step: 1, unit: 'kPa' },
    t: { min: 18, max: 31, step: 0.5, unit: '°' },
    s3: { min: 60, max: 300, step: 10, unit: 'kPa' },
  },
  constraints: [
  ],

  stem: 'Several drained triaxial tests are made on one soil. For each test the effective stresses at failure are plotted as one point, with p = (σ<sub>1</sub>′ + σ<sub>3</sub>′)/2 to the right and q = (σ<sub>1</sub>′ − σ<sub>3</sub>′)/2 upward. The points lie on a straight line that meets the q axis at {a} kPa and rises at {t}° from the p axis. The scales of both axes are the same.',

  figure: figFailureLine,
  model: failureLine,
  live: null,

  items: [
    {
      ask: 'Determine the effective friction angle of the soil.',
      pick: 'f', unit: '°', sig: 3,
      distractors: [
        { name: 'angleOfTheLine', value: (v, r) => v.t },
        { name: 'tangentOfSine', value: (v, r) => (Math.atan(Math.sin((v.t * Math.PI) / 180)) * 180) / Math.PI },
        { name: 'planeAngle', value: (v, r) => 45 + r.f / 2 },
        { name: 'halfAngle', value: (v, r) => 45 - v.t },
        { name: 'complement', value: (v, r) => 90 - 2 * v.t },
        { name: 'halfSlope', value: (v, r) => (Math.asin(r.s / 2) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the effective cohesion.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'intercept', value: (v, r) => v.a },
        { name: 'timesCosine', value: (v, r) => v.a * Math.cos((r.f * Math.PI) / 180) },
        { name: 'byCosineOfLine', value: (v, r) => v.a / Math.cos((v.t * Math.PI) / 180) },
        { name: 'bySlope', value: (v, r) => v.a / r.s },
        { name: 'timesTangent', value: (v, r) => v.a * Math.tan((r.f * Math.PI) / 180) },
        { name: 'cosineTwice', value: (v, r) => v.a / Math.cos((r.f * Math.PI) / 180) ** 2 },
        { name: 'double', value: (v, r) => 2 * v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.025 * r.c,
    },
    {
      ask: 'At which axial stress σ₁′ does a sample fail when its side stress σ₃′ is {s3} kPa?',
      pick: 's1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'sideStressAsMean', value: (v, r) => v.s3 + 2 * (v.a + v.s3 * r.s) },
        { name: 'noCohesion', value: (v, r) => v.s3 * (1 + r.s) / (1 - r.s) },
        { name: 'halfDifference', value: (v, r) => v.s3 + r.q },
        { name: 'differenceOnly', value: (v, r) => 2 * r.q },
        { name: 'interceptOnce', value: (v, r) => (v.s3 * (1 + r.s)) / (1 - r.s) + v.a },
        { name: 'meanStress', value: (v, r) => v.s3 / (1 - r.s) },
        { name: 'noRoot', value: (v, r) => r.s1 + 2 * r.c * (Math.tan(((45 + r.f / 2) * Math.PI) / 180) ** 2 - Math.tan(((45 + r.f / 2) * Math.PI) / 180)) },
        { name: 'tangentAsSlope', value: (v, r) => v.s3 + (2 * (v.a + v.s3 * Math.tan((r.f * Math.PI) / 180))) / (1 - Math.tan((r.f * Math.PI) / 180)) },
        { name: 'halfSumAdded', value: (v, r) => r.s1 + v.s3 },
        { name: 'lineAngle', value: (v, r) => v.s3 * Math.tan(((45 + v.t / 2) * Math.PI) / 180) ** 2 + 2 * v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
  ],

  solution: (v, r) => [
    `The top of a Mohr circle has the coordinates p and q. The Mohr-Coulomb line gives q = c′ cos φ′ + p sin φ′. So the slope of the plotted line is sin φ′: sin φ′ = tan ${v.t}° = ${g(r.s)}, φ′ = ${say(r.f)}°.`,
    `The intercept is c′ cos φ′ = ${v.a} kPa, so c′ = ${v.a}/cos ${g(r.f)}° = ${say(r.c)} kPa. Both true values are larger than those read from the plot.`,
    `p = σ<sub>3</sub>′ + q, so q = ${v.a} + (${v.s3} + q)(${g(r.s)}) and q = (${v.a} + ${g(v.s3 * r.s)})/(1 − ${g(r.s)}) = ${g(r.q)} kPa. σ<sub>1</sub>′ = ${v.s3} + 2(${g(r.q)}) = ${say(r.s1)} kPa.`,
  ],

  refs: ['Soil strength: Mohr-Coulomb failure, stress point plot'],

  // Hand-solved: 20 kPa, 25 degrees, 150 kPa: sine 0.466308: 27.7949; 22.6085; q = 89.9461/0.533692 = 168.536: 487.071.
  reference_instance: { vars: { a: 20, t: 25, s3: 150 }, answers: ['27.8', '22.6', '487'] },

  status: 'verified',
  bank_version: null,
};
