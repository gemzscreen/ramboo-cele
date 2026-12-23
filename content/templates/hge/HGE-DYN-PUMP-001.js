// HGE-DYN-PUMP-001 — pump to an elevated tank: power given to the water, electric power, monthly cost.
// Situation. Original scenario and wording (ROADMAP §3).
import { pumpPower } from '../../../js/models/pumpPower.js';
import { figPumpLift } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-DYN-PUMP-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Pump to an elevated tank: power given to the water, electric power, monthly cost',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Q: { min: 20, max: 90, step: 5, unit: 'L/s' },
    z: { min: 15, max: 40, step: 1, unit: 'm' },
    hf: { min: 3, max: 9, step: 0.5, unit: 'm' },
    ep: { min: 60, max: 80, step: 5, unit: '%' },
    em: { min: 86, max: 94, step: 2, unit: '%' },
    t: { min: 6, max: 20, step: 1, unit: 'h' },
    rate: { min: 9, max: 13, step: 0.5, unit: 'pesos/kWh' },
  },
  constraints: [
    { rule: 'head lost is less than 40% of the lift', test: (v) => v.hf <= 0.4 * v.z },
  ],

  stem: 'A barangay water system pumps {Q} L/s from a sump to an elevated tank. The water surface in the tank is {z} m above that in the sump, and both are open to the air. The head lost in the pipes is {hf} m. The pump is {ep}% efficient and its electric motor is {em}% efficient. It runs {t} hours a day, and electricity costs ₱{rate} per kWh. Use 9.81 kN/m³ for water.',

  figure: figPumpLift,
  model: pumpPower,
  live: null,

  items: [
    {
      ask: 'Determine the power that the pump gives to the water.',
      pick: 'water', unit: 'kW', sig: 3,
      distractors: [
        { name: 'leftOutHeadLoss', value: (v, r) => (9.81 * v.Q * v.z) / 1000 },
        { name: 'subtractedHeadLoss', value: (v, r) => (9.81 * v.Q * (v.z - v.hf)) / 1000 },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.water * v.ep) / 100 },
        { name: 'gaveShaftPower', value: (v, r) => r.shaft },
        { name: 'gaveHorsepower', value: (v, r) => r.water / 0.746 },
      ],
    },
    {
      ask: 'Determine the electric power that the motor takes.',
      pick: 'elec', unit: 'kW', sig: 3,
      distractors: [
        { name: 'leftOutTheMotor', value: (v, r) => r.shaft },
        { name: 'leftOutThePump', value: (v, r) => (r.water * 100) / v.em },
        { name: 'multipliedByEfficiencies', value: (v, r) => (r.water * v.ep * v.em) / 10000 },
        { name: 'leftOutHeadLoss', value: (v, r) => (r.elec * v.z) / r.H },
        { name: 'dividedByPumpTwice', value: (v, r) => (100 * r.elec) / v.ep },
      ],
    },
    {
      ask: 'Determine the cost of electricity for a month of 30 days.',
      pick: 'cost', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'usedPowerGivenToWater', value: (v, r) => r.water * v.t * 30 * v.rate },
        { name: 'leftOutTheMotor', value: (v, r) => r.shaft * v.t * 30 * v.rate },
        { name: 'usedWholeDay', value: (v, r) => r.elec * 24 * 30 * v.rate },
        { name: 'leftOutHeadLoss', value: (v, r) => (r.cost * v.z) / r.H },
        { name: 'multipliedByEfficiencies', value: (v, r) => (r.water * v.ep * v.em * v.t * 30 * v.rate) / 10000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Both surfaces are open and still, so the pump head is H = ${v.z} + ${v.hf} = ${g(r.H)} m.`,
    `Power given to the water: γQH = 9.81(${g(v.Q / 1000)})(${g(r.H)}) = ${f(r.water)} kW.`,
    `The pump and the motor each lose some: ${g(r.water)}/(${g(v.ep / 100)} × ${g(v.em / 100)}) = ${f(r.elec)} kW.`,
    `Energy in 30 days: ${g(r.elec)}(${v.t})(30) = ${g(r.energy)} kWh. Cost: ${g(r.energy)}(${v.rate}) = ${f(r.cost)} pesos.`,
  ],

  refs: ['Energy equation with a pump: H = Δz + hL; power P = γQH'],

  // Hand-solved: 9.81(0.05)(25) = 12.26 kW; /0.63 = 19.46 kW; 19.464(10)(30)(12) = 70 071 pesos.
  reference_instance: { vars: { Q: 50, z: 20, hf: 5, ep: 70, em: 90, t: 10, rate: 12 }, answers: ['12.3', '19.5', '70100'] },

  status: 'verified',
  bank_version: null,
};
