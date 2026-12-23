// HGE-DYN-AFFINITY-001 — pump at a lower speed: discharge, head, power.
// Situation. Original scenario and wording (ROADMAP §3).
import { pumpSpeed } from '../../../js/models/pumpSpeed.js';
import { figPumpDial } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-AFFINITY-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Pump at a lower speed: discharge, head, power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N1: { min: 1450, max: 1750, step: 50, unit: 'rpm' },
    N2: { min: 1000, max: 1500, step: 50, unit: 'rpm' },
    Q: { min: 20, max: 150, step: 5, unit: 'L/s' },
    H: { min: 15, max: 60, step: 1, unit: 'm' },
    e: { min: 65, max: 82, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the new speed is 65 to 90% of the first', test: (v) => v.N2 >= 0.65 * v.N1 && v.N2 <= 0.9 * v.N1 },
  ],

  stem: 'At {N1:comma} rpm a pump delivers {Q} L/s against a total head of {H} m, with an efficiency of {e}%. A speed control is added so that the same pump can run at {N2:comma} rpm. Compare the two at similar points of operation, where the efficiency is the same. Water weighs 9.81 kN/m³.',

  figure: figPumpDial,
  model: pumpSpeed,
  live: null,

  items: [
    {
      ask: 'Determine the discharge at the new speed.',
      pick: 'Q2', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'squaredRatio', value: (v, r) => v.Q * r.r ** 2 },
        { name: 'invertedRatio', value: (v, r) => v.Q / r.r },
        { name: 'keptDischarge', value: (v, r) => v.Q },
        { name: 'tookRoot', value: (v, r) => v.Q * Math.sqrt(r.r) },
        { name: 'cubedRatio', value: (v, r) => v.Q * r.r ** 3 },
        { name: 'gaveDecrease', value: (v, r) => v.Q * (1 - r.r) },
      ],
    },
    {
      ask: 'Determine the head at the new speed.',
      pick: 'H2', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedPlainRatio', value: (v, r) => v.H * r.r },
        { name: 'cubedRatio', value: (v, r) => v.H * r.r ** 3 },
        { name: 'invertedRatio', value: (v, r) => v.H / r.r ** 2 },
        { name: 'keptHead', value: (v, r) => v.H },
        { name: 'tookRoot', value: (v, r) => v.H * Math.sqrt(r.r) },
        { name: 'gaveDecrease', value: (v, r) => v.H * (1 - r.r ** 2) },
      ],
    },
    {
      ask: 'Determine the power that the shaft of the pump needs at the new speed.',
      pick: 'P2', unit: 'kW', sig: 3,
      distractors: [
        { name: 'gaveFirstPower', value: (v, r) => r.P1 },
        { name: 'leftOutEfficiency', value: (v, r) => (r.P2 * v.e) / 100 },
        { name: 'squaredRatio', value: (v, r) => r.P1 * r.r ** 2 },
        { name: 'usedPlainRatio', value: (v, r) => r.P1 * r.r },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.P2 * v.e * v.e) / 1e4 },
        { name: 'gaveWaterPowerAtFirstSpeed', value: (v, r) => (r.P1 * v.e) / 100 },
        { name: 'gavePowerSaved', value: (v, r) => r.P1 - r.P2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Speed ratio: ${v.N2}/${v.N1} = ${g(r.r)}. The discharge follows the ratio: ${v.Q}(${g(r.r)}) = ${say(r.Q2)} L/s.`,
    `The head follows its square: ${v.H}(${g(r.r)})² = ${say(r.H2)} m.`,
    `First power: 9.81(${v.Q / 1000})(${v.H})/${v.e / 100} = ${g(r.P1)} kW. The power follows the cube: ${g(r.P1)}(${g(r.r)})³ = ${say(r.P2)} kW.`,
    `The pump delivers ${g(100 * (1 - r.r))}% less water but needs ${g(r.cut)}% less power.`,
  ],

  refs: ['Hydraulics: affinity laws of pumps'],

  // Hand-solved: 50(0.8) = 40; 40(0.64) = 25.6; 26.16(0.512) = 13.4.
  reference_instance: { vars: { N1: 1500, N2: 1200, Q: 50, H: 40, e: 75 }, answers: ['40.0', '25.6', '13.4'] },

  status: 'verified',
  bank_version: null,
};
