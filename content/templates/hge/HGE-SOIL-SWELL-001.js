// HGE-SOIL-SWELL-001 — saturated clay that takes up water and swells: void ratio, growth of the volume, unit weight.
// Situation. Original scenario and wording (ROADMAP §3).
import { swellClay } from '../../../js/models/swellClay.js';
import { figSwellClay } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SWELL-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Saturated clay that takes up water and swells: void ratio, growth of the volume, unit weight',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Gs: { min: 2.65, max: 2.78, step: 0.01, unit: '' },
    w1: { min: 16, max: 28, step: 1, unit: '%' },
    w2: { min: 22, max: 38, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the water content rises by 4 to 10 points', test: (v) => v.w2 - v.w1 >= 4 && v.w2 - v.w1 <= 10 },
  ],

  stem: 'A block of saturated clay has a water content of {w1}%, and the specific gravity of its solids is {Gs}. It lies in water without a load, swells, and stays saturated. Its water content is then {w2}%. No solids are lost. Take water at 9.81 kN/m³.',

  figure: figSwellClay,
  model: swellClay,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the clay before it swells.',
      pick: 'e1', unit: '', sig: 3,
      distractors: [
        { name: 'invertedGravity', value: (v, r) => v.w1 / (100 * v.Gs) },
        { name: 'gaveWaterContent', value: (v, r) => v.w1 / 100 },
        { name: 'gaveAfter', value: (v, r) => r.e2 },
        { name: 'gavePorosity', value: (v, r) => r.e1 / (1 + r.e1) },
        { name: 'usedDensityMinusOne', value: (v, r) => ((v.Gs - 1) * v.w1) / 100 },
        { name: 'usedOnePlusWater', value: (v, r) => (v.Gs * v.w1) / (100 + v.w1) },
        { name: 'usedOnePlus', value: (v, r) => v.Gs * (1 + v.w1 / 100) - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e1) >= 0.05 * Math.abs(r.e1),
    },
    {
      ask: 'By how many percent does the volume of the block grow?',
      pick: 'dV', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByVoids', value: (v, r) => (100 * (r.e2 - r.e1)) / r.e1 },
        { name: 'gaveChangeOfRatio', value: (v, r) => 100 * (r.e2 - r.e1) },
        { name: 'gaveChangeOfWater', value: (v, r) => v.w2 - v.w1 },
        { name: 'dividedByNewVolume', value: (v, r) => (100 * (r.e2 - r.e1)) / (1 + r.e2) },
        { name: 'dividedWaterContents', value: (v, r) => (100 * (v.w2 - v.w1)) / v.w1 },
        { name: 'gaveThird', value: (v, r) => r.dV / 3 },
        { name: 'usedWetMass', value: (v, r) => (100 * (v.w2 - v.w1)) / (100 + v.w1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dV) >= 0.04 * r.dV,
    },
    {
      ask: 'Determine the unit weight of the clay after it swells.',
      pick: 'g2', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'gaveBefore', value: (v, r) => r.g1 },
        { name: 'gaveDry', value: (v, r) => (v.Gs * 9.81) / (1 + r.e2) },
        { name: 'gaveBuoyant', value: (v, r) => r.g2 - 9.81 },
        { name: 'gaveSolids', value: (v, r) => v.Gs * 9.81 },
        { name: 'usedOldVolume', value: (v, r) => ((v.Gs + r.e2) * 9.81) / (1 + r.e1) },
        { name: 'addedWaterOnlyToWeight', value: (v, r) => r.g1 * (1 + (v.w2 - v.w1) / 100) },
        { name: 'gaveDryBefore', value: (v, r) => (v.Gs * 9.81) / (1 + r.e1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.g2) >= 0.02 * r.g2,
    },
  ],

  solution: (v, r) => [
    `In saturated soil water fills all voids: e = wG<sub>s</sub> = ${v.w1 / 100}(${v.Gs}) = ${say(r.e1)}.`,
    `After swelling: e = ${v.w2 / 100}(${v.Gs}) = ${g(r.e2)}. The solids keep their volume, so the whole volume changes from 1 + ${g(r.e1)} to 1 + ${g(r.e2)}. The growth is ${g(r.e2 - r.e1)}/${g(1 + r.e1)} = ${g(r.dV)}%.`,
    `Unit weight: (G<sub>s</sub> + e)γ<sub>w</sub>/(1 + e) = (${v.Gs} + ${g(r.e2)})(9.81)/${g(1 + r.e2)} = ${say(r.g2)} kN/m³. It was ${g(r.g1)} kN/m³ before.`,
  ],

  refs: ['Soil mechanics: phase relations, swelling'],

  // Hand-solved: 0.648; 0.162/1.648 = 9.83%; 19.02.
  reference_instance: { vars: { Gs: 2.7, w1: 24, w2: 30 }, answers: ['0.648', '9.83', '19.0'] },

  status: 'verified',
  bank_version: null,
};
