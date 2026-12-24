// HGE-STRESS-LAKE-001 — clay below a lake: total stress, effective stress, effective stress after the lake is drained.
// Situation. Original scenario and wording (ROADMAP §3).
import { lakeClay } from '../../../js/models/lakeClay.js';
import { figLakeClay } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-LAKE-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Clay below a lake: total stress, effective stress, effective stress after the lake is drained',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 2, max: 8, step: 0.5, unit: 'm' },
    G: { min: 16, max: 19.5, step: 0.1, unit: 'kN/m³' },
    z: { min: 4, max: 10, step: 0.5, unit: 'm' },
    a: { min: 1, max: 3, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the water table stays well above the point', test: (v) => v.z - v.a >= 2 },
  ],

  stem: 'The bed of a lake is a deep layer of clay with a saturated unit weight of {G} kN/m³. The lake is {d} m deep. Consider a point {z} m below the bed. Take water at 9.81 kN/m³.',

  figure: figLakeClay,
  model: lakeClay,
  live: null,

  items: [
    {
      ask: 'Determine the total vertical stress at the point.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutLake', value: (v, r) => v.G * v.z },
        { name: 'gavePorePressure', value: (v, r) => r.u },
        { name: 'usedBuoyantSoil', value: (v, r) => r.e },
        { name: 'usedClayForLake', value: (v, r) => v.G * (v.z + v.d) },
        { name: 'usedBuoyantAndLake', value: (v, r) => r.e + 9.81 * v.d },
        { name: 'addedPorePressure', value: (v, r) => r.s + 9.81 * v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'Determine the effective vertical stress at the point.',
      pick: 'e', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutLakeInPore', value: (v, r) => r.s - 9.81 * v.z },
        { name: 'leftOutLakeInTotal', value: (v, r) => Math.abs(v.G * v.z - r.u) },
        { name: 'gaveTotal', value: (v, r) => r.s },
        { name: 'gaveLake', value: (v, r) => 9.81 * v.d },
        { name: 'usedTotalWeight', value: (v, r) => v.G * v.z },
        { name: 'addedLake', value: (v, r) => r.e + 9.81 * v.d },
        { name: 'halved', value: (v, r) => r.e / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.05 * Math.abs(r.e),
    },
    {
      ask: 'The lake is drained for good and the water table settles {a} m below the bed. The clay stays saturated up to its surface. Determine the effective vertical stress at the point after a long time.',
      pick: 'e2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftItUnchanged', value: (v, r) => r.e },
        { name: 'gaveTotal', value: (v, r) => r.s2 },
        { name: 'usedWaterTableDepth', value: (v, r) => r.s2 - 9.81 * v.a },
        { name: 'subtractedLowering', value: (v, r) => r.e - 9.81 * v.a },
        { name: 'addedLakeToo', value: (v, r) => r.e2 + 9.81 * v.d },
        { name: 'gavePorePressure', value: (v, r) => r.u2 },
        { name: 'addedHalf', value: (v, r) => r.e + (9.81 * v.a) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e2) >= 0.05 * Math.abs(r.e2),
    },
  ],

  solution: (v, r) => [
    `Total stress: 9.81(${v.d}) + ${v.G}(${v.z}) = ${say(r.s)} kPa.`,
    `Pore water pressure: 9.81(${v.d} + ${v.z}) = ${g(r.u)} kPa. Effective stress: ${g(r.s)} − ${g(r.u)} = ${say(r.e)} kPa. This equals (${v.G} − 9.81)(${v.z}): the depth of the lake does not change it.`,
    `Without the lake the total stress is ${v.G}(${v.z}) = ${g(r.s2)} kPa and the pore water pressure is 9.81(${v.z} − ${v.a}) = ${g(r.u2)} kPa. The effective stress is ${g(r.s2)} − ${g(r.u2)} = ${say(r.e2)} kPa. It rises by 9.81(${v.a}) kPa, so the clay settles.`,
  ],

  refs: ['Soil mechanics: total stress, pore water pressure and effective stress'],

  // Hand-solved: 29.43 + 106.8 = 136.23; 7.99(6) = 47.94; 106.8 - 39.24 = 67.56.
  reference_instance: { vars: { d: 3, G: 17.8, z: 6, a: 2 }, answers: ['136', '47.9', '67.6'] },

  status: 'verified',
  bank_version: null,
};
