// MSTE-QS-PLASTER-001 — bags of cement to plaster both faces of a wall.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { plasterCement } from '../../../js/models/plasterCement.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PLASTER-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Bags of cement to plaster both faces of a wall',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 12, max: 40, step: 1, unit: 'm' },
    H: { min: 2.6, max: 3.6, step: 0.1, unit: 'm' },
    Ao: { min: 3, max: 12, step: 0.5, unit: 'm²' },
    t: { min: 12, max: 20, step: 1, unit: 'mm' },
    q: { min: 9, max: 14.5, step: 0.5, unit: 'bags/m³' },
    w: { min: 5, max: 15, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the openings are at most 15% of the wall', test: (v) => v.Ao <= 0.15 * v.L * v.H },
  ],

  stem: 'A masonry wall {L} m long and {H} m high has openings with a total area of {Ao} m². Both faces get plaster {t} mm thick. A cubic meter of mortar takes {q} bags of cement. Allow {w}% for waste. Neglect the plaster on the edges of the openings.',

  figure: null,
  model: plasterCement,
  live: null,

  items: [
    {
      ask: 'Determine the cement needed, in bags, before it is rounded up.',
      pick: 'bags', unit: 'bags', sig: 3,
      distractors: [
        { name: 'usedOneFace', value: (v, r) => r.bags / 2 },
        { name: 'leftOutWaste', value: (v, r) => r.bags / (1 + v.w / 100) },
        { name: 'leftOutOpenings', value: (v, r) => (2 * v.L * v.H * v.t * v.q * (1 + v.w / 100)) / 1000 },
        { name: 'subtractedWaste', value: (v, r) => (r.bags * (1 - v.w / 100)) / (1 + v.w / 100) },
        { name: 'tookOpeningsOnce', value: (v, r) => ((2 * v.L * v.H - v.Ao) * v.t * v.q * (1 + v.w / 100)) / 1000 },
        { name: 'usedOneFaceNoWaste', value: (v, r) => r.bags / 2 / (1 + v.w / 100) },
        { name: 'addedOpenings', value: (v, r) => (2 * (v.L * v.H + v.Ao) * v.t * v.q * (1 + v.w / 100)) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area of both faces: 2[${v.L}(${v.H}) − ${v.Ao}] = ${g(r.A)} m².`,
    `Mortar with waste: ${g(r.A)}(${v.t / 1000})(${g(1 + v.w / 100)}) = ${g(r.V)} m³.`,
    `Cement: ${g(r.V)}(${v.q}) = ${say(r.bags)} bags. The order is ${Math.ceil(r.bags - 1e-9)} bags.`,
  ],

  refs: ['Quantity surveying: plaster on masonry'],

  // Hand-solved: 110(0.016)(1.05) = 1.848; × 12 = 22.2.
  reference_instance: { vars: { L: 20, H: 3, Ao: 5, t: 16, q: 12, w: 5 }, answers: ['22.2'] },

  status: 'verified',
  bank_version: null,
};
