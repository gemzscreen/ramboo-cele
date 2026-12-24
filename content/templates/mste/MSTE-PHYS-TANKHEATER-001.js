// MSTE-PHYS-TANKHEATER-001 — electric heater in a water tank: time to heat the water.
// Single item. Original scenario and wording (ROADMAP §3).
import { tankHeater } from '../../../js/models/tankHeater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-TANKHEATER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Electric heater in a water tank: time to heat the water',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 80, max: 300, step: 10, unit: 'L' },
    T1: { min: 22, max: 28, step: 1, unit: '°C' },
    T2: { min: 50, max: 75, step: 1, unit: '°C' },
    N: { min: 1.5, max: 5, step: 0.5, unit: 'kW' },
    n: { min: 75, max: 95, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the time is 40 to 400 minutes', test: (v) => { let r; try { r = tankHeater(v); } catch { return false; } return r.t >= 40 && r.t <= 400; } },
  ],

  stem: 'The hot water tank of a site camp holds {V} L of water at {T1}°C. A heater of {N} kW is switched on. Of its heat, {n}% stays in the water, and the rest is lost through the wall of the tank. Water has a mass of 1 kg/L and a specific heat of 4.186 kJ/(kg·°C).',

  figure: null,
  model: tankHeater,
  live: null,

  items: [
    {
      ask: 'How many minutes does it take to heat the water to {T2}°C?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'noLoss', value: (v, r) => (60 * r.Q) / v.N },
        { name: 'lossTwice', value: (v, r) => (6000 * r.E) / (v.N * v.n) },
        { name: 'timesShare', value: (v, r) => (0.6 * r.Q * v.n) / v.N },
        { name: 'fromZero', value: (v, r) => (r.t * v.T2) / (v.T2 - v.T1) },
        { name: 'calories', value: (v, r) => r.t / 4.186 },
        { name: 'decimalHours', value: (v, r) => (100 * r.E) / v.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Heat for the water: Q = ${v.V}(4.186)(${v.T2} − ${v.T1}) = ${g(3600 * r.Q)} kJ.`,
    `The heater must give ${g(3600 * r.Q)}/${v.n / 100} = ${g(3600 * r.E)} kJ.`,
    `t = ${g(3600 * r.E)}/${v.N} = ${g(60 * r.t)} s = ${say(r.t)} minutes. The meter counts ${g(r.E)} kWh.`,
  ],

  refs: ['Physics: heat, power, efficiency'],

  // Hand-solved: 150(4.186)(40) = 25 116 kJ; /0.8 = 31 395; /4 = 7848.75 s = 130.81 min.
  reference_instance: { vars: { V: 150, T1: 25, T2: 65, N: 4, n: 80 }, answers: ['131'] },

  status: 'verified',
  bank_version: null,
};
