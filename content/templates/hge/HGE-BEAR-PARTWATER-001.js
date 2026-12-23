// HGE-BEAR-PARTWATER-001 — water table a little below a strip footing: mean unit weight, capacity, loss in a flood.
// Situation. Original scenario and wording (ROADMAP §3).
import { partialWater } from '../../../js/models/partialWater.js';
import { figPartialWater } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-PARTWATER-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.groundwater-eccentricity',
  archetype: 'Water table a little below a strip footing: mean unit weight, capacity, loss in a flood',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 1.4, max: 3, step: 0.2, unit: 'm' },
    D: { min: 1, max: 2, step: 0.1, unit: 'm' },
    dw: { min: 0.4, max: 2, step: 0.1, unit: 'm' },
    y: { min: 16.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    ys: { min: 19, max: 21, step: 0.5, unit: 'kN/m³' },
    Nq: { min: 18, max: 38, step: 1, unit: '' },
    Ng: { min: 22, max: 52, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the water table is within one width of the base, but not near the ends', test: (v) => v.dw >= 0.2 * v.B && v.dw <= 0.8 * v.B },
    { rule: 'the moist sand is not lighter than the dry sand', test: (v) => v.y >= 1.61 * (v.ys - 9.81) },
    { rule: 'the two bearing factors belong together', test: (v) => { let r; try { r = partialWater(v); } catch { return false; } return r.fit <= 0.6; } },
  ],

  stem: 'A strip footing {B} m wide has its base {D} m below the surface of a deep sand. The water table is {dw} m below the base. The sand weighs {y} kN/m³ above the water table and {ys} kN/m³ below it, where it is saturated. The bearing capacity factors are N<sub>q</sub> = {Nq} and N<sub>γ</sub> = {Ng}. When the water table lies between the base and one footing width under it, the unit weight in the N<sub>γ</sub> term is the mean over that width. Water weighs 9.81 kN/m³.',

  figure: figPartialWater,
  model: partialWater,
  live: null,

  items: [
    {
      ask: 'Determine the unit weight to use in the N<sub>γ</sub> term.',
      pick: 'ym', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'usedMoist', value: (v, r) => v.y },
        { name: 'usedSubmerged', value: (v, r) => r.yb },
        { name: 'usedSaturated', value: (v, r) => (v.y * v.dw + v.ys * (v.B - v.dw)) / v.B },
        { name: 'tookPlainMean', value: (v, r) => (v.y + r.yb) / 2 },
        { name: 'swappedParts', value: (v, r) => r.yb + ((v.B - v.dw) / v.B) * (v.y - r.yb) },
        { name: 'measuredFromGround', value: (v, r) => (v.y * (v.D + v.dw) + r.yb * (v.B - v.dw)) / (v.D + v.B) },
      ],
    },
    {
      ask: 'Determine the ultimate bearing capacity of the footing.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedMoist', value: (v, r) => v.y * v.D * v.Nq + 0.5 * v.y * v.B * v.Ng },
        { name: 'usedSubmerged', value: (v, r) => v.y * v.D * v.Nq + 0.5 * r.yb * v.B * v.Ng },
        { name: 'leftOutHalf', value: (v, r) => v.y * v.D * v.Nq + r.ym * v.B * v.Ng },
        { name: 'leftOutDepthTerm', value: (v, r) => 0.5 * r.ym * v.B * v.Ng },
        { name: 'usedMeanInBothTerms', value: (v, r) => r.ym * v.D * v.Nq + 0.5 * r.ym * v.B * v.Ng },
        { name: 'gaveFlooded', value: (v, r) => r.q0 },
      ],
    },
    {
      ask: 'In a flood the water table rises to the ground surface. By what percent does the ultimate bearing capacity go down?',
      pick: 'loss', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByFlooded', value: (v, r) => 100 * (r.qu / r.q0 - 1) },
        { name: 'gaveWhatIsLeft', value: (v, r) => 100 - r.loss },
        { name: 'changedWidthTermOnly', value: (v, r) => (50 * (r.ym - r.yb) * v.B * v.Ng) / r.qu },
        { name: 'changedDepthTermOnly', value: (v, r) => (100 * (v.y - r.yb) * v.D * v.Nq) / r.qu },
        { name: 'usedUnitWeights', value: (v, r) => 100 * (1 - r.yb / v.y) },
        { name: 'tookHalf', value: (v, r) => 50 },
      ],
      valid: (x) => x > 2,
    },
  ],

  solution: (v, r) => [
    `Submerged unit weight: ${v.ys} − 9.81 = ${g(r.yb)} kN/m³.`,
    `Mean over ${v.B} m under the base: [${v.y}(${v.dw}) + ${g(r.yb)}(${g(v.B - v.dw)})]/${v.B} = ${say(r.ym)} kN/m³.`,
    `q<sub>u</sub> = ${v.y}(${v.D})(${v.Nq}) + ½(${g(r.ym)})(${v.B})(${v.Ng}) = ${say(r.qu)} kPa. The soil beside the footing is above the water.`,
    `In the flood both terms use the submerged weight: ${g(r.yb)}(${v.D})(${v.Nq}) + ½(${g(r.yb)})(${v.B})(${v.Ng}) = ${g(r.q0)} kPa.`,
    `Loss: (${g(r.qu)} − ${g(r.q0)})/${g(r.qu)} = ${say(r.loss)}%.`,
  ],

  refs: ['Foundation engineering: bearing capacity of strip footings, effect of the water table'],

  // Hand-solved: (18 + 10.19)/2 = 14.1; 594 + 394.7 = 989; 336.3 + 285.3 = 621.6, (988.7 − 621.6)/988.7 = 37.1%.
  reference_instance: { vars: { B: 2, D: 1.5, dw: 1, y: 18, ys: 20, Nq: 22, Ng: 28 }, answers: ['14.1', '989', '37.1'] },

  status: 'verified',
  bank_version: null,
};
