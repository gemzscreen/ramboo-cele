// HGE-SOIL-TWOWEIGHTS-001 — sample weighed with full voids and dry: void ratio, saturated unit weight, unit weight after some drying.
// Situation. Original scenario and wording (ROADMAP §3).
import { coreDries } from '../../../js/models/coreDries.js';
import { figCoreScales } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TWOWEIGHTS-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Sample weighed with full voids and dry: void ratio, saturated unit weight, unit weight after some drying',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M1: { min: 600, max: 1500, step: 5, unit: 'g' },
    M2: { min: 450, max: 1250, step: 5, unit: 'g' },
    G: { min: 2.62, max: 2.76, step: 0.01, unit: '' },
    S: { min: 30, max: 80, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'a common void ratio', test: (v) => { let r; try { r = coreDries(v); } catch { return false; } return r.e >= 0.4 && r.e <= 0.9; } },
  ],

  stem: 'A sample of silty sand is taken from below the water table, so all its voids are full of water. In this state it has a mass of {M1} g. After a day in the oven its mass is {M2} g. The specific gravity of the grains is {G}. The volume of the sample does not change.',

  figure: figCoreScales,
  model: coreDries,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the soil.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'porosity', value: (v, r) => r.Vv / r.V },
        { name: 'gravityLeftOut', value: (v, r) => r.Vv / v.M2 },
        { name: 'gravityDivided', value: (v, r) => r.Vv / (v.M2 * v.G) },
        { name: 'wetMass', value: (v, r) => (r.Vv * v.G) / v.M1 },
        { name: 'turned', value: (v, r) => r.Vs / r.Vv },
        { name: 'onePlus', value: (v, r) => r.V / r.Vs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the saturated unit weight of the soil.',
      pick: 'gs', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'dry', value: (v, r) => (9.81 * v.M2) / r.V },
        { name: 'buoyant', value: (v, r) => r.gs - 9.81 },
        { name: 'solids', value: (v, r) => 9.81 * v.G },
        { name: 'solidsVolume', value: (v, r) => (9.81 * v.M1) / (r.V + r.Vv) },
        { name: 'waterAdded', value: (v, r) => (9.81 * v.M2) / r.V + 9.81 },
        { name: 'tenth', value: (v, r) => (9.81 * (v.M1 + r.Vv)) / r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gs) >= 0.03 * r.gs,
    },
    {
      ask: 'Above the water table, the same soil at the same void ratio has a degree of saturation of {S}%. Determine its unit weight there.',
      pick: 'gm', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'dry', value: (v, r) => (9.81 * v.M2) / r.V },
        { name: 'saturated', value: (v, r) => r.gs },
        { name: 'shareOfAll', value: (v, r) => (r.gs * v.S) / 100 },
        { name: 'shareAsContent', value: (v, r) => ((9.81 * v.M2) / r.V) * (1 + v.S / 100) },
        { name: 'waterLost', value: (v, r) => (9.81 * (v.M1 - (v.S / 100) * r.Vv)) / r.V },
        { name: 'buoyant', value: (v, r) => r.gs - 9.81 },
        { name: 'meanValue', value: (v, r) => (r.gs + (9.81 * v.M2) / r.V) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gm) >= 0.02 * r.gm,
    },
  ],

  solution: (v, r) => [
    `The oven takes away the water that filled the voids: ${v.M1} − ${v.M2} = ${r.Vv} g, which is ${r.Vv} cm³. The grains fill ${v.M2}/${v.G} = ${g(r.Vs)} cm³. e = ${r.Vv}/${g(r.Vs)} = ${say(r.e)}.`,
    `The whole volume is ${g(r.V)} cm³. γ<sub>sat</sub> = 9.81(${v.M1})/${g(r.V)} = ${say(r.gs)} kN/m³.`,
    `Now ${v.S}% of the voids hold water: ${g(v.S / 100)}(${r.Vv}) = ${g((v.S / 100) * r.Vv)} g. γ = 9.81(${v.M2} + ${g((v.S / 100) * r.Vv)})/${g(r.V)} = ${say(r.gm)} kN/m³. This is the value to use for the soil above the water table when effective stresses are computed.`,
  ],

  refs: ['Soil mechanics: phase relations'],

  // Hand-solved: 800 and 660 g, 2.64, 50%: 140/250 = 0.56; 9.81(800)/390 = 20.1231; 9.81(730)/390 = 18.3623.
  reference_instance: { vars: { M1: 800, M2: 660, G: 2.64, S: 50 }, answers: ['0.560', '20.1', '18.4'] },

  status: 'verified',
  bank_version: null,
};
