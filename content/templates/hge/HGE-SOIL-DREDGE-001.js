// HGE-SOIL-DREDGE-001 — fill pumped as a mix of sand and water: dry sand in the mix, hours of pumping, water that runs off.
// Situation. Original scenario and wording (ROADMAP §3).
import { dredgedFill } from '../../../js/models/dredgedFill.js';
import { figDredge } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-DREDGE-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Fill pumped as a mix of sand and water: dry sand in the mix, hours of pumping, water that runs off',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    r: { min: 1.1, max: 1.35, step: 0.01, unit: 't/m³' },
    G: { min: 2.64, max: 2.7, step: 0.01, unit: '' },
    d: { min: 1.4, max: 1.6, step: 0.05, unit: 't/m³' },
    V: { min: 4000, max: 30000, step: 1000, unit: 'm³' },
    q: { min: 300, max: 1500, step: 50, unit: 'm³/h' },
  },
  constraints: [
    { rule: 'days of pumping', test: (v) => { let r; try { r = dredgedFill(v); } catch { return false; } return r.t >= 20 && r.t <= 400; } },
  ],

  stem: 'Sand from a river bed is pumped through a pipe to a site as a mix of sand and fresh water. The mix has a density of {r} t/m³, and the specific gravity of the grains is {G}. The pump moves {q:comma} m³ of the mix each hour. On the site the sand settles to a dry density of {d} t/m³. The voids of the fill stay full of water, and the rest of the water runs off. No sand is lost.',

  figure: figDredge,
  model: dredgedFill,
  live: null,

  items: [
    {
      ask: 'How much dry sand is in 1 m³ of the mix?',
      pick: 's', unit: 'kg', sig: 3,
      distractors: [
        { name: 'buoyancyLeftOut', value: (v, r) => 1000 * (v.r - 1) },
        { name: 'mixOverGravity', value: (v, r) => (1000 * v.r) / v.G },
        { name: 'gravityTwice', value: (v, r) => 1000 * (v.r - 1) * v.G },
        { name: 'grainsAsVolume', value: (v, r) => (1000 * (v.r - 1)) / (v.G - 1) },
        { name: 'ofTheMix', value: (v, r) => (1000 * (v.r - 1) * v.G) / ((v.G - 1) * v.r) },
        { name: 'half', value: (v, r) => r.s / 2 },
        { name: 'doubleSand', value: (v, r) => 1.5 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'How long must the pump run for a fill of {V:comma} m³?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'fillVolumeOnly', value: (v, r) => v.V / v.q },
        { name: 'noBuoyancy', value: (v, r) => (v.V * v.d) / (v.q * (v.r - 1)) },
        { name: 'grainDensity', value: (v, r) => (1000 * v.V * v.G) / (v.q * r.s) },
        { name: 'dryLeftOut', value: (v, r) => (1000 * v.V) / (v.q * r.s) },
        { name: 'mixDensity', value: (v, r) => (v.V * v.d) / (v.q * v.r) },
        { name: 'half', value: (v, r) => r.t / 2 },
        { name: 'double', value: (v, r) => 2 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'How much water runs off?',
      pick: 'w', unit: 'thousand m³', sig: 3,
      distractors: [
        { name: 'fillLeftOut', value: (v, r) => r.m / 1000 },
        { name: 'allWater', value: (v, r) => (r.m - (v.V * v.d) / v.G) / 1000 },
        { name: 'fillAdded', value: (v, r) => (r.m + v.V) / 1000 },
        { name: 'grainsAsFill', value: (v, r) => (r.m - v.V * v.d) / 1000 },
        { name: 'half', value: (v, r) => r.w / 2 },
        { name: 'waterInMixOnly', value: (v, r) => (r.m * (1 - (v.r - 1))) / 1000 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
  ],

  solution: (v, r) => [
    `Let s be the dry sand in 1 m³. The grains fill s/${v.G}, and water fills the rest: s + 1 − s/${v.G} = ${v.r}, so s = (${v.r} − 1)(${v.G})/(${v.G} − 1) = ${g(r.s / 1000)} t = ${say(r.s)} kg.`,
    `The fill needs ${v.V.toLocaleString('en-US')}(${v.d}) = ${Math.round(v.V * v.d).toLocaleString('en-US')} t of dry sand. This is in ${Math.round(v.V * v.d).toLocaleString('en-US')}/${g(r.s / 1000)} = ${Math.round(r.m).toLocaleString('en-US')} m³ of the mix. Time: ${Math.round(r.m).toLocaleString('en-US')}/${v.q} = ${say(r.t)} h.`,
    `The mix brings ${Math.round(r.m).toLocaleString('en-US')} m³ of grains and water. The fill with its full voids keeps ${v.V.toLocaleString('en-US')} m³ of this. The rest runs off: ${Math.round(r.m - v.V).toLocaleString('en-US')} m³ = ${say(r.w)} thousand m³. The water needs a basin where the fine grains can settle before it goes back to the river.`,
  ],

  refs: ['Soil mechanics: phase relations'],

  // Hand-solved: 200(2.7)/1.7 = 317.647; 15 000/0.317647 = 47 222.2; /500 = 94.444; less 10 000.
  reference_instance: { vars: { r: 1.2, G: 2.7, d: 1.5, V: 10000, q: 500 }, answers: ['318', '94.4', '37.2'] },

  status: 'verified',
  bank_version: null,
};
