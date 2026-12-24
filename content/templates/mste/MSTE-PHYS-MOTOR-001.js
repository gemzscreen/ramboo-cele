// MSTE-PHYS-MOTOR-001 — three-phase motor: current in each line.
// Single item. Original scenario and wording (ROADMAP §3).
import { motorCurrent } from '../../../js/models/motorCurrent.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-MOTOR-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Three-phase motor: current in each line',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 5, max: 45, step: 1, unit: 'kW' },
    V: { min: 230, max: 440, step: 210, unit: 'V' },
    pf: { min: 0.75, max: 0.9, step: 0.05, unit: '' },
    e: { min: 80, max: 94, step: 2, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A three-phase motor turns a concrete mixer. It gives {P} kW at its shaft with an efficiency of {e}%. The voltage between the lines is {V} V and the power factor is {pf}.',

  figure: null,
  model: motorCurrent,
  live: null,

  items: [
    {
      ask: 'Determine the current in each line.',
      pick: 'I', unit: 'A', sig: 3,
      distractors: [
        { name: 'leftOutRootThree', value: (v, r) => Math.sqrt(3) * r.I },
        { name: 'usedThree', value: (v, r) => r.I / Math.sqrt(3) },
        { name: 'leftOutEfficiency', value: (v, r) => (r.I * v.e) / 100 },
        { name: 'leftOutPowerFactor', value: (v, r) => r.I * v.pf },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.I * v.e * v.e) / 10000 },
        { name: 'leftOutBoth', value: (v, r) => (r.I * v.pf * v.e) / 100 },
        { name: 'onePhaseOutput', value: (v, r) => (1000 * v.P) / v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.05 * Math.abs(r.I),
    },
  ],

  solution: (v, r) => [
    `The motor takes more power than it gives: ${v.P}/${v.e / 100} = ${g(r.In)} kW.`,
    `In a three-phase supply P = √3 V I cos φ, with V between the lines.`,
    `I = ${g(1000 * r.In)}/(√3 × ${v.V} × ${v.pf}) = ${say(r.I)} A.`,
  ],

  refs: ['Physics: three-phase alternating current'],

  // Hand-solved: 16 667/338.6 = 49.2.
  reference_instance: { vars: { P: 15, V: 230, pf: 0.85, e: 90 }, answers: ['49.2'] },

  status: 'verified',
  bank_version: null,
};
