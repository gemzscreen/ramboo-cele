// MSTE-QS-OVERLAY-001 — new asphalt layer over a rutted road: mix to order.
// Single item. Original scenario and wording (ROADMAP §3).
import { overlayOrder } from '../../../js/models/overlayOrder.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-OVERLAY-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'New asphalt layer over a rutted road: mix to order',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 1, max: 5, step: 0.1, unit: 'km' },
    W: { min: 6, max: 7.5, step: 0.1, unit: 'm' },
    t: { min: 40, max: 80, step: 5, unit: 'mm' },
    r: { min: 6, max: 18, step: 1, unit: 'mm' },
    d: { min: 2.28, max: 2.42, step: 0.01, unit: 't/m³' },
    w: { min: 3, max: 6, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'An old road {L} km long and {W} m wide gets a new asphalt layer. After compaction the new layer must be {t} mm thick above the highest points of the old surface. The ruts and low places of the old surface take another {r} mm on average over the whole area. The compacted mix has a density of {d} t/m³. Order {w}% more for waste.',

  figure: null,
  model: overlayOrder,
  live: null,

  items: [
    {
      ask: 'How many tonnes of asphalt mix must be ordered?',
      pick: 'T', unit: 't', sig: 3,
      distractors: [
        { name: 'rutsLeftOut', value: (v, r) => (r.T * v.t) / (v.t + v.r) },
        { name: 'rutsSubtracted', value: (v, r) => (r.T * (v.t - v.r)) / (v.t + v.r) },
        { name: 'volumeOnly', value: (v, r) => r.V * (1 + v.w / 100) },
        { name: 'halfRuts', value: (v, r) => (r.T * (v.t + v.r / 2)) / (v.t + v.r) },
        { name: 'wasteTwice', value: (v, r) => r.T * (1 + v.w / 100) },
        { name: 'nothingAdded', value: (v, r) => (r.A * v.t * v.d) / 1000 },
        { name: 'rutsTwice', value: (v, r) => (r.T * (v.t + 2 * v.r)) / (v.t + v.r) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.012 * r.T,
    },
  ],

  solution: (v, r) => [
    `The area is ${1000 * v.L}(${v.W}) = ${g(r.A)} m². The mean thickness is ${v.t} + ${v.r} = ${v.t + v.r} mm, so the compacted volume is ${g(r.V)} m³. The mass is ${g(r.V)}(${v.d}) = ${g(r.V * v.d)} t. With ${v.w}% more, order ${say(r.T)} t. The low places take about ${Math.round((100 * v.r) / (v.t + v.r))}% of the whole order, so the old surface must be measured before the order.`,
  ],

  refs: ['Quantity surveying: asphalt works'],

  // Hand-solved: 2 km by 6.5 m: 13 000 m^2; 62 mm: 806 m^3; 2.35: 1894.1 t; 4%: 1969.864.
  reference_instance: { vars: { L: 2, W: 6.5, t: 50, r: 12, d: 2.35, w: 4 }, answers: ['1970'] },

  status: 'verified',
  bank_version: null,
};
