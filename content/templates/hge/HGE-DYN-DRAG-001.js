// HGE-DYN-DRAG-001 — bus model in a wind tunnel: drag coefficient, drag of the bus, power.
// Situation. Original scenario and wording (ROADMAP §3).
import { busDrag } from '../../../js/models/busDrag.js';
import { figBusDrag } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-DRAG-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.similitude',
  archetype: 'Bus model in a wind tunnel: drag coefficient, drag of the bus, power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 6, max: 9, step: 0.5, unit: 'm²' },
    n: { min: 8, max: 20, step: 1, unit: '' },
    Vm: { min: 30, max: 60, step: 5, unit: 'm/s' },
    Fm: { min: 5, max: 200, step: 1, unit: 'N' },
    V: { min: 60, max: 100, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the drag coefficient is 0.45 to 0.9', test: (v) => { let r; try { r = busDrag(v); } catch { return false; } return r.Cd >= 0.45 && r.Cd <= 0.9; } },
    { rule: 'the wind speed is not the speed of the bus', test: (v) => Math.abs(v.Vm - v.V / 3.6) >= 4 },
  ],

  stem: 'A bus has a front area of {A} m². A model of it, built to a scale of 1 to {n}, is held in a wind tunnel where the air moves at {Vm} m/s. The measured drag on the model is {Fm} N. The drag coefficient is known to be the same for the model and the bus at these speeds. Take the density of air as 1.2 kg/m³ in the test and on the road. The bus later runs at {V} km/h in still air.',

  figure: figBusDrag,
  model: busDrag,
  live: null,

  items: [
    {
      ask: 'Determine the drag coefficient.',
      pick: 'Cd', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => r.Cd / 2 },
        { name: 'doubledIt', value: (v, r) => 2 * r.Cd },
        { name: 'leftOutDensity', value: (v, r) => 1.2 * r.Cd },
        { name: 'dividedDensityTwice', value: (v, r) => r.Cd / 1.2 },
        { name: 'usedDensityAtZeroCelsius', value: (v, r) => (r.Cd * 1.2) / 1.29 },
      ],
    },
    {
      ask: 'Determine the drag of the air on the bus at its road speed.',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.F },
        { name: 'usedLengthRatioOnly', value: (v, r) => (v.Fm * v.n * r.u ** 2) / v.Vm ** 2 },
        { name: 'leftOutSpeeds', value: (v, r) => v.Fm * v.n ** 2 },
        { name: 'usedSpeedRatioOnce', value: (v, r) => (v.Fm * v.n ** 2 * r.u) / v.Vm },
        { name: 'leftOutCoefficient', value: (v, r) => r.F / r.Cd },
        { name: 'usedCoefficientTwice', value: (v, r) => r.F * r.Cd },
      ],
    },
    {
      ask: 'How much power does the bus use against this drag at that speed?',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'tookHalf', value: (v, r) => r.P / 2 },
        { name: 'usedTunnelSpeed', value: (v, r) => (r.F * v.Vm) / 1000 },
        { name: 'doubledIt', value: (v, r) => 2 * r.P },
        { name: 'usedSpeedInKmh', value: (v, r) => (r.F * v.V) / 1000 },
        { name: 'tookThird', value: (v, r) => r.P / 3 },
        { name: 'usedForceOfModel', value: (v, r) => (v.Fm * v.n ** 2 * r.u) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Front area of the model: ${v.A}/${v.n}² = ${g(r.Am)} m².`,
    `C<sub>D</sub> = F/(½ρV²A) = ${v.Fm}/[0.6(${v.Vm})²(${g(r.Am)})] = ${say(r.Cd)}.`,
    `Speed of the bus: ${v.V}/3.6 = ${g(r.u)} m/s.`,
    `Drag of the bus: 0.6(${g(r.Cd)})(${v.A})(${g(r.u)})² = ${say(r.F)} N.`,
    `Power: ${g(r.F)}(${g(r.u)})/1000 = ${say(r.P)} kW. It grows with the cube of the speed.`,
  ],

  refs: ['Fluid mechanics: drag coefficient and dynamic similarity'],

  // Hand-solved: 47/[0.6(1600)(0.08)] = 0.61198; 0.6(0.61198)(8)(625) = 1836; 1835.9(25) = 45.9 kW.
  reference_instance: { vars: { A: 8, n: 10, Vm: 40, Fm: 47, V: 90 }, answers: ['0.612', '1840', '45.9'] },

  status: 'verified',
  bank_version: null,
};
