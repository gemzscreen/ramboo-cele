// HGE-COMP-AIR-001 — compacted clay fill: dry unit weight, air left in it, water that would fill every void.
// Situation. Original scenario and wording (ROADMAP §3).
import { airInFill } from '../../../js/models/airInFill.js';
import { figAirInFill } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-AIR-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.field-compaction',
  archetype: 'Compacted clay fill: dry unit weight, air left in it, water that would fill every void',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y: { min: 18, max: 21, step: 0.1, unit: 'kN/m³' },
    w: { min: 8, max: 18, step: 1, unit: '%' },
    G: { min: 2.64, max: 2.74, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'the air is 3 to 11% of the volume', test: (v) => { let r; try { r = airInFill(v); } catch { return false; } return r.air >= 3 && r.air <= 11; } },
  ],

  stem: 'A layer of clay fill has just been rolled. A test in the layer gives a moist unit weight of {y} kN/m³ and a water content of {w}%. The specific gravity of the grains is {G}. Water weighs 9.81 kN/m³.',

  figure: figAirInFill,
  model: airInFill,
  live: null,

  items: [
    {
      ask: 'Determine the dry unit weight of the fill.',
      pick: 'yd', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'subtractedPercent', value: (v, r) => v.y * (1 - v.w / 100) },
        { name: 'multiplied', value: (v, r) => v.y * (1 + v.w / 100) },
        { name: 'subtractedWater', value: (v, r) => v.y - (9.81 * v.w) / 100 },
        { name: 'gaveMoist', value: (v, r) => v.y },
        { name: 'usedPercentTwice', value: (v, r) => v.y / (1 + v.w / 100) ** 2 },
        { name: 'usedHalfTheWater', value: (v, r) => v.y / (1 + v.w / 200) },
      ],
    },
    {
      ask: 'What percent of the volume of the fill is air?',
      pick: 'air', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveWaterVolume', value: (v, r) => r.Vw },
        { name: 'gaveVoids', value: (v, r) => r.Vw + r.air },
        { name: 'usedMoistForSolids', value: (v, r) => 100 - (100 * v.y) / (9.81 * v.G) - r.Vw },
        { name: 'usedPercentAsVolume', value: (v, r) => 100 - r.Vs - v.w },
        { name: 'dividedByVoids', value: (v, r) => (100 * r.air) / (r.air + r.Vw) },
        { name: 'tookHalf', value: (v, r) => r.air / 2 },
        { name: 'usedMoistForWater', value: (v, r) => 100 - r.Vs - (v.y * v.w) / 9.81 },
      ],
      valid: (x) => x > 0.5,
    },
    {
      ask: 'At what water content would water fill every void at this dry unit weight?',
      pick: 'wz', unit: '%', sig: 3,
      distractors: [
        { name: 'addedAirPercent', value: (v, r) => v.w + r.air },
        { name: 'usedMoist', value: (v, r) => 100 * (9.81 / v.y - 1 / v.G) },
        { name: 'gaveVoids', value: (v, r) => r.Vw + r.air },
        { name: 'addedAirOverGravity', value: (v, r) => v.w + r.air / v.G },
        { name: 'gaveVoidRatio', value: (v, r) => r.wz * v.G },
        { name: 'dividedByGravity', value: (v, r) => (r.Vw + r.air) / v.G },
      ],
      valid: (x, v) => x > v.w,
    },
  ],

  solution: (v, r) => [
    `γ<sub>d</sub> = ${v.y}/(1 + ${v.w / 100}) = ${say(r.yd)} kN/m³.`,
    `In 1 m³ the solids fill ${g(r.yd)}/[9.81(${v.G})] = ${g(r.Vs / 100)} m³ and the water fills ${g(r.yd)}(${v.w / 100})/9.81 = ${g(r.Vw / 100)} m³.`,
    `Air, in percent of the volume: 100 − ${g(r.Vs)} − ${g(r.Vw)} = ${say(r.air)}%.`,
    `With no air, the water must fill 1 − ${g(r.Vs / 100)} = ${g(1 - r.Vs / 100)} m³, which weighs ${g(9.81 * (1 - r.Vs / 100))} kN.`,
    `w = 100(${g(9.81 * (1 - r.Vs / 100))})/${g(r.yd)} = ${say(r.wz)}%.`,
  ],

  refs: ['Soil mechanics: compaction control, air voids and the zero-air-voids line'],

  // Hand-solved: 20.2/1.12 = 18.0; 100 − 68.09 − 22.06 = 9.85%; 100(0.54392 − 0.37037) = 17.4%.
  reference_instance: { vars: { y: 20.2, w: 12, G: 2.7 }, answers: ['18.0', '9.85', '17.4'] },

  status: 'verified',
  bank_version: null,
};
