// HGE-SOIL-FLASK-001 — soil in a flask filled with water: specific gravity, dry mass and water content of a wet sample.
// Situation. Original scenario and wording (ROADMAP §3).
import { soilInFlask } from '../../../js/models/soilInFlask.js';
import { figSoilInFlask } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-FLASK-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Soil in a flask filled with water: specific gravity, dry mass and water content of a wet sample',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ms: { min: 90, max: 110, step: 2, unit: 'g' },
    V1: { min: 458, max: 467, step: 0.5, unit: 'mL' },
    W: { min: 130, max: 160, step: 2, unit: 'g' },
    V2: { min: 412, max: 436, step: 1, unit: 'mL' },
  },
  constraints: [
    { rule: 'a common soil', test: (v) => { let r; try { r = soilInFlask(v); } catch { return false; } return r.G >= 2.6 && r.G <= 2.8 && r.w >= 14 && r.w <= 45; } },
  ],

  stem: 'A flask holds exactly 500 mL up to its mark. In the first test, {Ms} g of dry soil is put in it, and {V1} mL of water fills it to the mark. In the second test, {W} g of the same soil, wet from the field, is put in the empty flask, and {V2} mL of water fills it to the mark. All air is removed in both tests. One millilitre of water has a mass of 1 g.',

  figure: figSoilInFlask,
  model: soilInFlask,
  live: null,

  items: [
    {
      ask: 'Determine the specific gravity of the soil grains.',
      pick: 'G', unit: '', sig: 3,
      distractors: [
        { name: 'usedWetSample', value: (v, r) => v.W / r.Vt },
        { name: 'subtractedOne', value: (v, r) => r.G - 1 },
        { name: 'usedWetVolume', value: (v, r) => (2 * v.Ms) / r.Vt },
        { name: 'usedMeanVolume', value: (v, r) => (2 * v.W) / (r.Vs + r.Vt) },
        { name: 'usedMassDifference', value: (v, r) => v.Ms / (v.Ms - r.Vs) },
      ],
      valid: (x, v, r) => x > 1 && Math.abs(x - r.G) >= 0.04 * r.G,
    },
    {
      ask: 'Determine the dry mass of the wet sample.',
      pick: 'Md', unit: 'g', sig: 3,
      distractors: [
        { name: 'gaveVolume', value: (v, r) => r.Vt },
        { name: 'usedVolumeOverG', value: (v, r) => v.W - r.Vt / r.G },
        { name: 'halfWater', value: (v, r) => (v.W + r.Md) / 2 },
        { name: 'gaveDifference', value: (v, r) => v.W - r.Vt },
        { name: 'usedFirstSample', value: (v, r) => v.Ms },
        { name: 'leftOutMinusOne', value: (v, r) => ((v.W - r.Vt) * (r.G + 1)) / r.G },
      ],
      valid: (x, v, r) => x > 0 && x < v.W && Math.abs(x - r.Md) >= 0.04 * r.Md,
    },
    {
      ask: 'Determine the water content of the wet sample.',
      pick: 'w', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByWetMass', value: (v, r) => (100 * (v.W - r.Md)) / v.W },
        { name: 'usedFirstSample', value: (v, r) => (100 * (v.W - v.Ms)) / v.Ms },
        { name: 'usedVolume', value: (v, r) => (100 * (v.W - r.Md)) / r.Vt },
        { name: 'multipliedByG', value: (v, r) => (r.w * r.G) / 2 },
        { name: 'dividedByGrains', value: (v, r) => (r.w * r.G * 1) / (1 + (r.w * r.G) / 100) },
        { name: 'halvedIt', value: (v, r) => r.w / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.05 * Math.abs(r.w),
    },
  ],

  solution: (v, r) => [
    `The grains of the dry sample fill 500 − ${v.V1} = ${g(r.Vs)} mL. G<sub>s</sub> = ${v.Ms}/${g(r.Vs)} = ${say(r.G)}.`,
    `The wet sample fills 500 − ${v.V2} = ${r.Vt} mL. With M<sub>s</sub> grams of grains and ${v.W} − M<sub>s</sub> of water: M<sub>s</sub>/${g(r.G)} + ${v.W} − M<sub>s</sub> = ${r.Vt}. So M<sub>s</sub> = ${v.W - r.Vt}(${g(r.G)})/(${g(r.G)} − 1) = ${say(r.Md)} g.`,
    `Water in the sample: ${v.W} − ${g(r.Md)} = ${g(v.W - r.Md)} g. w = ${g(v.W - r.Md)}/${g(r.Md)} = ${say(r.w)}%.`,
  ],

  refs: ['Soil mechanics: specific gravity and water content with a pycnometer'],

  // Hand-solved: 2.70; 118; 27.6.
  reference_instance: { vars: { Ms: 108, V1: 460, W: 150, V2: 424 }, answers: ['2.70', '118', '27.6'] },

  status: 'verified',
  bank_version: null,
};
