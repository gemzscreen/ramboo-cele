// HGE-SOIL-SOFTFILL-001 — soft clay under a fill: effective stress, undrained strength from the plasticity index, highest fill.
// Situation. Original scenario and wording (ROADMAP §3).
import { softClayFill } from '../../../js/models/softClayFill.js';
import { figSoftClayFill } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SOFTFILL-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Soft clay under a fill: effective stress, undrained strength from the plasticity index, highest fill',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    G: { min: 15.5, max: 18, step: 0.1, unit: 'kN/m³' },
    z: { min: 3, max: 6, step: 0.5, unit: 'm' },
    PI: { min: 25, max: 65, step: 5, unit: '%' },
    gf: { min: 18, max: 20, step: 0.5, unit: 'kN/m³' },
    FS: { min: 1.3, max: 2, step: 0.1, unit: '' },
  },
  constraints: [
  ],

  stem: 'A deep layer of normally consolidated clay has its water table at the ground surface, a saturated unit weight of {G} kN/m³ and a plasticity index of {PI}%. A wide road fill of {gf} kN/m³ will be placed quickly on it. Use the strength at a depth of {z} m for the whole clay. Take c<sub>u</sub>/σ′ = 0.11 + 0.0037 PI, with PI in percent, and water at 9.81 kN/m³.',

  figure: figSoftClayFill,
  model: softClayFill,
  live: null,

  items: [
    {
      ask: 'Determine the effective vertical stress at this depth before the fill is placed.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotal', value: (v, r) => v.G * v.z },
        { name: 'gavePorePressure', value: (v, r) => 9.81 * v.z },
        { name: 'addedWater', value: (v, r) => (v.G + 9.81) * v.z },
        { name: 'halved', value: (v, r) => r.p / 2 },
        { name: 'usedFill', value: (v, r) => (v.gf - 9.81) * v.z },
        { name: 'addedMeterOfFill', value: (v, r) => r.p + v.gf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.05 * Math.abs(r.p),
    },
    {
      ask: 'Determine the undrained shear strength at this depth.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedTotalStress', value: (v, r) => r.ratio * v.G * v.z },
        { name: 'leftOutConstant', value: (v, r) => 0.0037 * v.PI * r.p },
        { name: 'gaveConstantPart', value: (v, r) => 0.11 * r.p },
        { name: 'halvedIt', value: (v, r) => r.c / 2 },
        { name: 'usedPorePressure', value: (v, r) => r.ratio * 9.81 * v.z },
        { name: 'doubledIt', value: (v, r) => 2 * r.c },
        { name: 'gaveThirdOfStress', value: (v, r) => r.p / 3 },
      ],
      valid: (x, v, r) => x >= 0.3 * r.c && Math.abs(x - r.c) >= 0.05 * r.c,
    },
    {
      ask: 'The bearing capacity of the clay is 5.14c<sub>u</sub>. How high may the fill be with a safety factor of {FS}?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutSafety', value: (v, r) => r.qu / v.gf },
        { name: 'usedStrengthOnly', value: (v, r) => r.c / v.gf },
        { name: 'multipliedSafety', value: (v, r) => (r.qu * v.FS) / v.gf },
        { name: 'usedBuoyantFill', value: (v, r) => r.qu / (v.FS * (v.gf - 9.81)) },
        { name: 'usedClayWeight', value: (v, r) => r.qu / (v.FS * (v.G - 9.81)) },
        { name: 'usedUnconfined', value: (v, r) => (2 * r.c) / v.gf },
        { name: 'usedPi', value: (v, r) => (Math.PI * r.c) / (v.FS * v.gf) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.05 * Math.abs(r.h),
    },
  ],

  solution: (v, r) => [
    `Effective stress: (${v.G} − 9.81)(${v.z}) = ${say(r.p)} kPa.`,
    `Ratio: 0.11 + 0.0037(${v.PI}) = ${g(r.ratio)}. Strength: c<sub>u</sub> = ${g(r.ratio)}(${g(r.p)}) = ${say(r.c)} kPa.`,
    `Bearing capacity: 5.14(${g(r.c)}) = ${g(r.qu)} kPa. The fill may press with ${g(r.qu)}/${v.FS} = ${g(r.qu / v.FS)} kPa, so its height is ${g(r.qu / v.FS)}/${v.gf} = ${say(r.h)} m. A higher fill is placed in stages, with time for the clay to gain strength.`,
  ],

  refs: ['Soil strength: Skempton\'s relation for normally consolidated clay', 'Bearing capacity of clay without drainage'],

  // Hand-solved: 27.96; 7.21; 1.30.
  reference_instance: { vars: { G: 16.8, z: 4, PI: 40, gf: 19, FS: 1.5 }, answers: ['28.0', '7.21', '1.30'] },

  status: 'verified',
  bank_version: null,
};
