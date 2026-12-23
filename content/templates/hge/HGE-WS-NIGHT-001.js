// HGE-WS-NIGHT-001 — tank on a hill feeds a town: loss in the main, water level needed, pressure at night.
// Situation. Original scenario and wording (ROADMAP §3).
import { nightPressure } from '../../../js/models/nightPressure.js';
import { figNightTank } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-NIGHT-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.distribution',
  archetype: 'Tank on a hill feeds a town: loss in the main, water level needed, pressure at night',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Q: { min: 25, max: 120, step: 5, unit: 'L/s' },
    D: { min: 150, max: 350, step: 50, unit: 'mm' },
    L: { min: 600, max: 3000, step: 100, unit: 'm' },
    f: { min: 0.018, max: 0.026, step: 0.001, unit: '' },
    z: { min: 4, max: 16, step: 1, unit: 'm' },
    p: { min: 70, max: 180, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the loss is 5 to 35 m and the speed is 0.8 to 2.5 m/s', test: (v) => { let r; try { r = nightPressure(v); } catch { return false; } return r.hf >= 5 && r.hf <= 35 && r.V >= 0.8 && r.V <= 2.5; } },
  ],

  stem: 'A water tank on a hill feeds a small town through one main, {D} mm in inside diameter and {L:comma} m long, with a Darcy friction factor of {f}. In the busiest hour of the day the main carries {Q} L/s. The highest tap in the town is {z} m above the street, and it must then still have a pressure of {p} kPa. Neglect the other losses and the velocity head. Water weighs 9.81 kN/m³.',

  figure: figNightTank,
  model: nightPressure,
  live: null,

  items: [
    {
      ask: 'Determine the head lost in the main in the busiest hour.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => 2 * r.hf },
        { name: 'usedFanningFactor', value: (v, r) => 4 * r.hf },
        { name: 'leftOutDiameter', value: (v, r) => (v.f * v.L * r.V * r.V) / 19.62 },
        { name: 'leftOutSquare', value: (v, r) => r.hf / r.V },
        { name: 'gaveQuarter', value: (v, r) => r.hf / 4 },
        { name: 'tookHalfOfLength', value: (v, r) => r.hf / 2 },
        { name: 'gaveVelocityHead', value: (v, r) => (r.V * r.V) / 19.62 },
      ],
      valid: (x) => x > 0.5,
    },
    {
      ask: 'How high above the street must the water level in the tank be?',
      pick: 'E', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutLoss', value: (v, r) => v.z + v.p / 9.81 },
        { name: 'leftOutPressure', value: (v, r) => v.z + r.hf },
        { name: 'leftOutTap', value: (v, r) => v.p / 9.81 + r.hf },
        { name: 'subtractedTap', value: (v, r) => v.p / 9.81 + r.hf - v.z },
        { name: 'subtractedLoss', value: (v, r) => v.z + v.p / 9.81 - r.hf },
        { name: 'tookMeterAs100kPa', value: (v, r) => v.z + v.p / 100 + r.hf },
        { name: 'addedLossTwice', value: (v, r) => r.E + r.hf },
      ],
      valid: (x) => x > 1,
    },
    {
      ask: 'Late at night almost no water is used. Determine the pressure at the same tap if the water in the tank stays at that level.',
      pick: 'night', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'keptDayPressure', value: (v, r) => v.p },
        { name: 'gavePressureAtStreet', value: (v, r) => 9.81 * r.E },
        { name: 'gaveLossOnly', value: (v, r) => 9.81 * r.hf },
        { name: 'subtractedLoss', value: (v, r) => Math.abs(v.p - 9.81 * r.hf) },
        { name: 'addedHalfOfLoss', value: (v, r) => v.p + 4.905 * r.hf },
        { name: 'addedTapHeight', value: (v, r) => 9.81 * (r.E + v.z) },
        { name: 'addedLossTwice', value: (v, r) => v.p + 19.62 * r.hf },
      ],
      valid: (x) => x > 10,
    },
  ],

  solution: (v, r) => [
    `Speed in the main: ${v.Q / 1000}/[π(${v.D / 1000})²/4] = ${g(r.V)} m/s.`,
    `Loss: f(L/D)V²/(2g) = ${v.f}(${v.L}/${v.D / 1000})(${g(r.V)})²/19.62 = ${say(r.hf)} m.`,
    `Water level: ${v.z} + ${v.p}/9.81 + ${g(r.hf)} = ${say(r.E)} m above the street.`,
    `At night there is no flow and no loss, so the head lost by day returns to the tap: 9.81(${g(r.E)} − ${v.z}) = ${say(r.night)} kPa. Pipes and fittings must be strong enough for this pressure, not only for that of the day.`,
  ],

  refs: ['Water supply: pressure in a distribution system by day and at night'],

  // Hand-solved: V = 1.592 m/s; 120(2.533)/19.62 = 15.5; 12 + 15.29 + 15.49 = 42.8; 150 + 152 = 302.
  reference_instance: { vars: { Q: 50, D: 200, L: 1200, f: 0.02, z: 12, p: 150 }, answers: ['15.5', '42.8', '302'] },

  status: 'verified',
  bank_version: null,
};
