// PSAD-CMT-GRAVEL-001 — bucket of rodded gravel: density, voids, sand to fill them.
// Situation. Original scenario and wording (ROADMAP §3).
import { rodDensity } from '../../../js/models/rodDensity.js';
import { figGravelBucket } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-GRAVEL-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.aggregate-cement-testing',
  archetype: 'Bucket of rodded gravel: density, voids, sand to fill them',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 10, max: 15, step: 5, unit: 'L' },
    M0: { min: 2.5, max: 4.5, step: 0.1, unit: 'kg' },
    M1: { min: 17, max: 30, step: 0.1, unit: 'kg' },
    G: { min: 2.55, max: 2.75, step: 0.01, unit: '' },
    s: { min: 1420, max: 1620, step: 20, unit: 'kg/m³' },
    x: { min: 5, max: 20, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the density is 1500 to 1750 kg/m³', test: (v) => { let r; try { r = rodDensity(v); } catch { return false; } return r.d >= 1500 && r.d <= 1750; } },
  ],

  stem: 'A steel bucket with a volume of {V} L has a mass of {M0} kg when empty. Filled with dry gravel in three rodded layers and struck level, it has a mass of {M1} kg. The bulk specific gravity of the dry gravel is {G}. A mason wants to fill the voids of this gravel with dry sand that weighs {s:comma} kg/m³ when loose, and to add {x}% more sand so that the stones do not touch. Water has a density of 1000 kg/m³.',

  figure: figGravelBucket,
  model: rodDensity,
  live: null,

  items: [
    {
      ask: 'Determine the rodded density of the gravel.',
      pick: 'd', unit: 'kg/m³', sig: 3,
      distractors: [
        { name: 'leftOutBucket', value: (v, r) => (1000 * v.M1) / v.V },
        { name: 'addedBucket', value: (v, r) => (1000 * (v.M1 + v.M0)) / v.V },
        { name: 'usedSolidVolume', value: (v, r) => 1000 * v.G },
        { name: 'dividedByGravity', value: (v, r) => r.d / v.G },
        { name: 'subtractedBucketTwice', value: (v, r) => (1000 * (v.M1 - 2 * v.M0)) / v.V },
      ],
    },
    {
      ask: 'What percent of the volume of the rodded gravel is voids?',
      pick: 'e', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveSolids', value: (v, r) => 100 - r.e },
        { name: 'gaveVoidRatio', value: (v, r) => (100 * r.e) / (100 - r.e) },
        { name: 'leftOutBucket', value: (v, r) => 100 * (1 - v.M1 / (v.V * v.G)) },
        { name: 'usedSandDensity', value: (v, r) => 100 * (1 - v.s / (1000 * v.G)) },
        { name: 'usedRatioOfDensities', value: (v, r) => 100 * (1 - v.s / r.d) },
        { name: 'tookHalf', value: (v, r) => r.e / 2 },
      ],
      valid: (x) => x > 3,
    },
    {
      ask: 'How much sand is needed for each cubic meter of rodded gravel?',
      pick: 'S', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutExtra', value: (v, r) => (r.e * v.s) / 100 },
        { name: 'usedGravelDensity', value: (v, r) => (r.e / 100) * r.d * (1 + v.x / 100) },
        { name: 'usedSolids', value: (v, r) => (1 - r.e / 100) * v.s * (1 + v.x / 100) },
        { name: 'usedSolidSand', value: (v, r) => (r.e / 100) * 1000 * v.G * (1 + v.x / 100) },
        { name: 'subtractedExtra', value: (v, r) => (r.e / 100) * v.s * (1 - v.x / 100) },
        { name: 'usedVoidRatio', value: (v, r) => (r.e / (100 - r.e)) * v.s * (1 + v.x / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Gravel in the bucket: ${v.M1} − ${v.M0} = ${g(v.M1 - v.M0)} kg in ${v.V / 1000} m³. Density: ${say(r.d)} kg/m³.`,
    `One cubic meter of stone without voids has a mass of ${g(1000 * v.G)} kg, so the stones fill ${g(r.d)}/${g(1000 * v.G)} = ${g(100 - r.e)}% of the space.`,
    `Voids: 100 − ${g(100 - r.e)} = ${say(r.e)}%.`,
    `Sand: ${g(r.e / 100)}(${v.s})(${g(1 + v.x / 100)}) = ${say(r.S)} kg.`,
  ],

  refs: ['Materials testing: density and voids of aggregate (method of ASTM C29)'],

  // Hand-solved: 16.3/0.01 = 1630; 1 − 1630/2600 = 37.3%; 0.37308(1500)(1.1) = 616.
  reference_instance: { vars: { V: 10, M0: 3, M1: 19.3, G: 2.6, s: 1500, x: 10 }, answers: ['1630', '37.3', '616'] },

  status: 'verified',
  bank_version: null,
};
