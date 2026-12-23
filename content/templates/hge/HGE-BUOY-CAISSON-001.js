// HGE-BUOY-CAISSON-001 — floating concrete box: weight, draft, water let in to set it on the sea bed.
// Situation. Original scenario and wording (ROADMAP §3).
import { boxCaisson } from '../../../js/models/boxCaisson.js';
import { figBoxCaisson } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-CAISSON-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Floating concrete box: weight, draft, water let in to set it on the sea bed',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 8, max: 16, step: 1, unit: 'm' },
    B: { min: 5, max: 9, step: 0.5, unit: 'm' },
    H: { min: 4, max: 7, step: 0.5, unit: 'm' },
    t: { min: 0.25, max: 0.4, step: 0.05, unit: 'm' },
    s: { min: 0.3, max: 0.5, step: 0.05, unit: 'm' },
    g: { min: 10.05, max: 10.05, step: 0.05, unit: 'kN/m³' },
    D: { min: 2.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'it floats upright when empty (metacenter 0.2 m or more above the center of gravity)', test: (v) => { let r; try { r = boxCaisson(v); } catch { return false; } const vol = r.W / 24; const cg = (v.L * v.B * v.H * v.H / 2 - r.inside * (v.H - v.s) * (v.H + v.s) / 2) / vol; return r.d / 2 + v.B ** 2 / (12 * r.d) - cg >= 0.2; } },
    { rule: 'it is longer than wide and stands out of the water at the end', test: (v) => v.L >= 1.2 * v.B && v.H >= v.D + 0.5 },
    { rule: 'it floats clear of the bed and needs 0.4 m of water or more', test: (v) => { let r; try { r = boxCaisson(v); } catch { return false; } return v.D - r.d >= 0.4 && r.y >= 0.4 && r.d >= 1; } },
  ],

  stem: 'An open concrete box for a pier is {L} m long, {B} m wide and {H} m high on the outside. Its walls are {t} m thick and its bottom is {s} m thick. It is towed out empty and set on a level sea bed where the water is {D} m deep. Concrete weighs 24 kN/m³ and sea water weighs {g} kN/m³.',

  figure: figBoxCaisson,
  model: boxCaisson,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the box.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutBottom', value: (v, r) => r.W - 24 * r.inside * v.s },
        { name: 'usedOneWallThickness', value: (v, r) => 24 * (v.L * v.B * v.H - (v.L - v.t) * (v.B - v.t) * (v.H - v.s)) },
        { name: 'countedCornersTwice', value: (v, r) => 24 * (v.L * v.B * v.s + 2 * (v.L + v.B) * v.t * v.H) },
        { name: 'countedLid', value: (v, r) => r.W + 24 * r.inside * v.s },
        { name: 'usedWaterWeight', value: (v, r) => (r.W * v.g) / 24 },
        { name: 'leftOutEndWalls', value: (v, r) => r.W - 48 * (v.B - 2 * v.t) * v.t * (v.H - v.s) },
      ],
    },
    {
      ask: 'How deep is the box in the water while it floats empty?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookHalf', value: (v, r) => r.d / 2 },
        { name: 'usedInsideArea', value: (v, r) => r.W / (v.g * r.inside) },
        { name: 'usedConcreteWeight', value: (v, r) => r.W / (24 * v.L * v.B) },
        { name: 'gaveFreeboard', value: (v, r) => r.free },
        { name: 'leftOutBottomSlab', value: (v, r) => (r.W - 24 * r.inside * v.s) / (v.g * v.L * v.B) },
        { name: 'addedBottomSlab', value: (v, r) => r.d + v.s },
      ],
      valid: (x) => x > 0.2,
    },
    {
      ask: 'Sea water is let into the box. How deep must the water inside be when the box just touches the sea bed?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedOutsideArea', value: (v, r) => r.need / (v.g * v.L * v.B) },
        { name: 'gaveExtraDraft', value: (v, r) => v.D - r.d },
        { name: 'measuredFromOutsideBottom', value: (v, r) => r.y + v.s },
        { name: 'gaveDepthOfSea', value: (v, r) => v.D },
        { name: 'leftOutWeightOfBox', value: (v, r) => (v.L * v.B * v.D) / r.inside },
        { name: 'subtractedBottom', value: (v, r) => v.D - v.s },
      ],
      valid: (x, v) => x > 0.1 && x <= v.H - v.s,
    },
  ],

  solution: (v, r) => [
    `Inside: ${g(v.L - 2 * v.t)}(${g(v.B - 2 * v.t)}) = ${g(r.inside)} m². Concrete: ${v.L}(${v.B})(${v.H}) − ${g(r.inside)}(${g(v.H - v.s)}) = ${g(r.W / 24)} m³. Weight: 24(${g(r.W / 24)}) = ${say(r.W)} kN.`,
    `Afloat, the box displaces its own weight of water: ${g(r.W)} = ${v.g}(${v.L})(${v.B})d, so d = ${say(r.d)} m.`,
    `At a depth of ${v.D} m the water pushes up with ${v.g}(${v.L})(${v.B})(${v.D}) = ${g(v.g * v.L * v.B * v.D)} kN. Water needed inside: ${g(v.g * v.L * v.B * v.D)} − ${g(r.W)} = ${g(r.need)} kN.`,
    `Depth inside: ${g(r.need)}/[${v.g}(${g(r.inside)})] = ${say(r.y)} m.`,
  ],

  refs: ['Hydraulics: floating bodies, sinking a caisson with water'],

  // Hand-solved: 24(300 − 47.84 × 4.5) = 2033; 2033/(10.05 × 60) = 3.37; (2412 − 2033.3)/(10.05 × 47.84) = 0.788.
  reference_instance: { vars: { L: 10, B: 6, H: 5, t: 0.4, s: 0.5, g: 10.05, D: 4 }, answers: ['2030', '3.37', '0.788'] },

  status: 'verified',
  bank_version: null,
};
