// HGE-FLOW-FITTINGS-001 — short pipe between two tanks with a valve and bends: velocity, discharge, head lost at the valve.
// Situation. Original scenario and wording (ROADMAP §3).
import { fittingLosses } from '../../../js/models/fittingLosses.js';
import { figFittingLosses } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-FITTINGS-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Short pipe between two tanks with a valve and bends: velocity, discharge, head lost at the valve',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 2, max: 6, step: 0.5, unit: 'm' },
    L: { min: 15, max: 45, step: 5, unit: 'm' },
    D: { min: 150, max: 300, step: 25, unit: 'mm' },
    f: { min: 0.018, max: 0.026, step: 0.002, unit: '' },
    kv: { min: 1.5, max: 5, step: 0.5, unit: '' },
    kb: { min: 0.3, max: 0.9, step: 0.1, unit: '' },
  },
  constraints: [
  ],

  stem: 'Water flows from one tank to another through a pipe {L} m long with a diameter of {D} mm. The water levels differ by {H} m. The Darcy friction factor is {f}. The pipe has a sharp entrance with a loss coefficient of 0.5, two bends of {kb} each and a valve of {kv}. The whole velocity head is lost where the pipe ends in the lower tank. Use g = 9.81 m/s².',

  figure: figFittingLosses,
  model: fittingLosses,
  live: null,

  items: [
    {
      ask: 'Determine the velocity of the water in the pipe.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedFrictionOnly', value: (v, r) => Math.sqrt((19.62 * v.H) / r.kf) },
        { name: 'leftOutFriction', value: (v, r) => Math.sqrt((19.62 * v.H) / (r.K - r.kf)) },
        { name: 'leftOutExit', value: (v, r) => Math.sqrt((19.62 * v.H) / (r.K - 1)) },
        { name: 'leftOutAllLosses', value: (v, r) => Math.sqrt(19.62 * v.H) },
        { name: 'leftOutValve', value: (v, r) => Math.sqrt((19.62 * v.H) / (r.K - v.kv)) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt((9.81 * v.H) / r.K) },
        { name: 'countedValveTwice', value: (v, r) => Math.sqrt((19.62 * v.H) / (r.K + v.kv)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.04 * r.v,
    },
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.Q },
        { name: 'leftOutPi', value: (v, r) => (4 * r.Q) / Math.PI },
        { name: 'leftOutAllLosses', value: (v, r) => r.Q * Math.sqrt(r.K) },
        { name: 'usedFrictionOnly', value: (v, r) => r.Q * Math.sqrt(r.K / r.kf) },
        { name: 'halvedDiameter', value: (v, r) => r.Q / 4 },
        { name: 'leftOutTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'leftOutExit', value: (v, r) => r.Q * Math.sqrt(r.K / (r.K - 1)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
    {
      ask: 'Determine the head lost at the valve.',
      pick: 'hv', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeHead', value: (v, r) => (v.kv * v.H) / (r.K - v.kv) },
        { name: 'gaveFriction', value: (v, r) => (r.kf * v.H) / r.K },
        { name: 'gaveVelocityHead', value: (v, r) => v.H / r.K },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.hv },
        { name: 'sharedAmongFittings', value: (v, r) => (v.kv * v.H) / (r.K - r.kf) },
        { name: 'gaveBends', value: (v, r) => (2 * v.kb * v.H) / r.K },
        { name: 'halvedIt', value: (v, r) => r.hv / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.hv) >= 0.05 * Math.abs(r.hv),
    },
  ],

  solution: (v, r) => [
    `All of the head is lost: ${v.H} = K v²/(2g). Friction gives fL/D = ${v.f}(${v.L})/${v.D / 1000} = ${g(r.kf)}. K = ${g(r.kf)} + 0.5 + 2(${v.kb}) + ${v.kv} + 1 = ${g(r.K)}. So v = √[2(9.81)(${v.H})/${g(r.K)}] = ${say(r.v)} m/s.`,
    `Discharge: Q = (π/4)(${v.D / 1000})²(${g(r.v)}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `At the valve: ${v.kv}(${g(r.v)})²/(2 × 9.81) = ${say(r.hv)} m, which is about ${Math.round((100 * r.hv) / v.H)}% of the head.`,
  ],

  refs: ['Hydraulics: losses at fittings, Darcy-Weisbach formula'],

  // Hand-solved: sqrt(98.1/7.8) = 3.546; 111.4; 12.5/7.8 = 1.60.
  reference_instance: { vars: { H: 5, L: 30, D: 200, f: 0.02, kv: 2.5, kb: 0.4 }, answers: ['3.55', '111', '1.60'] },

  status: 'verified',
  bank_version: null,
};
