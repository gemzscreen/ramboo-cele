// HGE-SOIL-BACKPRESSURE-001 — drained triaxial test with a back pressure: effective stress, friction angle, another cell pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { backPressure } from '../../../js/models/backPressure.js';
import { figBackCell } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-BACKPRESSURE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Drained triaxial test with a back pressure: effective stress, friction angle, another cell pressure',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s3: { min: 300, max: 550, step: 10, unit: 'kPa' },
    u: { min: 100, max: 300, step: 10, unit: 'kPa' },
    q: { min: 150, max: 900, step: 10, unit: 'kPa' },
    t: { min: 350, max: 700, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'enough effective stress in both tests, and the tests differ', test: (v) => v.s3 - v.u >= 80 && v.t - v.u >= 80 && Math.abs(v.t - v.s3) >= 60 },
    { rule: 'the friction angle of a sand', test: (v) => { let r; try { r = backPressure(v); } catch { return false; } return r.f >= 28 && r.f <= 41; } },
  ],

  stem: 'A drained triaxial test is made on a saturated sand without cohesion. To keep all voids full of water, the pore water of the sample is held at a back pressure of {u} kPa during the whole test, with the drain open. The cell pressure is {s3} kPa. The sample fails when the piston adds an axial stress of {q} kPa to the cell pressure.',

  figure: figBackCell,
  model: backPressure,
  live: null,

  items: [
    {
      ask: 'Determine the effective axial stress at failure.',
      pick: 'e1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'total', value: (v, r) => v.s3 + v.q },
        { name: 'addedOnly', value: (v, r) => v.q },
        { name: 'backAdded', value: (v, r) => v.s3 + v.q + v.u },
        { name: 'pistonLessBack', value: (v, r) => Math.abs(v.q - v.u) },
        { name: 'backOnly', value: (v, r) => v.u + v.q },
        { name: 'cellTakenOff', value: (v, r) => Math.abs(v.q - r.e3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e1) >= 0.03 * r.e1,
    },
    {
      ask: 'Determine the effective friction angle of the sand.',
      pick: 'f', unit: '°', sig: 3,
      distractors: [
        { name: 'totalStresses', value: (v, r) => (Math.asin(v.q / (v.q + 2 * v.s3)) * 180) / Math.PI },
        { name: 'tangent', value: (v, r) => (Math.atan(v.q / (r.e1 + r.e3)) * 180) / Math.PI },
        { name: 'planeAngle', value: (v, r) => 45 + r.f / 2 },
        { name: 'halfRatio', value: (v, r) => (Math.atan(v.q / (2 * r.e1)) * 180) / Math.PI },
        { name: 'otherPlane', value: (v, r) => 45 - r.f / 2 },
        { name: 'halfStress', value: (v, r) => (Math.atan(v.q / (2 * r.e3)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.04 * r.f,
    },
    {
      ask: 'Another sample of the same sand has a cell pressure of {t} kPa and the same back pressure. Which added axial stress makes it fail?',
      pick: 'q2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'totalRatio', value: (v, r) => (v.q * v.t) / v.s3 },
        { name: 'sameStress', value: (v, r) => v.q },
        { name: 'axialStress', value: (v, r) => (r.e1 * (v.t - v.u)) / r.e3 },
        { name: 'noBack', value: (v, r) => (v.q * v.t) / r.e3 },
        { name: 'differenceAdded', value: (v, r) => v.q + v.t - v.s3 },
        { name: 'tangentOnly', value: (v, r) => 2 * (v.t - v.u) * Math.tan((r.f * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q2) >= 0.03 * r.q2,
    },
  ],

  solution: (v, r) => [
    `Effective stress is total stress less pore pressure. σ<sub>3</sub>′ = ${v.s3} − ${v.u} = ${r.e3} kPa. σ<sub>1</sub>′ = ${v.s3} + ${v.q} − ${v.u} = ${say(r.e1)} kPa.`,
    `sin φ′ = (σ<sub>1</sub>′ − σ<sub>3</sub>′)/(σ<sub>1</sub>′ + σ<sub>3</sub>′) = ${v.q}/${r.e1 + r.e3} = ${g(v.q / (r.e1 + r.e3))}, so φ′ = ${say(r.f)}°. With total stresses the angle would come out as ${g((Math.asin(v.q / (v.q + 2 * v.s3)) * 180) / Math.PI)}°, which describes the test and not the sand.`,
    `Without cohesion the ratio of the effective stresses at failure stays the same, so the added stress grows with σ<sub>3</sub>′ = ${v.t} − ${v.u} = ${v.t - v.u} kPa: ${v.q}(${v.t - v.u}/${r.e3}) = ${say(r.q2)} kPa.`,
  ],

  refs: ['Soil strength: drained triaxial test, effective stress'],

  // Hand-solved: 400, 200, 460, 500: 660; asin(460/860) = 32.337; 690.
  reference_instance: { vars: { s3: 400, u: 200, q: 460, t: 500 }, answers: ['660', '32.3', '690'] },

  status: 'verified',
  bank_version: null,
};
