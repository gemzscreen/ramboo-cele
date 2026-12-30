// HGE-SOIL-TWOMINERALS-001 — sand of two minerals: mean specific gravity, void ratio, saturated unit weight.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoMinerals } from '../../../js/models/twoMinerals.js';
import { figTwoMinerals } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TWOMINERALS-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Sand of two minerals: mean specific gravity, void ratio, saturated unit weight',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x: { min: 10, max: 50, step: 5, unit: '%' },
    a: { min: 3.6, max: 5.2, step: 0.1, unit: '' },
    b: { min: 2.6, max: 2.7, step: 0.01, unit: '' },
    d: { min: 15.5, max: 19.5, step: 0.1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'a usual void ratio', test: (v) => { let r; try { r = twoMinerals(v); } catch { return false; } return r.e >= 0.45 && r.e <= 0.8; } },
  ],

  stem: 'A dark beach sand is a mix of two minerals. {x}% of its dry mass is a heavy mineral with a specific gravity of {a}. The rest is quartz and feldspar with a specific gravity of {b}. The dry unit weight of the sand on the beach is {d} kN/m³. The unit weight of water is 9.81 kN/m³.',

  figure: figTwoMinerals,
  model: twoMinerals,
  live: null,

  items: [
    {
      ask: 'Determine the specific gravity of the sand grains as a whole.',
      pick: 'G', unit: '', sig: 3,
      distractors: [
        { name: 'meanByMass', value: (v, r) => (v.x * v.a + (100 - v.x) * v.b) / 100 },
        { name: 'plainMean', value: (v, r) => (v.a + v.b) / 2 },
        { name: 'lightOnly', value: (v, r) => v.b },
        { name: 'turnedShares', value: (v, r) => 100 / ((100 - v.x) / v.a + v.x / v.b) },
        { name: 'ratioOfUnitWeights', value: (v, r) => v.d / 9.81 },
        { name: 'heavyOnly', value: (v, r) => v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.012 * r.G,
    },
    {
      ask: 'Determine the void ratio of the sand on the beach.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'porosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'lightOnly', value: (v, r) => (9.81 * v.b) / v.d - 1 },
        { name: 'noOne', value: (v, r) => (9.81 * r.G) / v.d },
        { name: 'turned', value: (v, r) => v.d / (9.81 * r.G) },
        { name: 'meanByMass', value: (v, r) => (9.81 * (v.x * v.a + (100 - v.x) * v.b)) / (100 * v.d) - 1 },
        { name: 'heavyOnly', value: (v, r) => (9.81 * v.a) / v.d - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the unit weight of this sand when rain has filled all of its pores with fresh water.',
      pick: 'y', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'dry', value: (v, r) => v.d },
        { name: 'waterAdded', value: (v, r) => v.d + 9.81 },
        { name: 'voidRatioForPorosity', value: (v, r) => v.d + 9.81 * r.e },
        { name: 'submerged', value: (v, r) => r.y - 9.81 },
        { name: 'lightOnly', value: (v, r) => (9.81 * (v.b + r.e)) / (1 + r.e) },
        { name: 'grains', value: (v, r) => 9.81 * r.G },
        { name: 'halfFull', value: (v, r) => v.d + (9.81 * r.e) / (2 * (1 + r.e)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.02 * r.y,
    },
  ],

  solution: (v, r) => [
    `The volumes add, not the specific gravities. 100 t of grains take up ${v.x}/${v.a} + ${100 - v.x}/${v.b} = ${g(100 / r.G)} m³. G = 100/${g(100 / r.G)} = ${say(r.G)}.`,
    `e = 9.81G/γ<sub>d</sub> − 1 = 9.81(${g(r.G)})/${v.d} − 1 = ${say(r.e)}.`,
    `Porosity ${g(r.e)}/(1 + ${g(r.e)}) = ${g(r.e / (1 + r.e))}. γ = ${v.d} + 9.81(${g(r.e / (1 + r.e))}) = ${say(r.y)} kN/m³. With the usual 2.65 for the grains the sand would look denser than it is.`,
  ],

  refs: ['Soil properties: specific gravity, void ratio, unit weight'],

  // Hand-solved: 40% of 4, 60% of 2.5, 18 kN/m3: 2.941; 0.6029; 21.69.
  reference_instance: { vars: { x: 40, a: 4, b: 2.6, d: 18 }, answers: ['3.02', '0.648', '21.9'] },

  status: 'verified',
  bank_version: null,
};
