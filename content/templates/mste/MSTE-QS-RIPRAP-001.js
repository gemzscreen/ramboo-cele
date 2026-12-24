// MSTE-QS-RIPRAP-001 — river bank covered with boulders: mass of the stone to order.
// Single item. Original scenario and wording (ROADMAP §3).
import { stoneBlanket } from '../../../js/models/stoneBlanket.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-RIPRAP-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'River bank covered with boulders: mass of the stone to order',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 40, max: 200, step: 10, unit: 'm' },
    H: { min: 2, max: 5, step: 0.5, unit: 'm' },
    t: { min: 0.4, max: 0.9, step: 0.1, unit: 'm' },
    z: { min: 1.5, max: 2.5, step: 0.5, unit: '' },
    n: { min: 35, max: 45, step: 5, unit: '%' },
    G: { min: 2.6, max: 2.7, step: 0.05, unit: '' },
  },
  constraints: [
  ],

  stem: 'A river bank {L} m long and {H} m high has a slope of {z} horizontal to 1 vertical. It is covered from bottom to top with a layer of loose boulders. The layer is {t} m thick, measured square to the slope, and {n}% of its volume is empty space. The stone has a specific gravity of {G}, and water has a mass of 1 t/m³. Leave out the ends and the foot of the layer.',

  figure: null,
  model: stoneBlanket,
  live: null,

  items: [
    {
      ask: 'How many tonnes of stone are needed?',
      pick: 'W', unit: 't', sig: 3,
      distractors: [
        { name: 'leftOutVoids', value: (v, r) => (100 * r.W) / (100 - v.n) },
        { name: 'heightOnly', value: (v, r) => (r.W * v.H) / r.l },
        { name: 'levelLength', value: (v, r) => (r.W * v.H * v.z) / r.l },
        { name: 'voidsOnly', value: (v, r) => (r.W * v.n) / (100 - v.n) },
        { name: 'volumeOnly', value: (v, r) => r.V },
        { name: 'withoutGravity', value: (v, r) => r.W / v.G },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `Length on the slope: ${v.H}√(1 + ${v.z}²) = ${g(r.l)} m.`,
    `Layer: ${v.L}(${g(r.l)})(${v.t}) = ${g(r.V)} m³, of which ${g(r.V * (1 - v.n / 100))} m³ is solid stone.`,
    `${g(r.V * (1 - v.n / 100))}(${v.G}) = ${say(r.W)} t. The trucks are counted by mass, but the crew lays the layer by volume, so both numbers go into the order.`,
  ],

  refs: ['Quantity surveying: volume and mass of stone'],

  // Hand-solved: 390.
  reference_instance: { vars: { L: 100, H: 3, t: 0.5, z: 2, n: 40, G: 2.6 }, answers: ['523'] },

  status: 'verified',
  bank_version: null,
};
