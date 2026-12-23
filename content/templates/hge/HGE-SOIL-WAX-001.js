// HGE-SOIL-WAX-001 — lump of soil sealed in wax: volume by weighing in water, dry unit weight, void ratio.
// Situation. Original scenario and wording (ROADMAP §3).
import { waxLump } from '../../../js/models/waxLump.js';
import { figWaxLump } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-WAX-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Lump of soil sealed in wax: volume by weighing in water, dry unit weight, void ratio',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 400, max: 900, step: 5, unit: 'g' },
    Mw: { min: 420, max: 950, step: 1, unit: 'g' },
    Mi: { min: 170, max: 480, step: 1, unit: 'g' },
    s: { min: 0.88, max: 0.92, step: 0.01, unit: '' },
    w: { min: 10, max: 32, step: 1, unit: '%' },
    G: { min: 2.65, max: 2.75, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the wax is 3 to 7% of the mass', test: (v) => v.Mw >= 1.03 * v.M && v.Mw <= 1.07 * v.M },
    { rule: 'the soil is moist and firm, not over-full of water', test: (v) => { let r; try { r = waxLump(v); } catch { return false; } return r.e >= 0.45 && r.e <= 1.1 && (v.w * v.G) / r.e <= 97 && (v.w * v.G) / r.e >= 40; } },
  ],

  stem: 'A lump of clayey soil from a test pit has a mass of {M} g. It is dipped in melted wax so that water cannot enter it, and then has a mass of {Mw} g. Hung in water from a thread, the waxed lump gives a balance reading of {Mi} g. The specific gravity of the wax is {s}. The water content of the soil is {w}% and the specific gravity of its solids is {G}. Take the density of water as 1 g/cm³ and its unit weight as 9.81 kN/m³.',

  figure: figWaxLump,
  model: waxLump,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the lump of soil without the wax.',
      pick: 'V', unit: 'cm³', sig: 3,
      distractors: [
        { name: 'leftOutWax', value: (v, r) => r.all },
        { name: 'subtractedWaxTwice', value: (v, r) => r.all - 2 * r.wax },
        { name: 'addedWax', value: (v, r) => r.all + r.wax },
        { name: 'usedMassOfSoil', value: (v, r) => v.M },
        { name: 'multipliedByGravityOfWax', value: (v, r) => r.all - (v.Mw - v.M) * v.s },
        { name: 'gaveReading', value: (v, r) => v.Mi },
      ],
      valid: (x, v) => Math.abs(x - v.M / 1.9) < 0.6 * v.M,
    },
    {
      ask: 'Determine the dry unit weight of the soil.',
      pick: 'y', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'gaveMoistUnitWeight', value: (v, r) => (9.81 * v.M) / r.V },
        { name: 'leftOutWax', value: (v, r) => (9.81 * r.Md) / r.all },
        { name: 'usedMassWithWax', value: (v, r) => (9.81 * v.Mw) / (1 + v.w / 100) / r.V },
        { name: 'subtractedWaterPercent', value: (v, r) => (9.81 * v.M * (1 - v.w / 100)) / r.V },
        { name: 'dividedTwice', value: (v, r) => r.y / (1 + v.w / 100) },
        { name: 'usedReadingInWater', value: (v, r) => (9.81 * v.Mi) / r.V },
        { name: 'usedMoistMassAndWholeVolume', value: (v, r) => (9.81 * v.M) / r.all },
      ],
    },
    {
      ask: 'Determine the void ratio of the soil.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'gavePorosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'usedMoistMass', value: (v, r) => (v.G * r.V) / v.M - 1 },
        { name: 'leftOutWax', value: (v, r) => (v.G * r.all) / r.Md - 1 },
        { name: 'gaveWaterRatio', value: (v, r) => (v.w * v.G) / 100 },
        { name: 'leftOutOne', value: (v, r) => (v.G * r.V) / r.Md },
        { name: 'subtractedWaterPercent', value: (v, r) => (v.G * r.V) / (v.M * (1 - v.w / 100)) - 1 },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `The waxed lump pushes aside ${v.Mw} − ${v.Mi} = ${g(r.all)} g of water, so its volume is ${g(r.all)} cm³.`,
    `Wax: (${v.Mw} − ${v.M})/${v.s} = ${g(r.wax)} cm³. Soil: ${g(r.all)} − ${g(r.wax)} = ${say(r.V)} cm³.`,
    `Dry mass: ${v.M}/${g(1 + v.w / 100)} = ${g(r.Md)} g. Dry unit weight: 9.81(${g(r.Md)})/${g(r.V)} = ${say(r.y)} kN/m³.`,
    `Volume of the solids: ${g(r.Md)}/${v.G} = ${g(r.Md / v.G)} cm³. Void ratio: (${g(r.V)} − ${g(r.Md / v.G)})/${g(r.Md / v.G)} = ${say(r.e)}.`,
  ],

  refs: ['Soil mechanics: density of a sample by the wax method, phase relations'],

  // Hand-solved: 370 − 27/0.9 = 340; 9.81(500)/340 = 14.4; 2.72(340)/500 − 1 = 0.850.
  reference_instance: { vars: { M: 600, Mw: 627, Mi: 257, s: 0.9, w: 20, G: 2.72 }, answers: ['340', '14.4', '0.850'] },

  status: 'verified',
  bank_version: null,
};
