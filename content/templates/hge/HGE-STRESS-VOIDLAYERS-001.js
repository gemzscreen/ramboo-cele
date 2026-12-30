// HGE-STRESS-VOIDLAYERS-001 — sand over clay with given voids and water contents: unit weight of the clay, total stress, effective stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { voidLayers } from '../../../js/models/voidLayers.js';
import { figVoidLayers } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-VOIDLAYERS-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Sand over clay with given voids and water contents: unit weight of the clay, total stress, effective stress',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    K: { min: 1.5, max: 5, step: 0.5, unit: 'm' },
    C: { min: 3, max: 8, step: 0.5, unit: 'm' },
    e: { min: 0.5, max: 0.8, step: 0.05, unit: '' },
    S: { min: 20, max: 70, step: 5, unit: '%' },
    w: { min: 30, max: 60, step: 2, unit: '%' },
  },
  constraints: [
  ],

  stem: 'The ground consists of sand over clay. The water table is {H} m below the surface, and the sand continues for another {K} m below it, full of water. The clay under the sand is {C} m thick. The sand has a void ratio of {e} and is {S}% saturated above the water table. The clay is saturated with a water content of {w}%. The specific gravity of the grains is 2.70 in both soils. The unit weight of water is 9.81 kN/m³.',

  figure: figVoidLayers,
  model: voidLayers,
  live: null,

  items: [
    {
      ask: 'Determine the unit weight of the clay.',
      pick: 'y', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'dry', value: (v, r) => (9.81 * 2.7) / (1 + r.o) },
        { name: 'voidRatioIsWater', value: (v, r) => (9.81 * (2.7 + v.w / 100)) / (1 + v.w / 100) },
        { name: 'submerged', value: (v, r) => r.y - 9.81 },
        { name: 'sand', value: (v, r) => r.b },
        { name: 'moistOnly', value: (v, r) => (9.81 * 2.7) / (1 + v.w / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.02 * r.y,
    },
    {
      ask: 'Determine the total vertical stress at A, in the middle of the clay.',
      pick: 't', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'effective', value: (v, r) => r.E },
        { name: 'bottom', value: (v, r) => r.t + (r.y * v.C) / 2 },
        { name: 'noClay', value: (v, r) => r.t - (r.y * v.C) / 2 },
        { name: 'allSandFull', value: (v, r) => (v.H + v.K) * r.b + (r.y * v.C) / 2 },
        { name: 'waterAdded', value: (v, r) => r.t + r.u },
        { name: 'allSandMoist', value: (v, r) => (v.H + v.K) * r.a + (r.y * v.C) / 2 },
        { name: 'submergedClay', value: (v, r) => r.t - (9.81 * v.C) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.015 * r.t,
    },
    {
      ask: 'Determine the effective vertical stress at A.',
      pick: 'E', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'total', value: (v, r) => r.t },
        { name: 'waterFromTop', value: (v, r) => Math.abs(r.t - 9.81 * (v.H + v.K + v.C / 2)) },
        { name: 'sandWaterOnly', value: (v, r) => r.t - 9.81 * v.K },
        { name: 'bottomWater', value: (v, r) => Math.abs(r.t - 9.81 * (v.K + v.C)) },
        { name: 'clayWaterOnly', value: (v, r) => r.t - (9.81 * v.C) / 2 },
        { name: 'porePressure', value: (v, r) => r.u },
        { name: 'noClay', value: (v, r) => r.E - ((r.y - 9.81) * v.C) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
  ],

  solution: (v, r) => [
    `The clay is saturated, so its void ratio is wG = ${v.w / 100}(2.70) = ${g(r.o)}. γ = 9.81(2.70 + ${g(r.o)})/(1 + ${g(r.o)}) = ${say(r.y)} kN/m³.`,
    `Sand above the water table: 9.81(2.70 + ${v.S / 100} × ${v.e})/(1 + ${v.e}) = ${g(r.a)} kN/m³. Below: 9.81(2.70 + ${v.e})/(1 + ${v.e}) = ${g(r.b)} kN/m³. Total stress: ${v.H}(${g(r.a)}) + ${v.K}(${g(r.b)}) + ${v.C / 2}(${g(r.y)}) = ${say(r.t)} kPa.`,
    `Pore pressure: 9.81(${v.K} + ${v.C / 2}) = ${g(r.u)} kPa. Effective stress: ${g(r.t)} − ${g(r.u)} = ${say(r.E)} kPa.`,
  ],

  refs: ['Soil mechanics: unit weights from voids, effective stress'],

  // Hand-solved: 2, 3, 4 m, e 0.6, S 40, w 40: 17.83; 132.4; 83.36.
  reference_instance: { vars: { H: 2, K: 3, C: 4, e: 0.6, S: 40, w: 40 }, answers: ['17.8', '132', '83.4'] },

  status: 'verified',
  bank_version: null,
};
