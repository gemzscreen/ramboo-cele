// MSTE-CALC-BARGESPEED-001 — speed of a tugboat that makes a trip cheapest.
// Single item. Original scenario and wording (ROADMAP §3).
import { bargeSpeed } from '../../../js/models/bargeSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-BARGESPEED-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Speed of a tugboat that makes a trip cheapest',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1500, max: 8000, step: 100, unit: '₱/h' },
    b: { min: 0.6, max: 3, step: 0.1, unit: '₱/h' },
  },
  constraints: [
    { rule: 'the fuel factor is not 1', test: (v) => v.b !== 1 },
    { rule: 'a common speed', test: (v) => { let r; try { r = bargeSpeed(v); } catch { return false; } return r.v >= 7 && r.v <= 18; } },
  ],

  stem: 'A tugboat pulls a barge with sand along the coast. The wages and the rent cost {a} pesos for each hour of the trip. The fuel costs {b}v³ pesos an hour, where v is the speed in km/h. There is no current.',

  figure: null,
  model: bargeSpeed,
  live: null,

  items: [
    {
      ask: 'At what speed is the cost of the whole trip the lowest?',
      pick: 'v', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'noTwo', value: (v, r) => Math.cbrt(v.a / v.b) },
        { name: 'thirdDerivative', value: (v, r) => Math.cbrt(v.a / (3 * v.b)) },
        { name: 'equalPerHour', value: (v, r) => Math.cbrt((2 * v.a) / v.b) },
        { name: 'usedSquare', value: (v, r) => Math.sqrt(v.a / (2 * v.b)) },
        { name: 'fuelNotPerKm', value: (v, r) => (v.a / (3 * v.b)) ** 0.25 },
        { name: 'rootOfTopOnly', value: (v, r) => Math.cbrt(v.a) / (2 * v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `One kilometer takes 1/v hours, so it costs C = (${v.a} + ${v.b}v³)/v = ${v.a}/v + ${v.b}v² pesos.`,
    `dC/dv = −${v.a}/v² + 2(${v.b})v = 0, so v³ = ${v.a}/[2(${v.b})] = ${g(v.a / (2 * v.b))}.`,
    `v = ${say(r.v)} km/h, for any length of the trip. A slower boat saves fuel but pays the crew for more hours.`,
  ],

  refs: ['Calculus: minimum of a function'],

  // Hand-solved: 4000/(2 x 1.2) = 1666.67; cube root 11.856.
  reference_instance: { vars: { a: 4000, b: 1.2 }, answers: ['11.9'] },

  status: 'verified',
  bank_version: null,
};
