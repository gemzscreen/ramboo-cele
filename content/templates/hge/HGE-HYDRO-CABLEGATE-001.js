// HGE-HYDRO-CABLEGATE-001 — gate held by a sloping cable: water force, tension, greatest depth for the cable.
// Situation. Original scenario and wording (ROADMAP §3).
import { cableHeldGate } from '../../../js/models/cableHeldGate.js';
import { figCableGate } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-CABLEGATE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Gate held by a sloping cable: water force, tension, greatest depth for the cable',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    h: { min: 3, max: 5, step: 0.5, unit: 'm' },
    y: { min: 2, max: 4.5, step: 0.1, unit: 'm' },
    t: { min: 20, max: 50, step: 5, unit: '°' },
    S: { min: 40, max: 200, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the water stays below the top edge', test: (v) => v.y <= v.h - 0.3 },
    { rule: 'the cable is strong enough, and the greatest depth is on the gate', test: (v) => { let r; try { r = cableHeldGate(v); } catch { return false; } return r.T <= 0.85 * v.S && r.Y <= v.h - 0.05; } },
  ],

  stem: 'An upright gate {b} m wide and {h} m high closes a flood opening. It turns on a hinge along its foot. The river side has fresh water {y} m deep, and the other side is dry. A cable from the middle of the top edge runs back over the river at {t}° above the horizontal and keeps the gate upright. Neglect friction in the hinge.',

  figure: figCableGate,
  model: cableHeldGate,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeHeight', value: (v, r) => (9.81 * v.b * v.h * v.h) / 2 },
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'gateArea', value: (v, r) => (9.81 * v.b * v.h * v.y) / 2 },
        { name: 'third', value: (v, r) => (2 * r.F) / 3 },
        { name: 'widthLeftOut', value: (v, r) => r.F / v.b },
        { name: 'halfAgain', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the tension in the cable.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelCable', value: (v, r) => r.T * r.c },
        { name: 'waterArm', value: (v, r) => r.F / (3 * r.c) },
        { name: 'halfDepth', value: (v, r) => 1.5 * r.T },
        { name: 'twoThirds', value: (v, r) => 2 * r.T },
        { name: 'sine', value: (v, r) => (r.T * r.c) / Math.sqrt(1 - r.c * r.c) },
        { name: 'multiplied', value: (v, r) => r.T * r.c * r.c },
        { name: 'gateThird', value: (v, r) => r.F / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'The cable can carry {S} kN safely. How deep may the water become?',
      pick: 'Y', unit: 'm', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => (v.y * v.S) / r.T },
        { name: 'squareRule', value: (v, r) => v.y * Math.sqrt(v.S / r.T) },
        { name: 'levelCable', value: (v, r) => r.Y / Math.cbrt(r.c) },
        { name: 'halfDepth', value: (v, r) => r.Y * Math.cbrt(2 / 3) },
        { name: 'twoThirds', value: (v, r) => r.Y / Math.cbrt(2) },
        { name: 'fullForce', value: (v, r) => Math.sqrt((2 * v.S) / (9.81 * v.b)) },
        { name: 'meanDepth', value: (v, r) => (v.y + r.Y) / 2 },
        { name: 'threeQuarters', value: (v, r) => 0.75 * v.h },
        { name: 'sameDepth', value: (v, r) => v.y },
      ],
      valid: (x, v, r) => x > 0 && x < v.h && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
  ],

  solution: (v, r) => [
    `The pressure grows from zero to 9.81(${v.y}) = ${g(9.81 * v.y)} kPa. F = ½(${g(9.81 * v.y)})(${v.y})(${v.b}) = ${say(r.F)} kN.`,
    `F acts one third of the depth above the hinge, ${g(v.y / 3)} m. Only the level part of the tension has a moment about the hinge, because the cable is fastened straight above the hinge: T cos ${v.t}° (${v.h}) = ${g(r.F)}(${g(v.y / 3)}), so T = ${g(r.M)}/[${v.h}(${g(r.c)})] = ${say(r.T)} kN.`,
    `The moment of the water is 9.81by³/6, so it grows with the third power of the depth. 9.81(${v.b})y³/6 = ${v.S}(${g(r.c)})(${v.h}) gives y³ = ${g(r.Y ** 3)}, y = ${say(r.Y)} m. The top edge is at ${v.h} m, so the water is still below it.`,
  ],

  refs: ['Hydrostatics: force on a plane surface, moments about a hinge'],

  // Hand-solved: 2 m by 4 m, 3 m, 30 degrees, 50 kN: 88.29; 88.29/(4 x 0.866025) = 25.4871; y^3 = 6(4)(0.866025)(50)/19.62 = 52.968: 3.7556.
  reference_instance: { vars: { b: 2, h: 4, y: 3, t: 30, S: 50 }, answers: ['88.3', '25.5', '3.76'] },

  status: 'verified',
  bank_version: null,
};
