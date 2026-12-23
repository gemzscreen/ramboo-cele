// HGE-FLOW-ORIFICE-001 — orifice in the side of a tank: discharge, reach of the jet, time to drain.
// Situation. Original scenario and wording (ROADMAP §3).
import { tankOrifice } from '../../../js/models/tankOrifice.js';
import { figTankOrifice } from '../../../js/figures/hydraulicWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-FLOW-ORIFICE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Orifice in the side of a tank: discharge, reach of the jet, time to drain',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 1.5, max: 3, step: 0.5, unit: 'm' },
    d: { min: 40, max: 80, step: 10, unit: 'mm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    y: { min: 0.5, max: 2.5, step: 0.25, unit: 'm' },
    C: { min: 0.6, max: 0.64, step: 0.01, unit: '' },
    Cv: { min: 0.95, max: 0.98, step: 0.01, unit: '' },
    h2: { min: 0.5, max: 3, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the head falls by at least 1 m', test: (v) => v.h - v.h2 >= 1 },
  ],

  stem: 'An open cylindrical rainwater tank {D} m in diameter has a sharp-edged orifice {d} mm in diameter in its side, {y} m above level ground. The water surface is held {h} m above the centre of the orifice. '
    + 'The coefficients of the orifice are {C} for discharge and {Cv} for velocity. Later the inflow is shut off and the water falls to {h2} m above the orifice. Neglect air resistance and take g = 9.81 m/s².',

  figure: figTankOrifice,
  model: tankOrifice,
  live: null,

  items: [
    {
      ask: 'Determine the discharge through the orifice while the inflow holds the water at its first level.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedVelocityCoefficient', value: (v, r) => r.Q * (v.Cv / v.C) },
        { name: 'forgotTheCoefficient', value: (v, r) => r.Q / v.C },
        { name: 'usedBothCoefficients', value: (v, r) => r.Q * v.Cv },
        { name: 'forgotTheTwoInTwoG', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.Q },
      ],
    },
    {
      ask: 'At that same level, how far from the tank wall, measured along the ground, does the jet land?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDischargeCoefficient', value: (v, r) => (r.x * v.C) / v.Cv },
        { name: 'usedTheoreticalVelocity', value: (v, r) => r.x / v.Cv },
        { name: 'usedHalfOfTheFallTime', value: (v, r) => r.x / 2 },
        { name: 'forgotTheTwoInTheFallTime', value: (v, r) => r.x / Math.SQRT2 },
        { name: 'squaredTheCoefficient', value: (v, r) => r.x * v.Cv },
      ],
    },
    {
      ask: 'How long does the water take to fall to the lower level after the inflow is shut off?',
      pick: 'T', unit: 'min', sig: 3,
      distractors: [
        { name: 'usedConstantInitialFlow', value: (v, r) => (r.A * (v.h - v.h2)) / (r.Q / 1000) / 60 },
        { name: 'forgotTheTwo', value: (v, r) => r.T / 2 },
        { name: 'emptiedToTheOrifice', value: (v, r) => (2 * r.A * Math.sqrt(v.h)) / (v.C * r.a * Math.sqrt(19.62)) / 60 },
        { name: 'usedVelocityCoefficient', value: (v, r) => (r.T * v.C) / v.Cv },
        { name: 'forgotTheCoefficient', value: (v, r) => r.T * v.C },
      ],
    },
  ],

  solution: (v, r) => [
    `Orifice area: a = π(${v.d / 1000})²/4 = ${g(r.a)} m². Theoretical velocity: √(2gh) = √[2(9.81)(${v.h})] = ${g(r.vt)} m/s.`,
    `Discharge: Q = Ca√(2gh) = ${v.C}(${g(r.a)})(${g(r.vt)}) = ${g(r.Q / 1000)} m³/s = ${f(r.Q)} L/s.`,
    `The jet leaves horizontally at V = C<sub>v</sub>√(2gh) = ${v.Cv}(${g(r.vt)}) = ${g(r.V)} m/s and falls ${v.y} m in t = √(2y/g) = ${g(r.t)} s. It lands x = Vt = ${f(r.x)} m away.`,
    `With no inflow the flow slows as the head falls: A dh = −Ca√(2gh) dt. Integrating from ${v.h} m to ${v.h2} m gives t = 2A(√h<sub>1</sub> − √h<sub>2</sub>)/[Ca√(2g)], with A = π(${v.D})²/4 = ${g(r.A)} m².`,
    `t = 2(${g(r.A)})(√${v.h} − √${v.h2})/[${v.C}(${g(r.a)})√19.62] = ${g(r.T * 60)} s = ${f(r.T)} min.`,
  ],

  refs: ['Orifice: Q = Ca√(2gh), V = Cv√(2gh)', 'Falling head: t = 2A(√h1 − √h2)/[Ca√(2g)]'],

  // Hand-solved: a = 0.0019635; v = 8.8589; Q = 0.6(0.0019635)(8.8589) = 0.010437; x = 2(0.97)sqrt(4 x 2.25) = 5.82; t = 2(3.14159)(1)/(0.0011781 x 4.42945) = 1204 s = 20.07 min.
  reference_instance: { vars: { D: 2, d: 50, h: 4, y: 2.25, C: 0.6, Cv: 0.97, h2: 1 }, answers: ['10.4', '5.82', '20.1'] },

  status: 'verified',
  bank_version: null,
};
