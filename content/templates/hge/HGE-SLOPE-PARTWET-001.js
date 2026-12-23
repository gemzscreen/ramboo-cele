// HGE-SLOPE-PARTWET-001 — long slope over rock with water in its lower part: shear stress, pore pressure, factor of safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { partWetSlope } from '../../../js/models/partWetSlope.js';
import { figWetSlope } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-PARTWET-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.infinite-slopes',
  archetype: 'Long slope over rock with water in its lower part: shear stress, pore pressure, factor of safety',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 12, max: 28, step: 1, unit: '°' },
    H: { min: 3, max: 7, step: 0.5, unit: 'm' },
    hw: { min: 1, max: 4, step: 0.5, unit: 'm' },
    g: { min: 16.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    gs: { min: 19, max: 21, step: 0.5, unit: 'kN/m³' },
    c: { min: 4, max: 15, step: 1, unit: 'kPa' },
    f: { min: 22, max: 34, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'water fills 20 to 70% of the soil', test: (v) => v.hw >= 0.2 * v.H && v.hw <= 0.7 * v.H },
    { rule: 'the slope stands, but not by much', test: (v) => { let r; try { r = partWetSlope(v); } catch { return false; } return r.FS >= 1.05 && r.FS <= 2.2; } },
  ],

  stem: 'A long natural slope at {b}° has soil with a vertical thickness of {H} m on top of rock. The rock surface is parallel to the ground. After rain, water flows through the soil parallel to the slope, and the water table stands {hw} m above the rock, measured vertically. The soil weighs {g} kN/m³ above the water table and {gs} kN/m³ below it. Its effective strength where it meets the rock is c′ = {c} kPa and φ′ = {f}°. Water weighs 9.81 kN/m³.',

  figure: figWetSlope,
  model: partWetSlope,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress on the rock surface.',
      pick: 't', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutCosine', value: (v, r) => r.S * Math.sin((v.b * Math.PI) / 180) },
        { name: 'usedOneUnitWeight', value: (v, r) => (r.t * v.g * v.H) / r.S },
        { name: 'usedBuoyantWeight', value: (v, r) => (r.t * (r.S - 9.81 * v.hw)) / r.S },
        { name: 'gaveNormalStress', value: (v, r) => r.s + r.u },
        { name: 'usedTangent', value: (v, r) => r.S * Math.tan((v.b * Math.PI) / 180) },
        { name: 'usedSaturatedForAll', value: (v, r) => (r.t * v.gs * v.H) / r.S },
        { name: 'usedTwiceTheAngle', value: (v, r) => r.S * Math.sin((2 * v.b * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the pore water pressure on the rock surface.',
      pick: 'u', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSlope', value: (v, r) => 9.81 * v.hw },
        { name: 'usedOneCosine', value: (v, r) => 9.81 * v.hw * Math.cos((v.b * Math.PI) / 180) },
        { name: 'usedWholeThickness', value: (v, r) => (r.u * v.H) / v.hw },
        { name: 'usedDryPart', value: (v, r) => (r.u * (v.H - v.hw)) / v.hw },
        { name: 'usedSaturatedWeight', value: (v, r) => (r.u * v.gs) / 9.81 },
        { name: 'usedSine', value: (v, r) => 9.81 * v.hw * Math.sin((v.b * Math.PI) / 180) },
        { name: 'usedHalfOfDepth', value: (v, r) => r.u / 2 },
      ],
    },
    {
      ask: 'Determine the factor of safety against sliding on the rock.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => r.dry },
        { name: 'leftOutPorePressure', value: (v, r) => (v.c + (r.s + r.u) * Math.tan((v.f * Math.PI) / 180)) / r.t },
        { name: 'leftOutCohesion', value: (v, r) => (r.s * Math.tan((v.f * Math.PI) / 180)) / r.t },
        { name: 'usedRatioOfTangents', value: (v, r) => Math.tan((v.f * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180) },
        { name: 'usedCohesionOnly', value: (v, r) => v.c / r.t },
        { name: 'subtractedPorePressureTwice', value: (v, r) => (v.c + (r.s - r.u) * Math.tan((v.f * Math.PI) / 180)) / r.t },
        { name: 'usedSine', value: (v, r) => (v.c + r.s * Math.sin((v.f * Math.PI) / 180)) / r.t },
      ],
      valid: (x) => x > 0.2,
    },
  ],

  solution: (v, r) => [
    `On each square meter of ground plan the soil weighs ${v.g}(${g(v.H - v.hw)}) + ${v.gs}(${v.hw}) = ${g(r.S)} kN.`,
    `On the inclined rock surface: τ = ${g(r.S)} sin ${v.b}° cos ${v.b}° = ${say(r.t)} kPa, and σ = ${g(r.S)} cos² ${v.b}° = ${g(r.s + r.u)} kPa.`,
    `With flow parallel to the slope: u = 9.81(${v.hw}) cos² ${v.b}° = ${say(r.u)} kPa.`,
    `Strength: ${v.c} + (${g(r.s + r.u)} − ${g(r.u)}) tan ${v.f}° = ${g(r.FS * r.t)} kPa. FS = ${g(r.FS * r.t)}/${g(r.t)} = ${say(r.FS)}.`,
    `With no water in the slope it would be ${formatSig(r.dry, 3)}.`,
  ],

  refs: ['Soil mechanics: infinite slope with seepage parallel to it'],

  // Hand-solved: S = 76; 76 sin 20° cos 20° = 24.4; 19.62 cos² 20° = 17.3; [6 + (67.11 − 17.32)(0.57735)]/24.43 = 1.42.
  reference_instance: { vars: { b: 20, H: 4, hw: 2, g: 18, gs: 20, c: 6, f: 30 }, answers: ['24.4', '17.3', '1.42'] },

  status: 'verified',
  bank_version: null,
};
