// MSTE-PHYS-BATTERY-001 — battery with internal resistance from two readings.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { batteryResistance } from '../../../js/models/batteryResistance.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-BATTERY-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Battery with internal resistance from two readings',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V1: { min: 12, max: 12.6, step: 0.1, unit: 'V' },
    I1: { min: 4, max: 14, step: 1, unit: 'A' },
    V2: { min: 9.5, max: 11.6, step: 0.1, unit: 'V' },
    I2: { min: 40, max: 90, step: 5, unit: 'A' },
  },
  constraints: [
    { rule: 'the resistance is that of a car battery', test: (v) => { let r; try { r = batteryResistance(v); } catch { return false; } return r.r >= 0.01 && r.r <= 0.05 && r.E <= 12.9; } },
  ],

  stem: 'The battery of a site generator is tested with two loads. It gives {V1} V at its terminals while it sends out {I1} A, and {V2} V while it sends out {I2} A. Take its electromotive force and its internal resistance as constant.',

  figure: null,
  model: batteryResistance,
  live: null,

  items: [
    {
      ask: 'Determine the internal resistance of the battery.',
      pick: 'r', unit: 'Ω', sig: 3,
      distractors: [
        { name: 'usedSecondCurrent', value: (v, r) => (v.V1 - v.V2) / v.I2 },
        { name: 'addedCurrents', value: (v, r) => (v.V1 - v.V2) / (v.I1 + v.I2) },
        { name: 'usedFirstCurrent', value: (v, r) => (v.V1 - v.V2) / v.I1 },
        { name: 'gaveSecondLoad', value: (v, r) => v.V2 / v.I2 },
        { name: 'halvedDifference', value: (v, r) => r.r / 2 },
        { name: 'usedMeanCurrent', value: (v, r) => (2 * (v.V1 - v.V2)) / (v.I1 + v.I2) },
        { name: 'doubledIt', value: (v, r) => 2 * r.r },
      ],
      valid: (x, v, r) => x <= 5 * r.r,
    },
  ],

  solution: (v, r) => [
    `At the terminals V = E − Ir. Two readings give two equations: ${v.V1} = E − ${v.I1}r and ${v.V2} = E − ${v.I2}r.`,
    `Subtract them: ${g(v.V1 - v.V2)} = ${v.I2 - v.I1}r, so r = ${say(r.r)} Ω.`,
    `E = ${v.V1} + ${v.I1}(${g(r.r)}) = ${g(r.E)} V.`,
  ],

  refs: ['Physics: electromotive force and internal resistance'],

  // Hand-solved: 1.2/50 = 0.024.
  reference_instance: { vars: { V1: 12.2, I1: 10, V2: 11, I2: 60 }, answers: ['0.0240'] },

  status: 'verified',
  bank_version: null,
};
