// HGE-SOIL-TUBE-001 — tube sample weighed moist and dry: water content, void ratio, degree of saturation.
// Situation. Original scenario and wording (ROADMAP §3).
import { tubeSample } from '../../../js/models/tubeSample.js';
import { figTube } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TUBE-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Tube sample weighed moist and dry: water content, void ratio, degree of saturation',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 900, max: 1000, step: 10, unit: 'cm³' },
    M: { min: 1650, max: 1950, step: 10, unit: 'g' },
    Md: { min: 1350, max: 1650, step: 10, unit: 'g' },
    Gs: { min: 2.62, max: 2.76, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'degree of saturation from 45 to 95%', test: (v) => { let r; try { r = tubeSample(v); } catch { return false; } return r.S >= 45 && r.S <= 95; } },
    { rule: 'water content from 8 to 32%', test: (v) => { let r; try { r = tubeSample(v); } catch { return false; } return r.w >= 8 && r.w <= 32; } },
  ],

  stem: 'Soil fills a sampling tube with an inside volume of {V} cm³. Pushed out of the tube, the soil has a mass of {M:comma} g. After a day in the oven its mass is {Md:comma} g. The specific gravity of the solids is {Gs}. Take the density of water as 1 g/cm³.',

  figure: figTube,
  model: tubeSample,
  live: null,

  items: [
    {
      ask: 'Determine the water content of the soil.',
      pick: 'w', unit: '%', sig: 3,
      distractors: [
        { name: 'usedMoistMass', value: (v, r) => (100 * (v.M - v.Md)) / v.M },
        { name: 'usedVolume', value: (v, r) => (100 * (v.M - v.Md)) / v.V },
        { name: 'gaveRatioOfMasses', value: (v, r) => (100 * v.Md) / v.M },
        { name: 'usedVolumeOfSolids', value: (v, r) => (100 * (v.M - v.Md)) / r.Vs },
      ],
    },
    {
      ask: 'Determine the void ratio of the soil in the tube.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'gavePorosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'usedMoistMass', value: (v, r) => (v.V * v.Gs) / v.M - 1 },
        { name: 'usedVolumeOfWater', value: (v, r) => (v.M - v.Md) / r.Vs },
        { name: 'leftOutOne', value: (v, r) => r.e + 1 },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.e },
      ],
    },
    {
      ask: 'Determine the degree of saturation of the soil in the tube.',
      pick: 'S', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveVolumeOfAir', value: (v, r) => 100 - r.S },
        { name: 'usedPorosity', value: (v, r) => (r.w * v.Gs * (1 + r.e)) / r.e },
        { name: 'leftOutSpecificGravity', value: (v, r) => r.w / r.e },
        { name: 'usedWholeVolume', value: (v, r) => (100 * (v.M - v.Md)) / v.V },
        { name: 'usedWaterOnMoistMass', value: (v, r) => (r.S * v.Md) / v.M },
      ],
      valid: (x) => x <= 100,
    },
  ],

  solution: (v, r) => [
    `Water: ${v.M.toLocaleString('en-US')} − ${v.Md.toLocaleString('en-US')} = ${v.M - v.Md} g. w = ${v.M - v.Md}/${v.Md.toLocaleString('en-US')} = ${say(r.w)}%.`,
    `Volume of the solids: ${v.Md.toLocaleString('en-US')}/${v.Gs} = ${g(r.Vs)} cm³. Voids: ${v.V} − ${g(r.Vs)} = ${g(v.V - r.Vs)} cm³.`,
    `Void ratio: ${g(v.V - r.Vs)}/${g(r.Vs)} = ${say(r.e)}.`,
    `The water fills ${v.M - v.Md} cm³ of the voids: S = ${v.M - v.Md}/${g(v.V - r.Vs)} = ${say(r.S)}%.`,
  ],

  refs: ['Phase relations of soil: w = M<sub>w</sub>/M<sub>s</sub>, e = V<sub>v</sub>/V<sub>s</sub>, S = V<sub>w</sub>/V<sub>v</sub>'],

  // Hand-solved: 290/1500 = 19.33%; 950/559.70 − 1 = 0.6973; 290/390.30 = 74.30%.
  reference_instance: { vars: { V: 950, M: 1790, Md: 1500, Gs: 2.68 }, answers: ['19.3', '0.697', '74.3'] },

  status: 'verified',
  bank_version: null,
};
