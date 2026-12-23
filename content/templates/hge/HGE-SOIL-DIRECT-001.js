// HGE-SOIL-DIRECT-001 — strength of a soil from two direct shear tests.
// Situation. Original scenario and wording (ROADMAP §3).
import { directShearTwo } from '../../../js/models/directShearTwo.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-SOIL-DIRECT-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Two direct shear tests: friction angle, cohesion, strength in the field',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s1: { min: 50, max: 120, step: 10, unit: 'kPa' },
    t1: { min: 35, max: 110, step: 1, unit: 'kPa' },
    s2: { min: 150, max: 300, step: 10, unit: 'kPa' },
    t2: { min: 70, max: 210, step: 1, unit: 'kPa' },
    s: { min: 60, max: 280, step: 20, unit: 'kPa' },
  },
  constraints: [
    { rule: 'friction angle between 16 and 34 degrees and cohesion between 8 and 25 kPa', test: (v) => { if (v.t2 <= v.t1) return false; const r = directShearTwo(v); return r.phi >= 16 && r.phi <= 34 && r.c >= 8 && r.c <= 25; } },
    { rule: 'field stress between the two test stresses', test: (v) => v.s > v.s1 && v.s < v.s2 },
  ],

  stem: 'Two specimens of the same clayey sand, taken from the slope beside a new access road, were sheared slowly in a direct shear box so that no pore pressure built up. '
    + 'The first failed at a shear stress of {t1} kPa under a normal stress of {s1} kPa, and the second at {t2} kPa under {s2} kPa. '
    + 'On a plane in the slope that is to be checked, the effective normal stress is {s} kPa.',

  figure: null,
  model: directShearTwo,
  live: null,

  items: [
    {
      ask: 'What friction angle do the two tests give?',
      pick: 'phi', unit: '°', sig: 3,
      distractors: [
        { name: 'usedSecondTestThroughOrigin', value: (v, r) => (Math.atan(v.t2 / v.s2) * 180) / Math.PI },
        { name: 'usedFirstTestThroughOrigin', value: (v, r) => (Math.atan(v.t1 / v.s1) * 180) / Math.PI },
        { name: 'usedSineOfTheSlope', value: (v, r) => (Math.asin(r.m) * 180) / Math.PI },
        { name: 'gaveComplement', value: (v, r) => 90 - r.phi },
        { name: 'averagedTheTwoRatios', value: (v, r) => (Math.atan((v.t1 / v.s1 + v.t2 / v.s2) / 2) * 180) / Math.PI },
        { name: 'dividedByTheLargerStress', value: (v, r) => (Math.atan((v.t2 - v.t1) / v.s2) * 180) / Math.PI },
      ],
    },
    {
      ask: 'Determine the cohesion of the soil.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveDifferenceOfShearStresses', value: (v, r) => v.t2 - v.t1 },
        { name: 'addedTheFrictionPart', value: (v, r) => v.t1 + v.s1 * r.m },
        { name: 'gaveHalfOfTheFirstStress', value: (v, r) => v.t1 / 2 },
        { name: 'gaveFrictionPartOfTestOne', value: (v, r) => v.s1 * r.m },
        { name: 'usedSineOfTheAngle', value: (v, r) => v.t1 - v.s1 * Math.sin((r.phi * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the shear stress that the soil can resist on the plane in the slope.',
      pick: 'tf', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'forgotTheCohesion', value: (v, r) => v.s * r.m },
        { name: 'scaledTheFirstTest', value: (v, r) => (v.t1 * v.s) / v.s1 },
        { name: 'subtractedTheCohesion', value: (v, r) => v.s * r.m - r.c },
        { name: 'usedSineOfTheAngle', value: (v, r) => r.c + v.s * Math.sin((r.phi * Math.PI) / 180) },
        { name: 'averagedTheTests', value: (v, r) => (v.t1 + v.t2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `The tests are drained, so the applied normal stresses are effective stresses. Both failures lie on the strength line τ = c + σ tan φ. Its slope is tan φ = (${v.t2} − ${v.t1})/(${v.s2} − ${v.s1}) = ${g(r.m)}, so φ = ${f(r.phi)}°.`,
    `Put the first test back in: c = ${v.t1} − ${v.s1}(${g(r.m)}) = ${f(r.c)} kPa. The second test gives the same value.`,
    `On the plane in the slope: τ = ${g(r.c)} + ${v.s}(${g(r.m)}) = ${f(r.tf)} kPa.`,
  ],

  refs: ['Mohr-Coulomb strength: τ = c + σ tan φ', 'Direct shear test: σ = N/A, τ = S/A at failure'],

  // Hand-solved: tan phi = 50/100 = 0.5, phi = 26.565 deg; c = 70 - 50 = 20; tau = 20 + 160(0.5) = 100.
  reference_instance: { vars: { s1: 100, t1: 70, s2: 200, t2: 120, s: 160 }, answers: ['26.6', '20.0', '100'] },

  status: 'verified',
  bank_version: null,
};
