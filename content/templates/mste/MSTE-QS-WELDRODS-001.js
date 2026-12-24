// MSTE-QS-WELDRODS-001 — fillet welds of a steel girder: electrodes to buy.
// Single item. Original scenario and wording (ROADMAP §3).
import { weldRods } from '../../../js/models/weldRods.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-WELDRODS-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Fillet welds of a steel girder: electrodes to buy',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w: { min: 6, max: 12, step: 1, unit: 'mm' },
    L: { min: 10, max: 60, step: 1, unit: 'm' },
    e: { min: 55, max: 75, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'The web of a steel girder is welded to a flange along a length of {L} m, with a fillet weld on both sides of the web. The welds have equal legs of {w} mm and flat faces. Only {e}% of the mass of the electrodes ends up in the weld, because of stubs, slag and spatter. Steel has a density of 7850 kg/m³.',

  figure: null,
  model: weldRods,
  live: null,

  items: [
    {
      ask: 'How many kilograms of electrodes are needed for this joint?',
      pick: 'M', unit: 'kg', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.M / 2 },
        { name: 'nothingLost', value: (v, r) => r.m },
        { name: 'timesYield', value: (v, r) => (r.m * v.e) / 100 },
        { name: 'squareSection', value: (v, r) => 2 * r.M },
        { name: 'lossForYield', value: (v, r) => (100 * r.m) / (100 - v.e) },
        { name: 'addedLoss', value: (v, r) => r.m * (2 - v.e / 100) },
        { name: 'throatForLeg', value: (v, r) => r.M * 0.707 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `One fillet has a section of ½(${v.w})² = ${g(v.w * v.w / 2)} mm². Two fillets have ${v.w * v.w} mm².`,
    `Weld metal: ${v.w * v.w} × 10<sup>−6</sup>(${v.L})(7850) = ${g(r.m)} kg.`,
    `Electrodes: ${g(r.m)}/${g(v.e / 100)} = ${say(r.M)} kg.`,
  ],

  refs: ['Quantity surveying: welding materials'],

  // Hand-solved: 15.7/0.5.
  reference_instance: { vars: { w: 8, L: 25, e: 50 }, answers: ['25.1'] },

  status: 'verified',
  bank_version: null,
};
