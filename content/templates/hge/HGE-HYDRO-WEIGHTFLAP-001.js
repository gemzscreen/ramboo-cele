// HGE-HYDRO-WEIGHTFLAP-001 — sloping gate that is held shut by its own weight: push of the water, least weight, force on the seat.
// Situation. Original scenario and wording (ROADMAP §3).
import { weightFlap } from '../../../js/models/weightFlap.js';
import { figWeightFlap } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-WEIGHTFLAP-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Sloping gate that is held shut by its own weight: push of the water, least weight, force on the seat',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 1.4, max: 2.4, step: 0.1, unit: 'm' },
    b: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    t: { min: 45, max: 60, step: 5, unit: '°' },
    y: { min: 0.6, max: 1.6, step: 0.1, unit: 'm' },
    G: { min: 8, max: 45, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the water stays below the hinge', test: (v) => v.y <= 0.9 * v.L * Math.sin((v.t * Math.PI) / 180) && v.y >= 0.45 * v.L * Math.sin((v.t * Math.PI) / 180) },
    { rule: 'the gate is heavy enough, with something to spare', test: (v) => { let r; try { r = weightFlap(v); } catch { return false; } return v.G >= 1.15 * r.W && v.G <= 1.7 * r.W; } },
  ],

  stem: 'The outlet of a drain is closed by a flat gate that is {L} m long along its slope and {b} m wide. It slopes at {t}° from the horizontal and hangs from a hinge along its upper edge. Its lower edge rests on a seat. The water of the drain stands under the gate, {y} m deep above the lower edge. The gate is filled with concrete and weighs {G} kN, with its center of gravity at the middle of its length. The other side is dry. The unit weight of water is 9.81 kN/m³. Neglect friction in the hinge.',

  figure: figWeightFlap,
  model: weightFlap,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => (9.81 * v.b * v.y * v.y) / 2 },
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'byCosine', value: (v, r) => (9.81 * v.b * v.y * v.y) / (2 * Math.cos((v.t * Math.PI) / 180)) },
        { name: 'wholeLength', value: (v, r) => (9.81 * v.b * v.L * v.y) / 2 },
        { name: 'verticalPart', value: (v, r) => r.F * Math.cos((v.t * Math.PI) / 180) },
        { name: 'noWidth', value: (v, r) => r.F / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What is the least weight of the gate that keeps it shut?',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sine', value: (v, r) => (2 * r.M) / (v.L * Math.sin((v.t * Math.PI) / 180)) },
        { name: 'armFromBelow', value: (v, r) => (2 * r.F * (v.L - r.a)) / (v.L * Math.cos((v.t * Math.PI) / 180)) },
        { name: 'wholeLength', value: (v, r) => r.M / (v.L * Math.cos((v.t * Math.PI) / 180)) },
        { name: 'noSlope', value: (v, r) => (2 * r.M) / v.L },
        { name: 'forceAtSeat', value: (v, r) => (2 * r.F) / Math.cos((v.t * Math.PI) / 180) },
        { name: 'cosineTwice', value: (v, r) => r.W / Math.cos((v.t * Math.PI) / 180) },
        { name: 'noHalfPressure', value: (v, r) => 2 * r.W },
        { name: 'verticalForces', value: (v, r) => r.F * Math.cos((v.t * Math.PI) / 180) },
        { name: 'thirdOfGate', value: (v, r) => (4 * r.F) / (3 * Math.cos((v.t * Math.PI) / 180)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'With its actual weight of {G} kN, what is the force between the gate and its seat, at a right angle to the gate?',
      pick: 'S', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allSpare', value: (v, r) => v.G - r.W },
        { name: 'acrossSlope', value: (v, r) => (v.G - r.W) * Math.cos((v.t * Math.PI) / 180) },
        { name: 'half', value: (v, r) => (v.G - r.W) / 2 },
        { name: 'dry', value: (v, r) => (v.G * Math.cos((v.t * Math.PI) / 180)) / 2 },
        { name: 'forces', value: (v, r) => Math.abs(v.G * Math.cos((v.t * Math.PI) / 180) - r.F) },
        { name: 'sine', value: (v, r) => ((v.G - r.W) * Math.sin((v.t * Math.PI) / 180)) / 2 },
        { name: 'verticalPart', value: (v, r) => r.S * Math.cos((v.t * Math.PI) / 180) },
        { name: 'horizontalPart', value: (v, r) => r.S * Math.sin((v.t * Math.PI) / 180) },
        { name: 'middleOfGate', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.05 * r.S,
    },
  ],

  solution: (v, r) => [
    `The water touches ${v.y}/sin ${v.t}° = ${g(3 * (v.L - r.a))} m of the gate. F = 9.81(${v.y}/2)(${g(3 * (v.L - r.a))})(${v.b}) = ${say(r.F)} kN, at a right angle to the gate and upward.`,
    `F acts at one third of the wet length from the lower edge, ${v.L} − ${g(v.L - r.a)} = ${g(r.a)} m from the hinge. Its moment is ${g(r.M)} kN·m. The weight has the level arm (${v.L}/2)cos ${v.t}° = ${g((v.L * Math.cos((v.t * Math.PI) / 180)) / 2)} m. Least weight: ${g(r.M)}/${g((v.L * Math.cos((v.t * Math.PI) / 180)) / 2)} = ${say(r.W)} kN.`,
    `Moment left over: ${v.G}(${g((v.L * Math.cos((v.t * Math.PI) / 180)) / 2)}) − ${g(r.M)} = ${g(r.S * v.L)} kN·m. The seat has the arm ${v.L} m: S = ${say(r.S)} kN. When the water rises further, S falls to zero and the gate opens by itself.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces'],

  // Hand-solved: 2 m, 1.5 m, 60 degrees, 1.2 m, 50 kN: 12.234; 37.634; 3.0915.
  reference_instance: { vars: { L: 2, b: 1.5, t: 60, y: 1.2, G: 50 }, answers: ['12.2', '37.6', '3.09'] },

  status: 'verified',
  bank_version: null,
};
