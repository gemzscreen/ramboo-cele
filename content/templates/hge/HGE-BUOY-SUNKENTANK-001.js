// HGE-BUOY-SUNKENTANK-001 — empty tank below the water table: buoyancy, soil that holds it down, safety against floating.
// Situation. Original scenario and wording (ROADMAP §3).
import { sunkenTank } from '../../../js/models/sunkenTank.js';
import { figSunkenTank } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-SUNKENTANK-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Empty tank below the water table: buoyancy, soil that holds it down, safety against floating',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 3, max: 6, step: 0.5, unit: 'm' },
    L: { min: 5, max: 10, step: 0.5, unit: 'm' },
    H: { min: 2.8, max: 4.4, step: 0.2, unit: 'm' },
    t: { min: 0.3, max: 0.5, step: 0.1, unit: 'm' },
    p: { min: 0.3, max: 0.7, step: 0.1, unit: 'm' },
    g: { min: 18, max: 20, step: 0.5, unit: 'kN/m³' },
    W: { min: 400, max: 2200, step: 50, unit: 'kN' },
  },
  constraints: [
    { rule: 'the safety is 1.05 to 1.6 and the tank weighs what such a tank would', test: (v) => { let r; try { r = sunkenTank(v); } catch { return false; } return r.F >= 1.05 && r.F <= 1.6 && v.W >= 0.6 * r.U && v.W <= 1.05 * r.U && Math.abs(r.F - 1) >= 0.03; } },
    { rule: 'the tank is longer than wide', test: (v) => v.L >= v.B + 1 },
  ],

  stem: 'An empty concrete tank is buried with its roof level with the ground. Outside, it measures {B} m by {L} m. The bottom of its base slab is {H} m below the ground. The base slab is {t} m thick and sticks out {p} m beyond the walls on all four sides, and soil rests on this ledge. The tank with its base weighs {W} kN. In the rainy season the water table reaches the ground. The saturated soil weighs {g} kN/m³. Neglect friction in the soil.',

  figure: figSunkenTank,
  model: sunkenTank,
  live: null,

  items: [
    {
      ask: 'Determine the buoyant force on the tank with its base.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutLedge', value: (v, r) => 9.81 * r.a * v.H },
        { name: 'usedWholeBlock', value: (v, r) => 9.81 * r.b * v.H },
        { name: 'leftOutBase', value: (v, r) => 9.81 * r.a * (v.H - v.t) },
        { name: 'usedOneSide', value: (v, r) => 9.81 * (r.a * (v.H - v.t) + (v.B + v.p) * (v.L + v.p) * v.t) },
        { name: 'usedSoilWeight', value: (v, r) => v.g * r.vol },
        { name: 'usedBaseOnly', value: (v, r) => 9.81 * r.b * v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.02 * r.U,
    },
    {
      ask: 'Determine the weight, under water, of the soil on the ledge.',
      pick: 'S', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTotalWeight', value: (v, r) => v.g * r.Vs },
        { name: 'usedWholeDepth', value: (v, r) => (v.g - 9.81) * (r.b - r.a) * v.H },
        { name: 'leftOutCorners', value: (v, r) => (v.g - 9.81) * 2 * v.p * (v.B + v.L) * (v.H - v.t) },
        { name: 'usedOneSide', value: (v, r) => (v.g - 9.81) * ((v.B + v.p) * (v.L + v.p) - r.a) * (v.H - v.t) },
        { name: 'usedWater', value: (v, r) => 9.81 * r.Vs },
        { name: 'usedHalf', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'Determine the factor of safety against floating: the weight of the tank and of the soil on the ledge under water, divided by the buoyant force.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => v.W / r.U },
        { name: 'usedTotalSoil', value: (v, r) => (v.W + v.g * r.Vs) / r.U },
        { name: 'subtractedSoil', value: (v, r) => v.W / (r.U - r.S) },
        { name: 'inverted', value: (v, r) => 1 / r.F },
        { name: 'usedWholeBlock', value: (v, r) => (v.W + r.S) / (9.81 * r.b * v.H) },
        { name: 'usedTankOnly', value: (v, r) => (v.W + r.S) / (9.81 * r.a * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.02 * r.F,
    },
  ],

  solution: (v, r) => [
    `Volume below the ground: ${v.B}(${v.L})(${v.H} − ${v.t}) + ${g(v.B + 2 * v.p)}(${g(v.L + 2 * v.p)})(${v.t}) = ${g(r.vol)} m³. Buoyancy: 9.81(${g(r.vol)}) = ${say(r.U)} kN.`,
    `The ledge has an area of ${g(v.B + 2 * v.p)}(${g(v.L + 2 * v.p)}) − ${v.B}(${v.L}) = ${g(r.b - r.a)} m² and carries ${g(v.H - v.t)} m of soil: (${v.g} − 9.81)(${g(r.b - r.a)})(${g(v.H - v.t)}) = ${say(r.S)} kN.`,
    `Safety: (${v.W} + ${g(r.S)})/${g(r.U)} = ${say(r.F)}. The soil on the ledge gives about ${Math.round((100 * r.S) / (v.W + r.S))}% of the holding weight.`,
  ],

  refs: ['Hydraulics: buoyancy of buried tanks'],

  // Hand-solved: 732; 214; 1.18.
  reference_instance: { vars: { B: 4, L: 6, H: 3, t: 0.3, p: 0.4, g: 19, W: 650 }, answers: ['732', '214', '1.18'] },

  status: 'verified',
  bank_version: null,
};
