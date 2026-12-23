// MSTE-CALC-ROUTE-001 — cheapest route of a cable across a river.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { riverCable } from '../../../js/models/riverCable.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-CALC-ROUTE-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Cheapest route of a cable across a river',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w: { min: 80, max: 400, step: 20, unit: 'm' },
    L: { min: 600, max: 1200, step: 100, unit: 'm' },
    cw: { min: 4000, max: 9000, step: 500, unit: 'pesos/m' },
    cl: { min: 1500, max: 5000, step: 500, unit: 'pesos/m' },
  },
  constraints: [
    { rule: 'laying under water costs 1.2 to 3 times as much', test: (v) => v.cw >= 1.2 * v.cl && v.cw <= 3 * v.cl },
    { rule: 'the landing point is at 80% of the distance or less', test: (v) => (v.w * v.cl) / Math.sqrt(v.cw ** 2 - v.cl ** 2) <= 0.8 * v.L },
  ],

  stem: 'A power cable must connect a station on one bank of a straight river with parallel banks to a pump house at the edge of the other bank. The river is {w} m wide, and the pump house is {L} m downstream of the point straight across from the station. Laying the cable costs ₱{cw:comma} per meter under water and ₱{cl:comma} per meter along the bank. The cable runs straight under the water to a landing point, then along the bank.',

  figure: null,
  model: riverCable,
  live: null,

  items: [
    {
      ask: 'How far downstream of the point straight across from the station should the cable land, for the lowest cost?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedCostRatio', value: (v, r) => (v.w * v.cl) / v.cw },
        { name: 'gaveDistanceAlongTheBank', value: (v, r) => v.L - r.x },
        { name: 'invertedTheCosts', value: (v, r) => (v.w * v.cw) / Math.sqrt(v.cw ** 2 - v.cl ** 2) },
        { name: 'addedTheSquares', value: (v, r) => (v.w * v.cl) / Math.hypot(v.cw, v.cl) },
        { name: 'tookWidth', value: (v, r) => v.w },
      ],
    },
  ],

  solution: (v, r) => [
    `With the landing point x meters downstream: cost = ${c(v.cw)}√(${v.w}² + x²) + ${c(v.cl)}(${v.L} − x).`,
    `Set the derivative to zero: ${c(v.cw)}x/√(${v.w}² + x²) = ${c(v.cl)}.`,
    `x = ${v.w}(${c(v.cl)})/√(${c(v.cw)}² − ${c(v.cl)}²) = ${say(r.x)} m. The cost grows on both sides of this point, and it is short of the pump house, so it is the minimum.`,
  ],

  refs: ['Minimum of a function: first derivative equal to zero'],

  // Hand-solved: 300(3000)/4000 = 225.
  reference_instance: { vars: { w: 300, L: 1000, cw: 5000, cl: 3000 }, answers: ['225'] },

  status: 'verified',
  bank_version: null,
};
