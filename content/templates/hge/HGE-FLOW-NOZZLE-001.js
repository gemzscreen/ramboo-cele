// HGE-FLOW-NOZZLE-001 — long pipe that ends in a nozzle: speed of the jet, discharge, power of the jet.
// Situation. Original scenario and wording (ROADMAP §3).
import { nozzleLine } from '../../../js/models/nozzleLine.js';
import { figNozzleLine } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-NOZZLE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Long pipe that ends in a nozzle: speed of the jet, discharge, power of the jet',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 40, max: 100, step: 5, unit: 'm' },
    L: { min: 200, max: 900, step: 50, unit: 'm' },
    D: { min: 250, max: 450, step: 50, unit: 'mm' },
    f: { min: 0.016, max: 0.024, step: 0.002, unit: '' },
    d: { min: 75, max: 150, step: 5, unit: 'mm' },
    k: { min: 0.03, max: 0.08, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the pipe uses a fair part of the head, and the jet stays the larger part', test: (v) => { let r; try { r = nozzleLine(v); } catch { return false; } return r.m >= 0.12 && r.m <= 0.9; } },
  ],

  stem: 'Water for a small turbine flows from a reservoir through a pipe {L} m long and {D} mm in diameter, with a Darcy friction factor of {f}. The pipe ends in a nozzle with a tip {d} mm in diameter, {H} m below the water surface. The head lost in the nozzle is {k} times the velocity head of the jet. Neglect the other minor losses. The jet flows into the air. Water weighs 9.81 kN/m³.',

  figure: figNozzleLine,
  model: nozzleLine,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the jet.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutAllLosses', value: (v, r) => Math.sqrt(19.62 * v.H) },
        { name: 'leftOutFriction', value: (v, r) => Math.sqrt((19.62 * v.H) / (1 + v.k)) },
        { name: 'usedAreaRatioOnce', value: (v, r) => Math.sqrt((19.62 * v.H) / (1 + v.k + ((1000 * v.f * v.L) / v.D) * (v.d / v.D) ** 2)) },
        { name: 'usedPipeSpeedAsJet', value: (v, r) => Math.sqrt((19.62 * v.H) / (1 + v.k + (1000 * v.f * v.L) / v.D)) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(9.81 * r.hv) },
        { name: 'gavePipeSpeed', value: (v, r) => r.V * (v.d / v.D) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.05 * Math.abs(r.V),
    },
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedPipeArea', value: (v, r) => r.Q * (v.D / v.d) ** 2 },
        { name: 'leftOutFriction', value: (v, r) => r.Q * Math.sqrt((1 + v.k + r.m) / (1 + v.k)) },
        { name: 'leftOutQuarter', value: (v, r) => 4 * r.Q },
        { name: 'tookHalf', value: (v, r) => r.Q / 2 },
        { name: 'usedAreaRatioOnce', value: (v, r) => r.Q * Math.sqrt((1 + v.k + r.m) / (1 + v.k + r.m * (v.D / v.d) ** 2)) },
        { name: 'scaledByDiameter', value: (v, r) => (r.Q * v.d) / v.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
    {
      ask: 'Determine the power in the jet.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'usedWholeHead', value: (v, r) => (9.81 * r.Q * v.H) / 1000 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.P },
        { name: 'usedLostHead', value: (v, r) => (9.81 * r.Q * (v.H - r.hv)) / 1000 },
        { name: 'leftOutUnitWeight', value: (v, r) => (r.Q * r.hv) / 1000 },
        { name: 'usedNozzleLoss', value: (v, r) => r.P * v.k },
        { name: 'tookHalfAgain', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
  ],

  solution: (v, r) => [
    `Speed in the pipe: v = V(${v.d}/${v.D})². Friction: (${v.f})(${v.L})/${v.D / 1000} × v²/2g = ${g((1000 * v.f * v.L) / v.D)}(${v.d}/${v.D})⁴ V²/2g = ${g(r.m)} V²/2g.`,
    `Energy from the reservoir to the jet: ${v.H} = (1 + ${v.k} + ${g(r.m)})V²/2g, so V²/2g = ${g(r.hv)} m and V = ${say(r.V)} m/s.`,
    `Discharge: (π/4)(${v.d / 1000})²(${g(r.V)}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `Power: 9.81(${g(r.Q / 1000)})(${g(r.hv)}) = ${say(r.P)} kW, which is ${formatSig((100 * r.hv) / v.H, 3)}% of the power of the falling water.`,
  ],

  refs: ['Hydraulics: energy equation for a pipe with a nozzle'],

  // Hand-solved: 60/1.46152 = 41.053, V = 28.4; 0.0078540(28.381) = 223; 9.81(0.2229)(41.053) = 89.8.
  reference_instance: { vars: { H: 60, L: 500, D: 300, f: 0.02, d: 100, k: 0.05 }, answers: ['28.4', '223', '89.8'] },

  status: 'verified',
  bank_version: null,
};
