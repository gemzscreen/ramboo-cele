// HGE-COMP-LAYER-001 — layer of fill from trucks: loose thickness, distance between the loads, water for a load.
// Situation. Original scenario and wording (ROADMAP §3).
import { fillLayer } from '../../../js/models/fillLayer.js';
import { figFillTrucks } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-LAYER-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.field-compaction',
  archetype: 'Layer of fill from trucks: loose thickness, distance between the loads, water for a load',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 150, max: 250, step: 10, unit: 'mm' },
    gm: { min: 17, max: 20, step: 0.1, unit: 'kN/m³' },
    gl: { min: 12.5, max: 14.5, step: 0.1, unit: 'kN/m³' },
    R: { min: 95, max: 95, step: 1, unit: '%' },
    w: { min: 3, max: 5, step: 0.5, unit: 'm' },
    V: { min: 6, max: 14, step: 1, unit: 'm³' },
    w1: { min: 5, max: 9, step: 1, unit: '%' },
    w2: { min: 11, max: 15, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the loads stand 4 to 16 m apart', test: (v) => { let r; try { r = fillLayer(v); } catch { return false; } return r.s >= 4 && r.s <= 16; } },
  ],

  stem: 'A road fill is built in layers that are {t} mm thick after rolling. The laboratory found a maximum dry unit weight of {gm} kN/m³, and the specifications ask for {R}% of it. The soil arrives loose with a dry unit weight of {gl} kN/m³, and it is spread just as loose. Each truck brings {V} m³ of loose soil. The loads are dumped in one row and spread over a strip {w} m wide.',

  figure: figFillTrucks,
  model: fillLayer,
  live: null,

  items: [
    {
      ask: 'How thick must the loose layer be before rolling?',
      pick: 'tl', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedWholeLaboratory', value: (v, r) => (v.t * v.gm) / v.gl },
        { name: 'inverted', value: (v, r) => (v.t * v.gl) / r.gd },
        { name: 'sameThickness', value: (v, r) => v.t },
        { name: 'dividedByCompaction', value: (v, r) => (v.t * v.gm * 100) / (v.R * v.gl) },
        { name: 'leftOutUnitWeights', value: (v, r) => (v.t * 100) / v.R },
        { name: 'addedDifference', value: (v, r) => v.t * (1 + (v.gm - v.gl) / v.gm) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tl) >= 0.03 * r.tl,
    },
    {
      ask: 'How far apart must the loads be along the strip?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedRolledLayer', value: (v, r) => (1000 * v.V) / (v.w * v.t) },
        { name: 'shrunkTwice', value: (v, r) => (r.s * v.t) / r.tl },
        { name: 'perSide', value: (v, r) => r.s / 2 },
        { name: 'leftOutSpread', value: (v, r) => v.V / v.w },
        { name: 'usedSquare', value: (v, r) => Math.sqrt((1000 * v.V) / r.tl) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'The soil has a water content of {w1}% and should have {w2}% for rolling. How many liters of water does a truckload need? Water weighs 9.81 kN/m³.',
      pick: 'L', unit: 'L', sig: 3,
      distractors: [
        { name: 'fromDry', value: (v, r) => (v.w2 * r.Wd * 10) / 9.81 },
        { name: 'usedVolume', value: (v, r) => (v.w2 - v.w1) * v.V * 10 },
        { name: 'usedRolledUnitWeight', value: (v, r) => ((v.w2 - v.w1) * r.gd * v.V * 10) / 9.81 },
        { name: 'nowInside', value: (v, r) => (v.w1 * r.Wd * 10) / 9.81 },
        { name: 'leftOutGravity', value: (v, r) => (v.w2 - v.w1) * r.Wd * 10 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Required dry unit weight: ${v.R / 100}(${v.gm}) = ${g(r.gd)} kN/m³. The dry soil stays the same while the layer is pressed: ${v.t}(${g(r.gd)})/${v.gl} = ${say(r.tl)} mm.`,
    `A load of ${v.V} m³ covers ${v.w} m by s at this loose thickness: s = ${v.V}/[${v.w}(${g(r.tl / 1000)})] = ${say(r.s)} m.`,
    `A load holds ${v.gl}(${v.V}) = ${g(r.Wd)} kN of dry soil. It needs ${g((v.w2 - v.w1) / 100)}(${g(r.Wd)}) = ${g(((v.w2 - v.w1) * r.Wd) / 100)} kN more water, or ${say(r.L)} liters. Add a little more on a hot day.`,
  ],

  refs: ['Compaction in the field: layers, moisture control'],

  // Hand-solved: 251; 9.96; 571.
  reference_instance: { vars: { t: 200, gm: 18.5, gl: 14, R: 95, w: 4, V: 10, w1: 8, w2: 12 }, answers: ['251', '9.96', '571'] },

  status: 'verified',
  bank_version: null,
};
