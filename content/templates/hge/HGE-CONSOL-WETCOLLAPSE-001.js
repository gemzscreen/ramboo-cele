// HGE-CONSOL-WETCOLLAPSE-001 — dry silt that collapses when it gets wet: collapse in the test, settlement of a layer, depth to replace.
// Situation. Original scenario and wording (ROADMAP §3).
import { wetCollapse } from '../../../js/models/wetCollapse.js';
import { figWetCollapse } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-WETCOLLAPSE-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Dry silt that collapses when it gets wet: collapse in the test, settlement of a layer, depth to replace',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 18, max: 25, step: 1, unit: 'mm' },
    a: { min: 0.2, max: 0.9, step: 0.05, unit: 'mm' },
    b: { min: 0.8, max: 2.6, step: 0.05, unit: 'mm' },
    H: { min: 3, max: 9, step: 0.5, unit: 'm' },
    S: { min: 25, max: 75, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the silt collapses', test: (v) => { let r; try { r = wetCollapse(v); } catch { return false; } return r.I >= 2 && r.I <= 9; } },
    { rule: 'water does more than the load', test: (v) => v.b >= 2 * v.a },
    { rule: 'a depth that can be dug', test: (v) => { let r; try { r = wetCollapse(v); } catch { return false; } return r.x >= 0.25 * v.H && r.x <= 4.5; } },
  ],

  stem: 'A dry silt stands firm until it gets wet. A sample {h} mm high is loaded in a ring, still dry, to the pressure that the footings will give. It becomes {a} mm shorter. Then water is let in under the same pressure, and in the end the sample is {b} mm shorter than at the start. Take the collapse as the shortening from the water alone, divided by the height at the start.',

  figure: figWetCollapse,
  model: wetCollapse,
  live: null,

  items: [
    {
      ask: 'What is the collapse of the silt?',
      pick: 'I', unit: '%', sig: 3,
      distractors: [
        { name: 'withTheLoad', value: (v, r) => (100 * v.b) / v.h },
        { name: 'loadOnly', value: (v, r) => (100 * v.a) / v.h },
        { name: 'sum', value: (v, r) => (100 * (v.a + v.b)) / v.h },
        { name: 'ofTheEnd', value: (v, r) => (100 * (v.b - v.a)) / (v.h - v.b) },
        { name: 'ofTheTotal', value: (v, r) => (10 * (v.b - v.a)) / v.b },
        { name: 'half', value: (v, r) => r.I / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.03 * r.I,
    },
    {
      ask: 'Below the footings the silt is {H} m thick. A water pipe breaks and wets all of it, and the pressure in the whole layer is about that of the test. How much do the footings settle because of the water?',
      pick: 'D', unit: 'mm', sig: 3,
      distractors: [
        { name: 'withTheLoad', value: (v, r) => (1000 * v.H * v.b) / v.h },
        { name: 'loadOnly', value: (v, r) => (1000 * v.H * v.a) / v.h },
        { name: 'sum', value: (v, r) => (1000 * v.H * (v.a + v.b)) / v.h },
        { name: 'halfLayer', value: (v, r) => r.D / 2 },
        { name: 'fromTheEnd', value: (v, r) => (1000 * v.H * (v.b - v.a)) / (v.h - v.b) },
        { name: 'twoWays', value: (v, r) => 1.5 * r.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'The building can take a settlement of only {S} mm from the water. What thickness of the silt must be dug out and replaced with well compacted soil that does not collapse?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftInPlace', value: (v, r) => v.S / (10 * r.I) },
        { name: 'withTheLoad', value: (v, r) => v.H - (v.S * v.h) / (1000 * v.b) },
        { name: 'loadOnly', value: (v, r) => v.H - (v.S * v.h) / (1000 * v.a) },
        { name: 'wholeLayer', value: (v, r) => v.H },
        { name: 'halfSettlement', value: (v, r) => v.H - v.S / (20 * r.I) },
        { name: 'doubleSettlement', value: (v, r) => v.H - v.S / (5 * r.I) },
        { name: 'halfLayer', value: (v, r) => v.H / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The water alone makes the sample ${v.b} − ${v.a} = ${g(v.b - v.a)} mm shorter. Collapse = ${g(v.b - v.a)}/${v.h} = ${g(r.I / 100)} = ${say(r.I)}%.`,
    `Each metre of silt shortens by the same share: ${g(r.I / 100)}(${v.H})(1000) = ${say(r.D)} mm. The settlement from the load alone comes while the building goes up, but the collapse can come in a few hours.`,
    `A thickness of ${v.S}/[1000(${g(r.I / 100)})] = ${g(v.S / (10 * r.I))} m may stay. Dig out ${v.H} − ${g(v.S / (10 * r.I))} = ${say(r.x)} m. Another way is to wet the silt and load it before the building starts, so that it collapses early.`,
  ],

  refs: ['Settlement: collapse of dry silt on wetting'],

  // Hand-solved: 0.95/20 = 4.75%; 0.0475(5500) = 261.25; 50/47.5 = 1.052632 m stays, 4.447368.
  reference_instance: { vars: { h: 20, a: 0.4, b: 1.35, H: 5.5, S: 50 }, answers: ['4.75', '261', '4.45'] },

  status: 'verified',
  bank_version: null,
};
