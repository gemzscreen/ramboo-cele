// HGE-FP-BULK-001 — seawater under pressure: loss of volume, density, speed of sound.
// Situation. Original scenario and wording (ROADMAP §3).
import { bulkWater } from '../../../js/models/bulkWater.js';
import { figBulkWater } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-BULK-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.compressibility',
  archetype: 'Seawater under pressure: loss of volume, density, speed of sound',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    rho: { min: 1010, max: 1030, step: 5, unit: 'kg/m³' },
    E: { min: 2.1, max: 2.4, step: 0.05, unit: 'GPa' },
    p: { min: 40, max: 100, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the loss is at least 1.65%', test: (v) => v.p / (1000 * v.E) >= 0.0165 },
  ],

  stem: 'Seawater has a density of {rho} kg/m³ at the surface and a bulk modulus of {E} GPa, taken as constant. At the bottom of an ocean trench the pressure is {p} MPa higher than at the surface. Neglect changes of temperature.',

  figure: figBulkWater,
  model: bulkWater,
  live: null,

  items: [
    {
      ask: 'One cubic meter of this water is taken from the surface to the bottom. Determine its loss of volume.',
      pick: 'lost', unit: 'liters', sig: 3,
      distractors: [
        { name: 'slippedOneDecimal', value: (v, r) => r.lost / 10 },
        { name: 'usedLinearStrain', value: (v, r) => r.lost / 3 },
        { name: 'usedThreeSides', value: (v, r) => 3 * r.lost },
        { name: 'usedHalfPressure', value: (v, r) => r.lost / 2 },
        { name: 'usedWeightDensity', value: (v, r) => r.lost / 9.81 },
      ],
    },
    {
      ask: 'Determine the density of the water at the bottom.',
      pick: 'dense', unit: 'kg/m³', sig: 4,
      distractors: [
        { name: 'loweredDensity', value: (v, r) => v.rho * (1 - r.strain) },
        { name: 'leftOutCompression', value: (v, r) => v.rho },
        { name: 'usedTwiceTheStrain', value: (v, r) => v.rho / (1 - 2 * r.strain) },
        { name: 'usedThreeTimesTheStrain', value: (v, r) => v.rho / (1 - 3 * r.strain) },
        { name: 'loweredTwice', value: (v, r) => v.rho * (1 - 2 * r.strain) },
      ],
    },
    {
      ask: 'Determine the speed of sound in the water at the surface.',
      pick: 'speed', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedUnitWeight', value: (v, r) => r.speed / Math.sqrt(9.81) },
        { name: 'usedSpeedInAir', value: (v, r) => 343 },
        { name: 'usedTwiceTheModulus', value: (v, r) => r.speed * Math.SQRT2 },
        { name: 'usedHalfTheModulus', value: (v, r) => r.speed / Math.SQRT2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Loss of volume: ΔV/V = Δp/E = ${v.p}/${g(1000 * v.E)} = ${g(r.strain)}, so 1000 L loses ${say(r.lost)} liters.`,
    `The mass stays the same: density = ${v.rho}/(1 − ${g(r.strain)}) = ${say(r.dense, 4)} kg/m³.`,
    `Speed of sound: √(E/ρ) = √(${g(v.E)} × 10⁹/${v.rho}) = ${say(r.speed)} m/s.`,
  ],

  refs: ['Bulk modulus: E = −Δp/(ΔV/V)', 'Speed of a pressure wave: c = √(E/ρ)'],

  // Hand-solved: 55/2250 = 0.024444, 24.4 L; 1025/0.975556 = 1050.7; √(2.25e9/1025) = 1481.6.
  reference_instance: { vars: { rho: 1025, E: 2.25, p: 55 }, answers: ['24.4', '1051', '1480'] },

  status: 'verified',
  bank_version: null,
};
