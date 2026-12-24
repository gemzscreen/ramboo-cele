// HGE-BEAR-TWOLAYERS-001 — footing on sand above weaker clay: pressure on the clay, safety of the clay, load for a safety of 3.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandOverClay } from '../../../js/models/sandOverClay.js';
import { figTwoLayers } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-TWOLAYERS-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.shallow-foundations',
  archetype: 'Footing on sand above weaker clay: pressure on the clay, safety of the clay, load for a safety of 3',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 400, max: 1600, step: 50, unit: 'kN' },
    B: { min: 1.6, max: 3, step: 0.2, unit: 'm' },
    z: { min: 1.2, max: 3, step: 0.2, unit: 'm' },
    su: { min: 18, max: 40, step: 1, unit: 'kPa' },
    F0: { min: 3, max: 3, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the clay has a safety of 1.6 to 4.5, not close to 3', test: (v) => { let r; try { r = sandOverClay(v); } catch { return false; } return r.F >= 1.6 && r.F <= 4.5 && Math.abs(r.F - 3) >= 0.25; } },
  ],

  stem: 'A square footing, {B} m by {B} m, stands in dense sand and brings a net load of {Q} kN to the soil at its base. A thick layer of weaker clay, with an undrained strength s<sub>u</sub> of {su} kPa, lies {z} m below its base. The sand itself is strong enough. Check the clay: let the load spread through the sand at 2 vertical to 1 horizontal, and treat the area that it covers on top of the clay as a footing there, with a net ultimate capacity of 6.17s<sub>u</sub>. Leave out any added strength from the depth of the clay below the ground.',

  figure: figTwoLayers,
  model: sandOverClay,
  live: null,

  items: [
    {
      ask: 'Determine the added pressure on top of the clay.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noSpread', value: (v, r) => v.Q / (v.B * v.B) },
        { name: 'spreadOneSide', value: (v, r) => v.Q / (v.B + v.z / 2) ** 2 },
        { name: 'spreadTwice', value: (v, r) => v.Q / (v.B + 2 * v.z) ** 2 },
        { name: 'spreadOneWay', value: (v, r) => v.Q / (v.B * (v.B + v.z)) },
        { name: 'usedDepthOnly', value: (v, r) => v.Q / (v.z * v.z) },
        { name: 'addedArea', value: (v, r) => v.Q / (v.B * v.B + v.z * v.z) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the factor of safety of the clay against a bearing failure.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'usedStrip', value: (v, r) => (5.14 * v.su) / r.p },
        { name: 'noSpread', value: (v, r) => (r.qc * v.B * v.B) / v.Q },
        { name: 'usedStrengthOnly', value: (v, r) => (3 * v.su) / r.p },
        { name: 'usedNine', value: (v, r) => (9 * v.su) / r.p },
        { name: 'spreadOneSide', value: (v, r) => (r.qc * (v.B + v.z / 2) ** 2) / v.Q },
        { name: 'spreadTwice', value: (v, r) => (r.qc * (v.B + 2 * v.z) ** 2) / v.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What net load gives a factor of safety of {F0} in the clay?',
      pick: 'Qm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSafety', value: (v, r) => v.F0 * r.Qm },
        { name: 'noSpread', value: (v, r) => (r.qc * v.B * v.B) / v.F0 },
        { name: 'usedStrip', value: (v, r) => (5.14 * r.Qm) / 6.17 },
        { name: 'dividedLoad', value: (v, r) => v.Q / v.F0 },
        { name: 'usedTwo', value: (v, r) => (v.F0 * r.Qm) / 2 },
        { name: 'usedNine', value: (v, r) => (9 * r.Qm) / 6.17 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qm) >= 0.03 * r.Qm,
    },
  ],

  solution: (v, r) => [
    `On top of the clay the load covers a square of ${v.B} + ${v.z} = ${g(v.B + v.z)} m. p = ${v.Q}/${g(v.B + v.z)}² = ${say(r.p)} kPa.`,
    `The clay can take 6.17(${v.su}) = ${g(r.qc)} kPa. FS = ${g(r.qc)}/${g(r.p)} = ${say(r.F)}.`,
    `Q = ${g(r.qc)}(${g(r.A)})/${v.F0} = ${say(r.Qm)} kN. The present load of ${v.Q} kN is ${r.F < 3 ? 'above this, so the clay does not have the wanted safety' : 'below this'}. The settlement of the clay must be checked too, and it often decides.`,
  ],

  refs: ['Bearing capacity: strong layer over a weak layer, 2:1 method'],

  // Hand-solved: 50; 3.70; 987.
  reference_instance: { vars: { Q: 800, B: 2, z: 2, su: 30, F0: 3 }, answers: ['50.0', '3.70', '987'] },

  status: 'verified',
  bank_version: null,
};
