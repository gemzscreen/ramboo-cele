// HGE-SOIL-MOLDSAND-001 — loosest and densest sand in a mold: void ratio of the loosest state, void ratio in the field, relative density.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandMolds } from '../../../js/models/sandMolds.js';
import { figSandMolds } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-MOLDSAND-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.relative-density',
  archetype: 'Loosest and densest sand in a mold: void ratio of the loosest state, void ratio in the field, relative density',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 2830, max: 2830, step: 1, unit: 'cm³' },
    ml: { min: 3.9, max: 4.3, step: 0.05, unit: 'kg' },
    md: { min: 4.8, max: 5.2, step: 0.05, unit: 'kg' },
    G: { min: 2.64, max: 2.68, step: 0.01, unit: '' },
    g: { min: 16.5, max: 18.5, step: 0.1, unit: 'kN/m³' },
    w: { min: 4, max: 10, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the relative density is 25 to 88%', test: (v) => { let r; try { r = sandMolds(v); } catch { return false; } return r.D >= 25 && r.D <= 88; } },
  ],

  stem: 'A mold of {V} cm³ is filled twice with the same dry sand. Poured in gently, {ml} kg of sand fill it. Shaken under a weight, {md} kg fill it. Take these as the loosest and the densest state. The specific gravity of the solids is {G}. In the field the same sand has a moist unit weight of {g} kN/m³ and a water content of {w}%.',

  figure: figSandMolds,
  model: sandMolds,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio in the loosest state.',
      pick: 'ex', unit: '', sig: 3,
      distractors: [
        { name: 'gaveDensest', value: (v, r) => r.en },
        { name: 'leftOutOne', value: (v, r) => r.ex + 1 },
        { name: 'gavePorosity', value: (v, r) => r.ex / (1 + r.ex) },
        { name: 'invertedDensity', value: (v, r) => v.ml / (v.V / 1000) },
        { name: 'gaveField', value: (v, r) => r.e },
        { name: 'meanOfBoth', value: (v, r) => (r.ex + r.en) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ex) >= 0.03 * r.ex,
    },
    {
      ask: 'Determine the void ratio in the field.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => (v.G * 9.81) / v.g - 1 },
        { name: 'gavePorosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'meanOfBoth', value: (v, r) => (r.ex + r.en) / 2 },
        { name: 'waterTwice', value: (v, r) => r.e + v.w / 100 },
        { name: 'subtractedWater', value: (v, r) => (v.G * 9.81) / (v.g * (1 - v.w / 100)) - 1 + 0.02 },
        { name: 'gaveDensest', value: (v, r) => r.en },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the relative density in the field.',
      pick: 'D', unit: '%', sig: 3,
      distractors: [
        { name: 'fromTheDenseSide', value: (v, r) => 100 - r.D },
        { name: 'ratioOfVoids', value: (v, r) => (100 * r.en) / r.e },
        { name: 'ratioOfWeights', value: (v, r) => (100 * r.gd * v.V) / (9810 * v.md) },
        { name: 'byUnitWeights', value: (v, r) => (100 * ((r.gd * v.V) / 9810 - v.ml)) / (v.md - v.ml) },
        { name: 'leftOutWater', value: (v, r) => (100 * (r.ex - (v.G * 9.81) / v.g + 1)) / (r.ex - r.en) },
        { name: 'halved', value: (v, r) => r.D / 2 },
      ],
      valid: (x, v, r) => x > 0 && x < 130 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Loose density: ${v.ml}/${v.V / 1000} = ${g((1000 * v.ml) / v.V)} t/m³. e<sub>max</sub> = ${v.G}/${g((1000 * v.ml) / v.V)} − 1 = ${say(r.ex)}. In the same way the densest state gives e<sub>min</sub> = ${g(r.en)}.`,
    `Dry unit weight: ${v.g}/${1 + v.w / 100} = ${g(r.gd)} kN/m³. e = ${v.G}(9.81)/${g(r.gd)} − 1 = ${say(r.e)}.`,
    `D<sub>r</sub> = (${g(r.ex)} − ${g(r.e)})/(${g(r.ex)} − ${g(r.en)}) = ${g(r.D / 100)}, or ${say(r.D)}%. ${r.D >= 65 ? 'This is dense sand.' : r.D >= 35 ? 'This is medium dense sand.' : 'This is loose sand.'}`,
  ],

  refs: ['Soil mechanics: relative density'],

  // Hand-solved: 0.836; 0.623; 67.5.
  reference_instance: { vars: { V: 2830, ml: 4.1, md: 4.95, G: 2.66, g: 17.2, w: 7 }, answers: ['0.836', '0.623', '67.5'] },

  status: 'verified',
  bank_version: null,
};
