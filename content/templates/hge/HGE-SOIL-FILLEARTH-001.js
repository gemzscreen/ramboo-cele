// HGE-SOIL-FILLEARTH-001 — earth for a fill: volume of the borrow pit, swell in the trucks, number of trips.
// Situation. Original scenario and wording (ROADMAP §3).
import { fillEarth } from '../../../js/models/fillEarth.js';
import { figFillEarth } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-FILLEARTH-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Earth for a fill: volume of the borrow pit, swell in the trucks, number of trips',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    w: { min: 8, max: 18, step: 1, unit: '%' },
    gl: { min: 11.5, max: 13.5, step: 0.5, unit: 'kN/m³' },
    gf: { min: 16.5, max: 18, step: 0.5, unit: 'kN/m³' },
    V: { min: 800, max: 4000, step: 100, unit: 'm³' },
    q: { min: 6, max: 14, step: 1, unit: 'm³' },
  },
  constraints: [
    { rule: 'the soil swells 15 to 40% and the fill is denser than the pit', test: (v) => { let r; try { r = fillEarth(v); } catch { return false; } return r.S >= 15 && r.S <= 40 && v.gf >= 1.03 * r.gd; } },
  ],

  stem: 'A road needs {V} m³ of compacted fill, rolled until its dry soil weighs {gf} kN in every cubic metre. In the borrow pit the soil has a moist unit weight of {g} kN/m³ and a water content of {w}%. After digging, the dry part of the loose soil in a truck weighs only {gl} kN/m³. Each truck holds {q} m³ of loose soil. No soil is lost.',

  figure: figFillEarth,
  model: fillEarth,
  live: null,

  items: [
    {
      ask: 'What volume must be dug from the pit?',
      pick: 'Vb', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedMoistWeight', value: (v, r) => (v.V * v.gf) / v.g },
        { name: 'gaveFill', value: (v, r) => v.V },
        { name: 'invertedRatio', value: (v, r) => (v.V * r.gd) / v.gf },
        { name: 'gaveLoose', value: (v, r) => r.Vl },
        { name: 'multipliedByWater', value: (v, r) => r.Vb * (1 + v.w / 100) },
        { name: 'subtractedWater', value: (v, r) => (v.V * v.gf) / (v.g * (1 - v.w / 100)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vb) >= 0.015 * r.Vb,
    },
    {
      ask: 'By how many percent does the soil from the pit swell when it is dug?',
      pick: 'S', unit: '%', sig: 3,
      distractors: [
        { name: 'usedLooseBase', value: (v, r) => 100 * (1 - v.gl / r.gd) },
        { name: 'usedMoistWeight', value: (v, r) => 100 * (v.g / v.gl - 1) },
        { name: 'usedFill', value: (v, r) => 100 * (v.gf / v.gl - 1) },
        { name: 'pitToFill', value: (v, r) => 100 * (v.gf / r.gd - 1) },
        { name: 'addedWater', value: (v, r) => r.S + v.w },
        { name: 'halved', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.04 * r.S,
    },
    {
      ask: 'How many truck trips are needed?',
      pick: 'T', unit: 'trips', sig: 3, decimals: 0,
      distractors: [
        { name: 'usedPitVolume', value: (v, r) => Math.ceil(r.Vb / v.q) },
        { name: 'usedFillVolume', value: (v, r) => Math.ceil(v.V / v.q) },
        { name: 'swellTwice', value: (v, r) => Math.ceil((r.Vl * (1 + r.S / 100)) / v.q) },
        { name: 'swellOnFill', value: (v, r) => Math.ceil((v.V * (1 + r.S / 100)) / v.q) },
        { name: 'usedMoistLoose', value: (v, r) => Math.ceil((r.Vl * (1 + v.w / 100)) / v.q) },
        { name: 'dividedBySwell', value: (v, r) => Math.ceil(r.Vb / (1 + r.S / 100) / v.q) },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && Math.abs(x - r.T) >= 0.02 * r.T,
    },
  ],

  solution: (v, r) => [
    `Dry unit weight in the pit: ${v.g}/(1 + ${v.w / 100}) = ${g(r.gd)} kN/m³. The dry soil weighs the same everywhere: V = ${v.V}(${v.gf})/${g(r.gd)} = ${say(r.Vb)} m³.`,
    `One cubic metre of the pit becomes ${g(r.gd)}/${v.gl} = ${g(r.gd / v.gl)} m³ in the truck, a swell of ${say(r.S)}%.`,
    `Loose volume: ${v.V}(${v.gf})/${v.gl} = ${g(r.Vl)} m³. Trips: ${g(r.Vl)}/${v.q} = ${g(r.Vl / v.q)}, so ${r.T} trips.`,
  ],

  refs: ['Soil mechanics: phase relations in earthwork'],

  // Hand-solved: 2178; 23.6; 270.
  reference_instance: { vars: { g: 18, w: 12, gl: 13, gf: 17.5, V: 2000, q: 10 }, answers: ['2180', '23.6', '270'] },

  status: 'verified',
  bank_version: null,
};
