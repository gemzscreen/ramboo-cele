// HGE-PERM-CLAYLINER-001 — clay liner of a landfill: leak in a day, years to pass it, least thickness.
// Situation. Original scenario and wording (ROADMAP §3).
import { clayLiner } from '../../../js/models/clayLiner.js';
import { figClayLiner } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-CLAYLINER-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Clay liner of a landfill: leak in a day, years to pass it, least thickness',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
    h: { min: 0.2, max: 0.6, step: 0.05, unit: 'm' },
    k: { min: 0.4, max: 1, step: 0.1, unit: '×10⁻⁹ m/s' },
    ne: { min: 0.2, max: 0.4, step: 0.05, unit: '' },
    Qm: { min: 0.5, max: 1.6, step: 0.05, unit: 'm³/day' },
  },
  constraints: [
    { rule: 'the allowed leak needs 0.4 to 2 m of clay', test: (v) => { let r; try { r = clayLiner(v); } catch { return false; } return r.tm >= 0.4 && r.tm <= 2 && Math.abs(r.tm - v.t) >= 0.08 * v.t; } },
  ],

  stem: 'The bottom of a landfill is a layer of compacted clay {t} m thick with k = {k} × 10⁻⁹ m/s. Polluted water stands {h} m deep on the clay. Under the clay there is a layer of coarse gravel that stays drained and is at atmospheric pressure. The flow through the clay is steady. One hectare is 10 000 m².',

  figure: figClayLiner,
  model: clayLiner,
  live: null,

  items: [
    {
      ask: 'How much water leaks through one hectare of the liner in a day?',
      pick: 'Q', unit: 'm³', sig: 3,
      distractors: [
        { name: 'waterOnly', value: (v, r) => (r.k1 * v.h) / v.t },
        { name: 'unitGradient', value: (v, r) => r.k1 },
        { name: 'inverted', value: (v, r) => (r.k1 * v.t) / (v.h + v.t) },
        { name: 'thicknessOverWater', value: (v, r) => (r.k1 * (v.h + v.t)) / v.h },
        { name: 'addedThicknessTwice', value: (v, r) => (r.k1 * (v.h + 2 * v.t)) / v.t },
        { name: 'headAsGradient', value: (v, r) => r.k1 * (v.h + v.t) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'The effective porosity of the clay is {ne}. How many years does the water need to pass through the liner? Use 365 days in a year.',
      pick: 'T', unit: 'years', sig: 3,
      distractors: [
        { name: 'noPorosity', value: (v, r) => r.T / v.ne },
        { name: 'unitGradient', value: (v, r) => r.T * r.i },
        { name: 'solidShare', value: (v, r) => (r.T * (1 - v.ne)) / v.ne },
        { name: 'waterOnly', value: (v, r) => (r.T * (v.h + v.t)) / v.h },
        { name: 'multipliedGradient', value: (v, r) => r.T * r.i * r.i },
        { name: 'headAsGradient', value: (v, r) => r.T / v.t },
        { name: 'voidRatio', value: (v, r) => r.T / (1 - v.ne) },
        { name: 'thicknessOverWater', value: (v, r) => (r.T * v.h) / v.t },
        { name: 'addedThicknessTwice', value: (v, r) => (r.T * r.i) / (r.i + 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What is the least thickness of the clay if not more than {Qm} m³ may leak through one hectare in a day?',
      pick: 'tm', unit: 'm', sig: 3,
      distractors: [
        { name: 'waterOnly', value: (v, r) => (r.k1 * v.h) / v.Qm },
        { name: 'proportion', value: (v, r) => (v.t * r.Q) / v.Qm },
        { name: 'headAsGradient', value: (v, r) => v.Qm / r.k1 - v.h },
        { name: 'sumInstead', value: (v, r) => (r.k1 * v.h) / (v.Qm + r.k1) },
        { name: 'withWater', value: (v, r) => r.tm + v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tm) >= 0.03 * r.tm,
    },
  ],

  solution: (v, r) => [
    `The head falls from h + t to zero through the clay, so i = (${v.h} + ${v.t})/${v.t} = ${g(r.i)}. Q = kiA = ${v.k} × 10⁻⁹(${g(r.i)})(10 000)(86 400) = ${say(r.Q)} m³.`,
    `The water moves with ki/n = ${v.k} × 10⁻⁹(${g(r.i)})/${v.ne} = ${g((v.k * r.i) / v.ne)} × 10⁻⁹ m/s. The time is ${v.t}/(${g((v.k * r.i) / v.ne)} × 10⁻⁹) = ${g((v.ne * v.t * 1e9) / (v.k * r.i) / 1e6)} × 10⁶ s = ${say(r.T)} years.`,
    `With i = 1 the leak is ${g(r.k1)} m³ in a day, whatever the thickness. The rest must come from h/t: ${v.Qm} = ${g(r.k1)}(1 + ${v.h}/t), so t = ${g(r.k1)}(${v.h})/(${v.Qm} − ${g(r.k1)}) = ${say(r.tm)} m.`,
  ],

  refs: ['Soil mechanics: Darcy flow through a liner'],

  // Hand-solved: 0.6 x 10^-9: 0.5184; i = 1.4/1 = 1.4: 0.72576; 0.3/(0.84 x 10^-9 x 31 536 000) = 11.325; 0.5184(0.4)/(0.8 - 0.5184) = 0.73636.
  reference_instance: { vars: { t: 1, h: 0.4, k: 0.6, ne: 0.3, Qm: 0.8 }, answers: ['0.726', '11.3', '0.736'] },

  status: 'verified',
  bank_version: null,
};
