// MSTE-QS-BOREDPILES-001 — concrete to order for bored piles, with extra height and a wider hole.
// Single item. Original scenario and wording (ROADMAP §3).
import { boredPileOrder } from '../../../js/models/boredPileOrder.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-BOREDPILES-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Concrete to order for bored piles, with extra height and a wider hole',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 12, max: 60, step: 2, unit: 'piles' },
    D: { min: 600, max: 1200, step: 100, unit: 'mm' },
    L: { min: 8, max: 20, step: 1, unit: 'm' },
    c: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    w: { min: 6, max: 18, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A bridge needs {n} bored piles, {D} mm in diameter and {L} m long when finished. The top of the fresh concrete is mixed with mud, so each pile is cast {c} m higher and this part is later broken off. The holes are never quite even, and the concrete fills {w}% more than the volume of a perfect round hole.',

  figure: null,
  model: boredPileOrder,
  live: null,

  items: [
    {
      ask: 'How much concrete must be ordered for all the piles?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'noExtraHeight', value: (v, r) => (r.V * v.L) / (v.L + v.c) },
        { name: 'evenHole', value: (v, r) => r.V / (1 + v.w / 100) },
        { name: 'finishedPiles', value: (v, r) => r.a * v.L * v.n },
        { name: 'widerDiameter', value: (v, r) => r.V * (1 + v.w / 100) },
        { name: 'diameterAsRadius', value: (v, r) => 4 * r.V },
        { name: 'squareHole', value: (v, r) => (4 * r.V) / Math.PI },
        { name: 'extraTwice', value: (v, r) => (r.V * (v.L + 2 * v.c)) / (v.L + v.c) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Section of a pile: π(${g(v.D / 1000)})²/4 = ${g(r.a)} m². Each is cast ${v.L} + ${v.c} = ${g(v.L + v.c)} m high.`,
    `V = ${v.n}(${g(r.a)})(${g(v.L + v.c)})(${g(1 + v.w / 100)}) = ${say(r.V)} m³. The finished piles hold only ${g(r.a * v.L * v.n)} m³, and usually only this is paid, so the rest must be in the price.`,
  ],

  refs: ['Quantity surveying: bored piles'],

  // Hand-solved: 0.5026548(16) = 8.042477; x 20 x 1.1 = 176.9345.
  reference_instance: { vars: { n: 20, D: 800, L: 15, c: 1, w: 10 }, answers: ['177'] },

  status: 'verified',
  bank_version: null,
};
