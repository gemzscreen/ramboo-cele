// HGE-FP-SLURRY-001 — slurry for a bored pile: bentonite alone, barite to add, pressure over the groundwater.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileSlurry } from '../../../js/models/pileSlurry.js';
import { figPileSlurry } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-SLURRY-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.density-weight',
  archetype: 'Slurry for a bored pile: bentonite alone, barite to add, pressure over the groundwater',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    mb: { min: 40, max: 80, step: 5, unit: 'kg' },
    r2: { min: 1080, max: 1150, step: 10, unit: 'kg/m³' },
    z: { min: 12, max: 35, step: 1, unit: 'm' },
    zw: { min: 1, max: 5, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'some barite is needed', test: (v) => { let r; try { r = pileSlurry(v); } catch { return false; } return r.x >= 40; } },
  ],

  stem: 'A bored pile {z} m deep is dug under slurry to keep the hole open. The slurry is first made with {mb} kg of dry bentonite for each cubic meter of water. Ground barite is then added until the density of the slurry is {r2:comma} kg/m³. The specific gravity is 2.60 for bentonite and 4.20 for barite, and the density of water is 1000 kg/m³. The volumes of the water and the solids add up. The hole is kept full of slurry to the ground surface. The water table is {zw} m below the ground surface.',

  figure: figPileSlurry,
  model: pileSlurry,
  live: null,

  items: [
    {
      ask: 'How much bentonite for each cubic meter of water would give the wanted density with no barite at all?',
      pick: 'only', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutVolume', value: (v, r) => v.r2 - 1000 },
        { name: 'usedWaterDensityInVolume', value: (v, r) => (v.r2 - 1000) / (1 - 1 / 2.6) },
        { name: 'usedBariteGravity', value: (v, r) => (v.r2 - 1000) / (1 - v.r2 / 4200) },
        { name: 'subtractedFirstAmount', value: (v, r) => r.only - v.mb },
        { name: 'addedFirstAmount', value: (v, r) => r.only + v.mb },
        { name: 'multipliedByVolume', value: (v, r) => (v.r2 - 1000) * (1 - v.r2 / 2600) },
      ],
    },
    {
      ask: 'How much barite is added to 1 m³ of the first slurry (not to 1 m³ of water)?',
      pick: 'x', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutVolumeOfBarite', value: (v, r) => v.r2 - r.r1 },
        { name: 'usedBentoniteGravity', value: (v, r) => (v.r2 - r.r1) / (1 - v.r2 / 2600) },
        { name: 'startedFromWater', value: (v, r) => (v.r2 - 1000) / (1 - v.r2 / 4200) },
        { name: 'usedWaterInVolume', value: (v, r) => (v.r2 - r.r1) / (1 - 1 / 4.2) },
        { name: 'multipliedByVolume', value: (v, r) => (v.r2 - r.r1) * (1 - v.r2 / 4200) },
      ],
    },
    {
      ask: 'By how much is the pressure of the finished slurry at the bottom of the hole higher than the pressure of the groundwater there?',
      pick: 'dp', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveSlurryPressure', value: (v, r) => r.p },
        { name: 'tookWaterToSurface', value: (v, r) => r.p - 9.81 * v.z },
        { name: 'usedFirstDensity', value: (v, r) => (9.81 * r.r1 * v.z) / 1000 - r.u },
        { name: 'gaveWaterPressure', value: (v, r) => r.u },
        { name: 'addedWaterTable', value: (v, r) => r.p - 9.81 * (v.z + v.zw) },
        { name: 'usedWaterTableOnly', value: (v, r) => 9.81 * v.zw },
      ],
      valid: (x) => x > 2,
    },
  ],

  solution: (v, r) => [
    `Bentonite alone: 1000 + m = ${v.r2}(1 + m/2600), so m = ${v.r2 - 1000}/(1 − ${v.r2}/2600) = ${say(r.only)} kg. That much would make the slurry too thick to pump.`,
    `First slurry: its volume with 1 m³ of water is 1 + ${v.mb}/2600 = ${g(1 + v.mb / 2600)} m³. Density: ${1000 + v.mb}/${g(1 + v.mb / 2600)} = ${g(r.r1)} kg/m³.`,
    `Barite adds x kg and x/4200 m³ to each cubic meter: ${g(r.r1)} + x = ${v.r2}(1 + x/4200).`,
    `x = (${v.r2} − ${g(r.r1)})/(1 − ${v.r2}/4200) = ${say(r.x)} kg.`,
    `Slurry at the bottom: 9.81(${v.r2})(${v.z})/1000 = ${g(r.p)} kPa. Groundwater there: 9.81(${v.z} − ${v.zw}) = ${g(r.u)} kPa.`,
    `Difference: ${say(r.dp)} kPa. It pushes the slurry against the walls and keeps them from falling in.`,
  ],

  refs: ['Fluid mechanics: density of mixtures, hydrostatic pressure'],

  // Hand-solved: 150/(1 − 0.44231) = 269; 1060/1.02308 = 1036.1, 113.91/0.72619 = 157; 225.63 − 166.77 = 58.9.
  reference_instance: { vars: { mb: 60, r2: 1150, z: 20, zw: 3 }, answers: ['269', '157', '58.9'] },

  status: 'verified',
  bank_version: null,
};
