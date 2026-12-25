// MSTE-QS-OWNSOIL-001 — sloping lot made level with its own soil: volume to dig when the fill shrinks.
// Single item. Original scenario and wording (ROADMAP §3).
import { levelledLot } from '../../../js/models/levelledLot.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-OWNSOIL-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Sloping lot made level with its own soil: volume to dig when the fill shrinks',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 20, max: 60, step: 2, unit: 'm' },
    B: { min: 10, max: 40, step: 2, unit: 'm' },
    D: { min: 1, max: 4, step: 0.1, unit: 'm' },
    s: { min: 0.78, max: 0.92, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'a gentle slope', test: (v) => v.D <= 0.12 * v.L },
  ],

  stem: 'A lot is {L} m long and {B} m wide. Its ground falls evenly by {D} m along its length. It will be made level with its own soil: the high part is cut, and the low part is filled. One cubic meter dug from the ground gives only {s} m³ of compacted fill. No soil is brought in or taken away.',

  figure: null,
  model: levelledLot,
  live: null,

  items: [
    {
      ask: 'What volume must be dug?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'noShrinkage', value: (v, r) => (v.L * v.B * v.D) / 8 },
        { name: 'fillVolume', value: (v, r) => v.s * r.V },
        { name: 'shareNotRooted', value: (v, r) => (v.L * v.B * v.D) / (2 * (1 + v.s) ** 2) },
        { name: 'wrongWay', value: (v, r) => (v.L * v.B * v.D * v.s) / (2 * (1 + Math.sqrt(v.s)) ** 2) },
        { name: 'wholeWedge', value: (v, r) => (v.L * v.B * v.D) / 2 },
        { name: 'halfWedge', value: (v, r) => (v.L * v.B * v.D) / 4 },
        { name: 'shrinkageOnTop', value: (v, r) => (v.L * v.B * v.D) / (8 * v.s) },
        { name: 'half', value: (v, r) => r.V / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Let the cut be x deep at the high end. The fill is then ${v.D} − x deep at the low end. Both parts are wedges, and their lengths go with their depths, so their volumes go with x² and (${v.D} − x)².`,
    `The soil must fit: ${v.s}x² = (${v.D} − x)², so ${v.D} − x = ${g(Math.sqrt(v.s))}x and x = ${v.D}/${g(1 + Math.sqrt(v.s))} = ${g(r.x)} m.`,
    `The cut is ${v.L}(${g(r.x)})/${v.D} = ${g((v.L * r.x) / v.D)} m long. V = ½(${g(r.x)})(${g((v.L * r.x) / v.D)})(${v.B}) = ${say(r.V)} m³.`,
  ],

  refs: ['Quantity surveying: balance of cut and fill'],

  // Hand-solved: x = 2/1.948683 = 1.026334; 1000(1.053361)/4 = 263.340.
  reference_instance: { vars: { L: 40, B: 25, D: 2, s: 0.9 }, answers: ['263'] },

  status: 'verified',
  bank_version: null,
};
