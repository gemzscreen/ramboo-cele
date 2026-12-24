// HGE-SOIL-BOXCIRCLE-001 — shear box test on dry sand: friction angle, largest principal stress, its plane.
// Situation. Original scenario and wording (ROADMAP §3).
import { shearBoxCircle } from '../../../js/models/shearBoxCircle.js';
import { figShearBoxCircle } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-BOXCIRCLE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Shear box test on dry sand: friction angle, largest principal stress, its plane',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    n: { min: 60, max: 240, step: 10, unit: 'kPa' },
    t: { min: 35, max: 190, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the sand has a friction angle of 29 to 42 degrees', test: (v) => v.t / v.n >= 0.554 && v.t / v.n <= 0.9 },
  ],

  stem: 'A sample of dry cohesionless sand is tested in a direct shear box. The normal stress on the level plane between the two halves of the box is {n} kPa. The sand fails along this plane when the shear stress on it is {t} kPa.',

  figure: figShearBoxCircle,
  model: shearBoxCircle,
  live: null,

  items: [
    {
      ask: 'Determine the friction angle of the sand.',
      pick: 'phi', unit: '°', sig: 3,
      distractors: [
        { name: 'usedSine', value: (v, r) => (Math.asin(v.t / v.n) * 180) / Math.PI },
        { name: 'usedCotangent', value: (v, r) => 90 - r.phi },
        { name: 'usedHalfAngle', value: (v, r) => r.phi / 2 },
        { name: 'tookFromCircle', value: (v, r) => (Math.atan((2 * v.t) / v.n) * 180) / Math.PI },
        { name: 'usedFailurePlane', value: (v, r) => 45 + r.phi / 2 },
        { name: 'usedSmallAngle', value: (v, r) => (Math.atan(v.t / (2 * v.n)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.phi) >= 0.05 * Math.abs(r.phi),
    },
    {
      ask: 'Determine the major principal stress in the sand at failure.',
      pick: 's1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'tookNormalStressAsMinor', value: (v, r) => v.n * ((1 + Math.sin(Math.atan(v.t / v.n))) / (1 - Math.sin(Math.atan(v.t / v.n)))) },
        { name: 'addedStresses', value: (v, r) => v.n + v.t },
        { name: 'gaveMinor', value: (v, r) => r.s3 },
        { name: 'gaveCenter', value: (v, r) => r.C },
        { name: 'usedShearAsRadius', value: (v, r) => r.C + v.t },
        { name: 'gaveResultant', value: (v, r) => Math.hypot(v.n, v.t) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.05 * Math.abs(r.s1),
    },
    {
      ask: 'What angle does the plane of the major principal stress make with the level failure plane?',
      pick: 'a', unit: '°', sig: 3,
      distractors: [
        { name: 'subtractedHalfAngle', value: (v, r) => 90 - r.a },
        { name: 'tookLevelPlane', value: (v, r) => 90 - r.phi },
        { name: 'usedWholeAngle', value: (v, r) => 45 + r.phi },
        { name: 'gaveAngleOfFriction', value: (v, r) => r.phi },
        { name: 'usedFortyFive', value: (v, r) => 45 },
        { name: 'doubledAngle', value: (v, r) => 2 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.05 * Math.abs(r.a),
    },
  ],

  solution: (v, r) => [
    `Without cohesion tan φ = τ/σ = ${v.t}/${v.n}, so φ = ${say(r.phi)}°.`,
    `The strength line touches the Mohr circle at (${v.n}, ${v.t}). The center is at ${v.n} + ${v.t} tan φ = ${g(r.C)} kPa and the radius is ${v.t}/cos φ = ${g(r.R)} kPa.`,
    `σ₁ = ${g(r.C)} + ${g(r.R)} = ${say(r.s1)} kPa, and σ₃ = ${g(r.C)} − ${g(r.R)} = ${g(r.s3)} kPa.`,
    `The failure plane is at 45° + φ/2 = ${say(r.a)}° to the plane of σ₁. In a shear box the failure plane is level, so the principal planes have turned.`,
  ],

  refs: ['Soil mechanics: Mohr circle at failure in the direct shear test'],

  // Hand-solved: atan 0.75 = 36.9; 156.25 + 93.75 = 250; 45 + 18.4 = 63.4.
  reference_instance: { vars: { n: 100, t: 75 }, answers: ['36.9', '250', '63.4'] },

  status: 'verified',
  bank_version: null,
};
