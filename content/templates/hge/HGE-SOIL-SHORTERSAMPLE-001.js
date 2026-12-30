// HGE-SOIL-SHORTERSAMPLE-001 — drained triaxial sample that shortens and loses water: area at failure, added stress, friction angle.
// Situation. Original scenario and wording (ROADMAP §3).
import { shorterSample } from '../../../js/models/shorterSample.js';
import { figShorterSample } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SHORTERSAMPLE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Drained triaxial sample that shortens and loses water: area at failure, added stress, friction angle',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 50, max: 100, step: 10, unit: 'mm' },
    H: { min: 110, max: 200, step: 10, unit: 'mm' },
    e: { min: 6, max: 24, step: 1, unit: 'mm' },
    V: { min: 2, max: 30, step: 1, unit: 'cm³' },
    W: { min: 500, max: 5000, step: 50, unit: 'N' },
    s3: { min: 80, max: 250, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a sample twice as high as wide', test: (v) => v.H === 2 * v.D },
    { rule: 'strains of a real test', test: (v) => v.e >= 0.05 * v.H && v.e <= 0.13 * v.H },
    { rule: 'the volume falls by one to three percent', test: (v) => { let r; try { r = shorterSample(v); } catch { return false; } return v.V >= 0.01 * r.V0 && v.V <= 0.03 * r.V0; } },
    { rule: 'a sand', test: (v) => { let r; try { r = shorterSample(v); } catch { return false; } return r.f >= 27 && r.f <= 39; } },
  ],

  stem: 'A saturated sand sample in a drained triaxial test is a cylinder {D} mm in diameter and {H} mm high. The cell pressure is {s3} kPa, and the pore pressure is zero. At failure the piston adds a load of {W} N. By then the sample is {e} mm shorter, and {V} cm³ of water have come out of it through the drain. The sand has no cohesion. Take the sample as a cylinder at all times.',

  figure: figShorterSample,
  model: shorterSample,
  live: null,

  items: [
    {
      ask: 'Determine the cross-sectional area of the sample at failure.',
      pick: 'A', unit: 'cm²', sig: 3,
      distractors: [
        { name: 'firstArea', value: (v, r) => r.A0 },
        { name: 'noWater', value: (v, r) => r.V0 / ((v.H - v.e) / 10) },
        { name: 'oldHeight', value: (v, r) => (r.V0 - v.V) / (v.H / 10) },
        { name: 'strainMultiplied', value: (v, r) => r.A0 * (1 - v.e / v.H) },
        { name: 'waterAdded', value: (v, r) => (r.V0 + v.V) / ((v.H - v.e) / 10) },
        { name: 'longer', value: (v, r) => (r.V0 - v.V) / ((v.H + v.e) / 10) },
        { name: 'strainTwice', value: (v, r) => r.V0 / ((v.H - 2 * v.e) / 10) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.012 * r.A,
    },
    {
      ask: 'Determine the axial stress that the piston adds at failure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'firstArea', value: (v, r) => (10 * v.W) / r.A0 },
        { name: 'cellAdded', value: (v, r) => r.q + v.s3 },
        { name: 'cellTakenOff', value: (v, r) => Math.abs(r.q - v.s3) },
        { name: 'oldHeight', value: (v, r) => (v.W * v.H) / (r.V0 - v.V) },
        { name: 'half', value: (v, r) => r.q / 2 },
        { name: 'areaMultiplied', value: (v, r) => (10 * v.W * (v.H + v.e)) / (r.A0 * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.02 * r.q,
    },
    {
      ask: 'Determine the friction angle of the sand.',
      pick: 'f', unit: '°', sig: 3,
      distractors: [
        { name: 'firstArea', value: (v, r) => (Math.asin((10 * v.W) / r.A0 / ((10 * v.W) / r.A0 + 2 * v.s3)) * 180) / Math.PI },
        { name: 'tangent', value: (v, r) => (Math.atan(r.q / (r.q + 2 * v.s3)) * 180) / Math.PI },
        { name: 'pistonAsWhole', value: (v, r) => (Math.asin(Math.abs(r.q - v.s3) / (r.q + v.s3)) * 180) / Math.PI },
        { name: 'planeAngle', value: (v, r) => 45 + r.f / 2 },
        { name: 'otherPlane', value: (v, r) => 45 - r.f / 2 },
        { name: 'radiusByCell', value: (v, r) => (Math.atan(r.q / (2 * v.s3)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `First area: (π/4)(${v.D / 10})² = ${g(r.A0)} cm². First volume: ${g(r.A0)}(${v.H / 10}) = ${g(r.V0)} cm³. The voids stay full, so the volume falls by the water pressed out, to ${g(r.V0 - v.V)} cm³. The height is ${(v.H - v.e) / 10} cm. A = ${g(r.V0 - v.V)}/${(v.H - v.e) / 10} = ${say(r.A)} cm².`,
    `The added stress is ${v.W} N/${g(r.A)} cm² = ${say(r.q)} kPa (1 N/cm² = 10 kPa). With the first area it would seem ${g((10 * v.W) / r.A0)} kPa.`,
    `σ<sub>3</sub>′ = ${v.s3} kPa and σ<sub>1</sub>′ = ${v.s3} + ${g(r.q)} = ${g(v.s3 + r.q)} kPa. sin φ′ = ${g(r.q)}/${g(r.q + 2 * v.s3)}, so φ′ = ${say(r.f)}°.`,
  ],

  refs: ['Soil strength: triaxial test, corrected area'],

  // Hand-solved: 70 mm, 140 mm, 10 mm, 8 cm3, 1300 N, 150 kPa: 40.8295; 318.398; 30.987.
  reference_instance: { vars: { D: 70, H: 140, e: 10, V: 8, W: 1300, s3: 150 }, answers: ['40.8', '318', '31.0'] },

  status: 'verified',
  bank_version: null,
};
