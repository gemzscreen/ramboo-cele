// HGE-BEAR-WATER-001 — strip footing and the water table: ultimate capacity with water deep, at the base, at the surface.
// Situation. Original scenario and wording (ROADMAP §3).
import { footingWater } from '../../../js/models/footingWater.js';
import { figFootingWater } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-WATER-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.groundwater-eccentricity',
  archetype: 'Strip footing and the water table: ultimate capacity with water deep, at the base, at the surface',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1.2, max: 2.8, step: 0.2, unit: 'm' },
    D: { min: 1, max: 2.2, step: 0.1, unit: 'm' },
    g: { min: 16.5, max: 18, step: 0.5, unit: 'kN/m³' },
    gsat: { min: 19, max: 20.5, step: 0.5, unit: 'kN/m³' },
    c: { min: 0, max: 20, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'no deeper than wide', test: (v) => v.D <= v.B },
  ],

  stem: 'A strip footing {B} m wide has its base {D} m below level ground. The soil has a cohesion of {c} kPa and an angle of internal friction of 30°. Its unit weight is {g} kN/m³ when moist and {gsat} kN/m³ when saturated. Use Terzaghi’s equation for general shear with N<sub>c</sub> = 37.2, N<sub>q</sub> = 22.5 and N<sub>γ</sub> = 19.7.',

  figure: figFootingWater,
  model: footingWater,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate bearing capacity with the water table far below the footing.',
      pick: 'deep', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => r.deep + 0.5 * 19.7 * v.g * v.B },
        { name: 'leftOutDepthTerm', value: (v, r) => 37.2 * v.c + 0.5 * 19.7 * v.g * v.B },
        { name: 'leftOutWidthTerm', value: (v, r) => 37.2 * v.c + 22.5 * v.g * v.D },
        { name: 'usedSaturatedUnitWeight', value: (v, r) => (r.deep - 37.2 * v.c) * (v.gsat / v.g) + 37.2 * v.c },
        { name: 'swappedWidthAndDepth', value: (v, r) => 37.2 * v.c + 22.5 * v.g * v.B + 0.5 * 19.7 * v.g * v.D },
      ],
    },
    {
      ask: 'Determine the ultimate bearing capacity with the water table at the base of the footing.',
      pick: 'base', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => r.deep },
        { name: 'usedSaturatedBelowBase', value: (v, r) => 37.2 * v.c + 22.5 * v.g * v.D + 0.5 * 19.7 * v.gsat * v.B },
        { name: 'submergedBothTerms', value: (v, r) => r.top },
        { name: 'submergedDepthTermOnly', value: (v, r) => 37.2 * v.c + 22.5 * r.sub * v.D + 0.5 * 19.7 * v.g * v.B },
        { name: 'leftOutWidthTerm', value: (v, r) => 37.2 * v.c + 22.5 * v.g * v.D },
      ],
    },
    {
      ask: 'Determine the ultimate bearing capacity with the water table at the ground surface.',
      pick: 'top', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => r.deep },
        { name: 'submergedWidthTermOnly', value: (v, r) => r.base },
        { name: 'halvedWholeCapacity', value: (v, r) => r.deep / 2 },
        { name: 'usedSaturatedUnitWeight', value: (v, r) => (r.deep - 37.2 * v.c) * (v.gsat / v.g) + 37.2 * v.c },
        { name: 'subtractedFromMoist', value: (v, r) => 37.2 * v.c + (r.deep - 37.2 * v.c) * ((v.g - 9.81) / v.g) },
      ],
    },
  ],

  solution: (v, r) => [
    `Terzaghi: q<sub>u</sub> = cN<sub>c</sub> + qN<sub>q</sub> + 0.5γBN<sub>γ</sub>, with q the effective pressure of the soil above the base.`,
    `Water far below: ${v.c}(37.2) + ${v.g}(${v.D})(22.5) + 0.5(${v.g})(${v.B})(19.7) = ${g(37.2 * v.c)} + ${g(22.5 * v.g * v.D)} + ${g(9.85 * v.g * v.B)} = ${say(r.deep)} kPa.`,
    `Submerged unit weight: ${v.gsat} − 9.81 = ${g(r.sub)} kN/m³.`,
    `Water at the base: only the soil below the base is submerged, so q<sub>u</sub> = ${g(37.2 * v.c)} + ${g(22.5 * v.g * v.D)} + 0.5(${g(r.sub)})(${v.B})(19.7) = ${say(r.base)} kPa.`,
    `Water at the surface: both terms use ${g(r.sub)} kN/m³. q<sub>u</sub> = ${g(37.2 * v.c)} + ${g(22.5 * r.sub * v.D)} + ${g(9.85 * r.sub * v.B)} = ${say(r.top)} kPa.`,
  ],

  refs: ['Terzaghi bearing capacity equation, with submerged unit weight below the water table'],

  // Hand-solved: 372 + 22.5(25.5) + 9.85(34) = 1280.7; γ′ = 10.19: 372 + 573.75 + 200.7 = 1146.5; 372 + 343.9 + 200.7 = 916.7.
  reference_instance: { vars: { B: 2, D: 1.5, g: 17, gsat: 20, c: 10 }, answers: ['1280', '1150', '917'] },

  status: 'verified',
  bank_version: null,
};
