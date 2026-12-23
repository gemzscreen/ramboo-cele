// HGE-SOIL-TWOTESTS-001 — two drained triaxial tests: friction angle, cohesion, strength at a third cell pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoDrainedTests } from '../../../js/models/twoDrainedTests.js';
import { figTwoCircles } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TWOTESTS-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Two drained triaxial tests: friction angle, cohesion, strength at a third cell pressure',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s1: { min: 40, max: 80, step: 10, unit: 'kPa' },
    d1: { min: 90, max: 240, step: 5, unit: 'kPa' },
    s2: { min: 120, max: 200, step: 10, unit: 'kPa' },
    d2: { min: 200, max: 460, step: 5, unit: 'kPa' },
    s3: { min: 220, max: 320, step: 20, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the friction angle is 20 to 32 degrees and the cohesion 8 to 40 kPa', test: (v) => { let r; try { r = twoDrainedTests(v); } catch { return false; } return r.phi >= 20 && r.phi <= 32 && r.c >= 8 && r.c <= 40; } },
  ],

  stem: 'Two samples of the same clayey sand are sheared in drained triaxial tests. The first fails under a cell pressure of {s1} kPa when an axial stress of {d1} kPa has been added to it. The second fails under a cell pressure of {s2} kPa when {d2} kPa has been added. The strength of the soil follows τ = c + σ tan φ.',

  figure: figTwoCircles,
  model: twoDrainedTests,
  live: null,

  items: [
    {
      ask: 'Determine the friction angle of the soil.',
      pick: 'phi', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveFailurePlane', value: (v, r) => 45 + r.phi / 2 },
        { name: 'leftOutCohesion', value: (v, r) => (Math.asin(v.d2 / (v.d2 + 2 * v.s2)) * 180) / Math.PI },
        { name: 'usedTangent', value: (v, r) => (Math.atan((r.N - 1) / (r.N + 1)) * 180) / Math.PI },
        { name: 'halvedDifference', value: (v, r) => (Math.atan((r.N - 1) / 2) * 180) / Math.PI },
      ],
    },
    {
      ask: 'Determine the cohesion of the soil.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.c },
        { name: 'usedNforRoot', value: (v, r) => (v.s1 + v.d1 - r.N * v.s1) / (2 * r.N) },
        { name: 'leftOutRoot', value: (v, r) => (v.s1 + v.d1 - r.N * v.s1) / 2 },
        { name: 'gaveHalfAdded', value: (v, r) => v.d1 / 2 - v.s1 * Math.tan((r.phi * Math.PI) / 180) },
      ],
    },
    {
      ask: 'What axial stress must be added to a third sample, under a cell pressure of {s3} kPa, to make it fail?',
      pick: 'd3', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotal', value: (v, r) => r.d3 + v.s3 },
        { name: 'leftOutCohesion', value: (v, r) => (r.N - 1) * v.s3 },
        { name: 'usedN', value: (v, r) => v.d1 + r.N * (v.s3 - v.s1) },
        { name: 'scaledTheSecond', value: (v, r) => (v.d2 * v.s3) / v.s2 },
      ],
    },
  ],

  solution: (v, r) => [
    `At failure the larger stresses are σ₁ = ${v.s1} + ${v.d1} = ${v.s1 + v.d1} kPa and ${v.s2} + ${v.d2} = ${v.s2 + v.d2} kPa.`,
    `σ₁ = Nσ₃ + 2c√N, with N = tan²(45° + φ/2). Subtract the two tests: N = (${v.s2 + v.d2} − ${v.s1 + v.d1})/(${v.s2} − ${v.s1}) = ${g(r.N)}.`,
    `φ = 2 tan⁻¹√${g(r.N)} − 90° = ${say(r.phi)}°.`,
    `From the first test: c = [${v.s1 + v.d1} − ${g(r.N)}(${v.s1})]/(2√${g(r.N)}) = ${say(r.c)} kPa.`,
    `Third sample: σ₁ = ${g(r.N)}(${v.s3}) + 2(${g(r.c)})√${g(r.N)} = ${g(r.d3 + v.s3)} kPa. The added stress is ${g(r.d3 + v.s3)} − ${v.s3} = ${say(r.d3)} kPa.`,
  ],

  refs: ['Mohr-Coulomb failure: σ₁ = σ₃ tan²(45° + φ/2) + 2c tan(45° + φ/2)'],

  // Hand-solved: (460 − 190)/100 = 2.7, 27.35°; (190 − 135)/3.2863 = 16.7; 2.7(240) + 55 − 240 = 463.
  reference_instance: { vars: { s1: 50, d1: 140, s2: 150, d2: 310, s3: 240 }, answers: ['27.4', '16.7', '463'] },

  status: 'verified',
  bank_version: null,
};
