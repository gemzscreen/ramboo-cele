// HGE-SOIL-UNLOAD-001 — triaxial test in which the side pressure is lowered: side pressure at failure, deviator stress, shear stress on the failure plane.
// Situation. Original scenario and wording (ROADMAP §3).
import { sideUnload } from '../../../js/models/sideUnload.js';
import { figSideUnload } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-UNLOAD-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Triaxial test in which the side pressure is lowered: side pressure at failure, deviator stress, shear stress on the failure plane',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    p: { min: 120, max: 400, step: 10, unit: 'kPa' },
    phi: { min: 28, max: 40, step: 1, unit: '°' },
  },
  constraints: [
  ],

  stem: 'A specimen of dry sand stands in a triaxial cell under an equal pressure of {p} kPa from all sides. The vertical stress is then kept at {p} kPa while the side pressure is lowered slowly until the sand fails. The sand has no cohesion and a friction angle of {phi}°. This is what happens to the soil behind a wall that moves away.',

  figure: figSideUnload,
  model: sideUnload,
  live: null,

  items: [
    {
      ask: 'Determine the side pressure at failure.',
      pick: 's3', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedPassive', value: (v, r) => v.p / r.K },
        { name: 'usedAtRest', value: (v, r) => v.p * (1 - Math.sin((v.phi * Math.PI) / 180)) },
        { name: 'usedRootOfK', value: (v, r) => v.p * Math.sqrt(r.K) },
        { name: 'squaredK', value: (v, r) => v.p * r.K * r.K },
        { name: 'usedTangent', value: (v, r) => v.p * Math.tan((v.phi * Math.PI) / 180) },
        { name: 'gaveDrop', value: (v, r) => r.dev },
        { name: 'usedOneMinusTangent', value: (v, r) => v.p * (1 - Math.tan((v.phi * Math.PI) / 180)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s3) >= 0.05 * Math.abs(r.s3),
    },
    {
      ask: 'Determine the deviator stress at failure.',
      pick: 'dev', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveSidePressure', value: (v, r) => r.s3 },
        { name: 'tookRootOfK', value: (v, r) => v.p * (1 - Math.sqrt(r.K)) },
        { name: 'squaredK', value: (v, r) => v.p * (1 - r.K * r.K) },
        { name: 'gaveRadius', value: (v, r) => r.dev / 2 },
        { name: 'usedSine', value: (v, r) => v.p * Math.sin((v.phi * Math.PI) / 180) },
        { name: 'gaveMean', value: (v, r) => (v.p + r.s3) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dev) >= 0.05 * Math.abs(r.dev),
    },
    {
      ask: 'Determine the shear stress on the failure plane at failure.',
      pick: 'tf', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveLargestShear', value: (v, r) => r.dev / 2 },
        { name: 'usedVerticalStress', value: (v, r) => v.p * Math.tan((v.phi * Math.PI) / 180) },
        { name: 'usedWholeDeviator', value: (v, r) => r.dev * Math.cos((v.phi * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => (r.dev / 2) * Math.sin((v.phi * Math.PI) / 180) },
        { name: 'gaveNormalStress', value: (v, r) => r.sf },
        { name: 'usedSideStress', value: (v, r) => r.s3 * Math.tan((v.phi * Math.PI) / 180) },
        { name: 'usedMeanStress', value: (v, r) => ((v.p + r.s3) / 2) * Math.tan((v.phi * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tf) >= 0.05 * Math.abs(r.tf),
    },
  ],

  solution: (v, r) => [
    `The vertical stress is now the larger principal stress: σ<sub>1</sub> = ${v.p} kPa. At failure σ<sub>3</sub> = σ<sub>1</sub>(1 − sin φ)/(1 + sin φ) = ${v.p}(${g(r.K)}) = ${say(r.s3)} kPa.`,
    `Deviator stress: ${v.p} − ${g(r.s3)} = ${say(r.dev)} kPa.`,
    `The failure plane is tangent to the circle, so τ = ½(σ<sub>1</sub> − σ<sub>3</sub>)cos φ = ½(${g(r.dev)})cos ${v.phi}° = ${say(r.tf)} kPa. The normal stress there is ½(σ<sub>1</sub> + σ<sub>3</sub>) − ½(σ<sub>1</sub> − σ<sub>3</sub>)sin φ = ${g(r.sf)} kPa, and ${g(r.sf)} tan ${v.phi}° gives the same.`,
  ],

  refs: ['Soil strength: Mohr-Coulomb criterion, active state'],

  // Hand-solved: 210(0.30726) = 64.5; 145.5; 61.7.
  reference_instance: { vars: { p: 210, phi: 32 }, answers: ['64.5', '145', '61.7'] },

  status: 'verified',
  bank_version: null,
};
