// HGE-SOIL-SHRINK-001 — pat of clay dried in a dish: shrinkage limit, shrinkage ratio, specific gravity of solids.
// Situation. Original scenario and wording (ROADMAP §3).
import { dryingPat } from '../../../js/models/dryingPat.js';
import { figDryingPat } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SHRINK-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.index-properties',
  archetype: 'Pat of clay dried in a dish: shrinkage limit, shrinkage ratio, specific gravity of solids',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M1: { min: 30, max: 46, step: 0.5, unit: 'g' },
    M2: { min: 20, max: 32, step: 0.5, unit: 'g' },
    V1: { min: 17, max: 26, step: 0.2, unit: 'cm³' },
    V2: { min: 10, max: 18, step: 0.2, unit: 'cm³' },
  },
  constraints: [
    { rule: 'the wet pat holds 40 to 70% of water', test: (v) => v.M1 >= 1.4 * v.M2 && v.M1 <= 1.7 * v.M2 },
    { rule: 'the limit is 10 to 25% and the solids weigh what clay solids do', test: (v) => { let r; try { r = dryingPat(v); } catch { return false; } return r.SL >= 10 && r.SL <= 25 && r.G >= 2.6 && r.G <= 2.8; } },
  ],

  stem: 'Soft saturated clay fills a small dish with a volume of {V1} cm³. The wet clay has a mass of {M1} g. It is dried slowly and then in an oven. The dry pat has a mass of {M2} g and a volume of {V2} cm³. Take the density of water as 1 g/cm³.',

  figure: figDryingPat,
  model: dryingPat,
  live: null,

  items: [
    {
      ask: 'Determine the shrinkage limit of the clay.',
      pick: 'SL', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveWaterContent', value: (v, r) => r.w1 },
        { name: 'gaveLossOfVolume', value: (v, r) => (100 * (v.V1 - v.V2)) / v.M2 },
        { name: 'dividedByWetMass', value: (v, r) => (r.SL * v.M2) / v.M1 },
        { name: 'dividedByDryVolume', value: (v, r) => (r.SL * v.M2) / v.V2 },
        { name: 'mixedMasses', value: (v, r) => r.w1 - (100 * (v.V1 - v.V2)) / v.M1 },
        { name: 'dividedVolumeByWetVolume', value: (v, r) => (100 * (v.V1 - v.V2)) / v.V1 },
        { name: 'dividedLossByWetVolume', value: (v, r) => r.w1 - (100 * (v.V1 - v.V2)) / v.V1 },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'Determine the shrinkage ratio of the clay.',
      pick: 'SR', unit: '', sig: 3,
      distractors: [
        { name: 'usedWetVolume', value: (v, r) => v.M2 / v.V1 },
        { name: 'usedWetPat', value: (v, r) => v.M1 / v.V1 },
        { name: 'usedWetMass', value: (v, r) => v.M1 / v.V2 },
        { name: 'gaveRatioOfVolumes', value: (v, r) => v.V1 / v.V2 },
        { name: 'gaveRatioOfMasses', value: (v, r) => v.M1 / v.M2 },
        { name: 'gaveSpecificGravity', value: (v, r) => r.G },
      ],
    },
    {
      ask: 'Determine the specific gravity of the solids.',
      pick: 'G', unit: '', sig: 3,
      distractors: [
        { name: 'gaveShrinkageRatio', value: (v, r) => r.SR },
        { name: 'addedLimit', value: (v, r) => 1 / (1 / r.SR + r.SL / 100) },
        { name: 'leftOutWaterOfWetPat', value: (v, r) => v.M2 / v.V1 },
        { name: 'tookWetMass', value: (v, r) => v.M1 / v.V2 },
        { name: 'usedWetVolumeWithLimit', value: (v, r) => 1 / (v.V1 / v.M2 - r.SL / 100) },
        { name: 'multipliedByLimit', value: (v, r) => r.SR * (1 + r.SL / 100) },
        { name: 'subtractedLimitTwice', value: (v, r) => 1 / (1 / r.SR - (2 * r.SL) / 100) },
      ],
      valid: (x) => x > 1 && x < 5,
    },
  ],

  solution: (v, r) => [
    `Water content of the wet pat: (${v.M1} − ${v.M2})/${v.M2} = ${g(r.w1)}%.`,
    `Until the shrinkage limit the clay loses as much volume as water: ${v.V1} − ${v.V2} = ${g(v.V1 - v.V2)} cm³, which is ${g((100 * (v.V1 - v.V2)) / v.M2)}% of the dry mass. Shrinkage limit: ${g(r.w1)} − ${g((100 * (v.V1 - v.V2)) / v.M2)} = ${say(r.SL)}%.`,
    `Shrinkage ratio: dry mass over dry volume = ${v.M2}/${v.V2} = ${say(r.SR)}.`,
    `The wet clay is saturated, so its solids fill ${v.V1} − (${v.M1} − ${v.M2}) = ${g(r.Vs)} cm³. G<sub>s</sub> = ${v.M2}/${g(r.Vs)} = ${say(r.G)}.`,
  ],

  refs: ['Soil mechanics: shrinkage limit test'],

  // Hand-solved: 50 − 8.2/0.24 = 15.8; 24/12.6 = 1.90; 24/(20.8 − 12) = 2.73.
  reference_instance: { vars: { M1: 36, M2: 24, V1: 20.8, V2: 12.6 }, answers: ['15.8', '1.90', '2.73'] },

  status: 'verified',
  bank_version: null,
};
