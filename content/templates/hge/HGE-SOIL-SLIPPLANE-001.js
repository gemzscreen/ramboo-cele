// HGE-SOIL-SLIPPLANE-001 — triaxial sample with a measured slip plane: friction angle, cohesion, shear stress on the plane.
// Situation. Original scenario and wording (ROADMAP §3).
import { slipPlane } from '../../../js/models/slipPlane.js';
import { figSlipPlane } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SLIPPLANE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Triaxial sample with a measured slip plane: friction angle, cohesion, shear stress on the plane',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 50, max: 200, step: 10, unit: 'kPa' },
    q: { min: 150, max: 700, step: 10, unit: 'kPa' },
    o: { min: 52, max: 63, step: 0.5, unit: '°' },
  },
  constraints: [
    { rule: 'a cohesion of a usual size', test: (v) => { let r; try { r = slipPlane(v); } catch { return false; } return r.c >= 6 && r.c <= 35; } },
  ],

  stem: 'A stiff clay sample is sheared slowly in a triaxial cell with open drains. The cell pressure is {s} kPa. The sample fails when an axial stress of {q} kPa has been added, along a clear slip plane at {o}° to the horizontal. The strength follows Mohr and Coulomb, and the drained values are asked for.',

  figure: figSlipPlane,
  model: slipPlane,
  live: null,

  items: [
    {
      ask: 'Determine the friction angle of the clay.',
      pick: 'f', unit: '°', sig: 3,
      distractors: [
        { name: 'toVertical', value: (v, r) => 90 - v.o },
        { name: 'fromFortyFive', value: (v, r) => v.o - 45 },
        { name: 'noCohesion', value: (v, r) => (Math.asin(v.q / (2 * v.s + v.q)) * 180) / Math.PI },
        { name: 'plane', value: (v, r) => v.o },
        { name: 'half', value: (v, r) => v.o / 2 },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * r.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the cohesion of the clay.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noTwo', value: (v, r) => 2 * r.c },
        { name: 'notDivided', value: (v, r) => (v.s + v.q - v.s * Math.tan((v.o * Math.PI) / 180) ** 2) / 2 },
        { name: 'addedOnly', value: (v, r) => Math.abs(v.q - v.s * Math.tan((v.o * Math.PI) / 180) ** 2) / (2 * Math.tan((v.o * Math.PI) / 180)) },
        { name: 'radius', value: (v, r) => v.q / 2 },
        { name: 'half', value: (v, r) => r.c / 2 },
        { name: 'noFriction', value: (v, r) => r.T - v.s * Math.tan((r.f * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'Determine the shear stress on the slip plane at failure.',
      pick: 'T', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => v.q / 2 },
        { name: 'noTwo', value: (v, r) => v.q * Math.sin((2 * v.o * Math.PI) / 180) },
        { name: 'totalAxial', value: (v, r) => ((v.s + v.q) / 2) * Math.sin((2 * v.o * Math.PI) / 180) },
        { name: 'singleAngle', value: (v, r) => (v.q / 2) * Math.sin((v.o * Math.PI) / 180) },
        { name: 'cosine', value: (v, r) => (v.q / 2) * Math.abs(Math.cos((2 * v.o * Math.PI) / 180)) },
        { name: 'normal', value: (v, r) => r.N },
        { name: 'noCohesion', value: (v, r) => r.T - r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.025 * r.T,
    },
  ],

  solution: (v, r) => [
    `The slip plane makes 45° + φ/2 with the plane of the largest principal stress, here the horizontal plane. φ = 2(${v.o}°) − 90° = ${say(r.f)}°.`,
    `σ<sub>1</sub> = σ<sub>3</sub> tan²${v.o}° + 2c tan ${v.o}°. So c = [${v.s + v.q} − ${v.s}(${g(Math.tan((v.o * Math.PI) / 180) ** 2)})]/[2(${g(Math.tan((v.o * Math.PI) / 180))})] = ${say(r.c)} kPa.`,
    `τ = (${v.q}/2) sin(2 × ${v.o}°) = ${say(r.T)} kPa. Check: the normal stress there is ${g(r.N)} kPa, and ${g(r.c)} + ${g(r.N)} tan ${g(r.f)}° gives the same. One test with a measured plane is enough in theory, but the angle is hard to measure, so two or more tests are made.`,
  ],

  refs: ['Soil strength: Mohr-Coulomb, angle of the slip plane'],

  // Hand-solved: 100 kPa, 300 kPa, 60 degrees: 30; 28.87; 129.9.
  reference_instance: { vars: { s: 100, q: 300, o: 60 }, answers: ['30.0', '28.9', '130'] },

  status: 'verified',
  bank_version: null,
};
