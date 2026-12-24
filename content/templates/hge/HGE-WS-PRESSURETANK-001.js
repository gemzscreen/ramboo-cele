// HGE-WS-PRESSURETANK-001 — pressure tank of a house: air when the pump stops, water between two starts, size of the tank.
// Situation. Original scenario and wording (ROADMAP §3).
import { pressureTank } from '../../../js/models/pressureTank.js';
import { figPressureTank } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-PRESSURETANK-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.storage-fire-flow',
  archetype: 'Pressure tank of a house: air when the pump stops, water between two starts, size of the tank',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 80, max: 500, step: 20, unit: 'L' },
    p0: { min: 120, max: 240, step: 10, unit: 'kPa' },
    p1: { min: 140, max: 280, step: 10, unit: 'kPa' },
    p2: { min: 260, max: 450, step: 10, unit: 'kPa' },
    W: { min: 20, max: 120, step: 5, unit: 'L' },
  },
  constraints: [
    { rule: 'the bag is filled to a little less than the starting pressure', test: (v) => v.p1 - v.p0 >= 10 && v.p1 - v.p0 <= 30 },
    { rule: 'the pump works over 100 to 180 kPa', test: (v) => v.p2 - v.p1 >= 100 && v.p2 - v.p1 <= 180 },
    { rule: 'a common tank', test: (v) => { let r; try { r = pressureTank(v); } catch { return false; } return r.Vn >= 60 && r.Vn <= 600 && Math.abs(r.Vn - v.V) >= 0.08 * v.V; } },
  ],

  stem: 'A house gets its water from a pump and a closed steel tank of {V} L. The tank has an air bag, which is filled to {p0} kPa while the tank is empty, so that the air takes up the whole tank. Then the pump presses water into it. The pump stops at {p2} kPa and starts again when the pressure has fallen to {p1} kPa. All of these are gage pressures, and the atmospheric pressure is 101.3 kPa. The temperature of the air in the bag does not change.',

  figure: figPressureTank,
  model: pressureTank,
  live: null,

  items: [
    {
      ask: 'What volume does the air have when the pump stops?',
      pick: 'Va', unit: 'L', sig: 3,
      distractors: [
        { name: 'gagePressure', value: (v, r) => (v.V * v.p0) / v.p2 },
        { name: 'waterInstead', value: (v, r) => v.V - r.Va },
        { name: 'atStart', value: (v, r) => r.Vb },
        { name: 'fromStart', value: (v, r) => (v.V * r.b) / r.c },
        { name: 'fromAir', value: (v, r) => (v.V * 101.3) / r.c },
        { name: 'waterAtStart', value: (v, r) => v.V - r.Vb },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Va) >= 0.03 * r.Va,
    },
    {
      ask: 'How much water can the taps draw after the pump has stopped, before it starts again?',
      pick: 'dV', unit: 'L', sig: 3,
      distractors: [
        { name: 'gagePressure', value: (v, r) => v.V * v.p0 * (1 / v.p1 - 1 / v.p2) },
        { name: 'waterAtStop', value: (v, r) => v.V - r.Va },
        { name: 'fromStart', value: (v, r) => v.V * (1 - r.b / r.c) },
        { name: 'waterAtStart', value: (v, r) => v.V - r.Vb },
        { name: 'pressureShare', value: (v, r) => (v.V * (v.p2 - v.p1)) / r.a },
        { name: 'gageShare', value: (v, r) => (v.V * (v.p2 - v.p1)) / v.p2 },
        { name: 'fromAir', value: (v, r) => v.V * 101.3 * (1 / r.b - 1 / r.c) },
        { name: 'overStopPressure', value: (v, r) => (r.Va * (r.c - r.b)) / r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dV) >= 0.03 * r.dV,
    },
    {
      ask: 'Another house needs {W} L between two starts, with the same three pressures. What size of tank does it need?',
      pick: 'Vn', unit: 'L', sig: 3,
      distractors: [
        { name: 'gagePressure', value: (v, r) => v.W / (v.p0 * (1 / v.p1 - 1 / v.p2)) },
        { name: 'fromStart', value: (v, r) => v.W / (1 - r.b / r.c) },
        { name: 'overStopPressure', value: (v, r) => (r.Vn * r.c) / r.b },
        { name: 'waterAtStop', value: (v, r) => v.W / (1 - r.a / r.c) },
        { name: 'airOnly', value: (v, r) => (v.W * r.c) / r.a },
        { name: 'addedDifference', value: (v, r) => v.V + v.W - r.dV },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vn) >= 0.03 * r.Vn,
    },
  ],

  solution: (v, r) => [
    `Boyle's law needs absolute pressures: ${v.p0} + 101.3 = ${g(r.a)} kPa at first and ${v.p2} + 101.3 = ${g(r.c)} kPa at the stop. V = ${v.V}(${g(r.a)})/${g(r.c)} = ${say(r.Va)} L.`,
    `When the pump starts again, ${v.p1} + 101.3 = ${g(r.b)} kPa, and the air has ${v.V}(${g(r.a)})/${g(r.b)} = ${g(r.Vb)} L. The air has pushed out ${g(r.Vb)} − ${g(r.Va)} = ${say(r.dV)} L of water. This is only ${g(100 * r.f)}% of the tank.`,
    `The water drawn grows in proportion to the tank: ${v.W}/${g(r.f)} = ${say(r.Vn)} L.`,
  ],

  refs: ['Water supply: pressure tanks, Boyle\'s law'],

  // Hand-solved: 281.3, 301.3, 441.3 kPa: 220(281.3)/441.3 = 140.236; 205.396 - 140.236 = 65.160; 45/0.296185.
  reference_instance: { vars: { V: 220, p0: 180, p1: 200, p2: 340, W: 45 }, answers: ['140', '65.2', '152'] },

  status: 'verified',
  bank_version: null,
};
