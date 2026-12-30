// HGE-SOIL-ADDWATER-001 — moist soil that takes up water until it is full: void ratio, water to add, unit weight then.
// Situation. Original scenario and wording (ROADMAP §3).
import { addWater } from '../../../js/models/addWater.js';
import { figMoistBlock } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-ADDWATER-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Moist soil that takes up water until it is full: void ratio, water to add, unit weight then',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g: { min: 16.5, max: 19.5, step: 0.1, unit: 'kN/m³' },
    w: { min: 6, max: 16, step: 1, unit: '%' },
    G: { min: 2.64, max: 2.74, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'a usual soil with room for water', test: (v) => { let r; try { r = addWater(v); } catch { return false; } return r.e >= 0.45 && r.e <= 0.95 && r.S <= 75; } },
  ],

  stem: 'The soil of a compacted fill has a moist unit weight of {g} kN/m³ and a water content of {w}%. The specific gravity of its grains is {G}. After days of rain, all voids are full of water. The volume of the fill has not changed. The unit weight of water is 9.81 kN/m³.',

  figure: figMoistBlock,
  model: addWater,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the soil.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'moistForDry', value: (v, r) => (9.81 * v.G) / v.g - 1 },
        { name: 'porosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'noOne', value: (v, r) => (9.81 * v.G) / r.gd },
        { name: 'waterOnly', value: (v, r) => (v.w * v.G) / 100 },
        { name: 'waterTakenOff', value: (v, r) => (9.81 * v.G * (1 - v.w / 100)) / v.g - 1 },
        { name: 'waterTwice', value: (v, r) => (9.81 * v.G * (1 + v.w / 100) ** 2) / v.g - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'How much water has each cubic meter of the fill taken up?',
      pick: 'A', unit: 'kg', sig: 3,
      distractors: [
        { name: 'allVoids', value: (v, r) => (1000 * r.e) / (1 + r.e) },
        { name: 'alreadyThere', value: (v, r) => (10 * v.w * r.gd) / 9.81 },
        { name: 'perSolids', value: (v, r) => 1000 * r.e - 10 * v.w * v.G },
        { name: 'voidRatio', value: (v, r) => 1000 * r.e },
        { name: 'moistWeight', value: (v, r) => (1000 * r.e) / (1 + r.e) - (10 * v.w * v.g) / 9.81 },
        { name: 'percentOfVolume', value: (v, r) => (1000 * r.e) / (1 + r.e) - 10 * v.w },
        { name: 'dryGrains', value: (v, r) => (1000 * r.gs - 1000 * r.gd) / 9.81 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Determine the unit weight of the fill now.',
      pick: 'gs', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'buoyant', value: (v, r) => r.gs - 9.81 },
        { name: 'solidsOnly', value: (v, r) => (9.81 * v.G) / (1 + r.e) },
        { name: 'before', value: (v, r) => v.g },
        { name: 'allVoidsAdded', value: (v, r) => v.g + (9.81 * r.e) / (1 + r.e) },
        { name: 'noVoids', value: (v, r) => (9.81 * (v.G + r.e)) / (1 + r.e) + (r.gd * v.w) / 100 },
        { name: 'halfFull', value: (v, r) => (9.81 * (v.G + r.e / 2)) / (1 + r.e) },
        { name: 'grainsAsWater', value: (v, r) => (9.81 * (v.G - 1)) / (1 + r.e) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gs) >= 0.03 * r.gs,
    },
  ],

  solution: (v, r) => [
    `Dry unit weight: ${v.g}/(1 + ${v.w / 100}) = ${g(r.gd)} kN/m³. γ<sub>d</sub> = 9.81G/(1 + e), so e = 9.81(${v.G})/${g(r.gd)} − 1 = ${say(r.e)}.`,
    `One cubic meter has voids of e/(1 + e) = ${g(r.e / (1 + r.e))} m³, room for ${g((1000 * r.e) / (1 + r.e))} kg of water. It already held ${v.w / 100}(${g(r.gd)})(1000)/9.81 = ${g((10 * v.w * r.gd) / 9.81)} kg. Taken up: ${say(r.A)} kg.`,
    `γ<sub>sat</sub> = 9.81(${v.G} + ${g(r.e)})/(1 + ${g(r.e)}) = ${say(r.gs)} kN/m³. This is the old weight plus the new water: ${v.g} + 9.81(${g(r.A / 1000)}). A wet fill on a slope is heavier and its grains press less on each other, so slides often follow long rain.`,
  ],

  refs: ['Soil properties: phase relations'],

  // Hand-solved: 18 kN, 12%, 2.7: 0.64808; 196.68; 19.929.
  reference_instance: { vars: { g: 18, w: 12, G: 2.7 }, answers: ['0.648', '197', '19.9'] },

  status: 'verified',
  bank_version: null,
};
