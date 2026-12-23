// HGE-FLOW-SERIES-001 — two pipes in series between two reservoirs: discharge, velocity, head loss in one pipe.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipesInSeries } from '../../../js/models/pipesInSeries.js';
import { figSeries } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SERIES-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Two pipes in series between two reservoirs: discharge, velocity, head loss in one pipe',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D1: { min: 250, max: 450, step: 50, unit: 'mm' },
    L1: { min: 200, max: 800, step: 50, unit: 'm' },
    D2: { min: 150, max: 300, step: 50, unit: 'mm' },
    L2: { min: 100, max: 500, step: 50, unit: 'm' },
    f: { min: 0.018, max: 0.026, step: 0.002, unit: '' },
    H: { min: 5, max: 25, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the second pipe is smaller by 50 mm or more', test: (v) => v.D1 - v.D2 >= 50 },
    { rule: 'each pipe takes 8% or more of the head', test: (v) => { let r; try { r = pipesInSeries(v); } catch { return false; } return r.hL1 >= 0.08 * v.H && r.hL2 >= 0.08 * v.H; } },
    { rule: 'speed in the second pipe from 1 to 5 m/s', test: (v) => { let r; try { r = pipesInSeries(v); } catch { return false; } return r.v2 >= 1 && r.v2 <= 5; } },
  ],

  stem: 'Water flows from one reservoir to another through two pipes joined end to end. The first pipe is {D1} mm in diameter and {L1} m long. The second is {D2} mm in diameter and {L2} m long. The water level in the upper reservoir is {H} m above that in the lower one. The Darcy friction factor is {f} for both pipes. Count only the losses from friction in the pipes. Use g = 9.81 m/s².',

  figure: figSeries,
  model: pipesInSeries,
  live: null,

  items: [
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedFirstPipeOnly', value: (v, r) => 1000 * Math.sqrt(v.H / r.r1) },
        { name: 'usedSecondPipeOnly', value: (v, r) => 1000 * Math.sqrt(v.H / r.r2) },
        { name: 'addedAsParallel', value: (v, r) => 1000 * (Math.sqrt(v.H / r.r1) + Math.sqrt(v.H / r.r2)) },
        { name: 'usedHalfTheHead', value: (v, r) => 1000 * Math.sqrt(v.H / (2 * (r.r1 + r.r2))) },
      ],
    },
    {
      ask: 'Determine the mean velocity in the second pipe.',
      pick: 'v2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'gaveFirstPipe', value: (v, r) => (r.v2 * v.D2 ** 2) / v.D1 ** 2 },
        { name: 'usedRatioOfDiameters', value: (v, r) => (r.v2 * v.D2) / v.D1 },
        { name: 'usedSecondPipeOnly', value: (v, r) => Math.sqrt((19.62 * v.H * v.D2) / (1000 * v.f * v.L2)) },
        { name: 'usedSquarePipe', value: (v, r) => (r.v2 * Math.PI) / 4 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.v2 / 4 },
      ],
    },
    {
      ask: 'Determine the head lost in the second pipe.',
      pick: 'hL2', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveFirstPipe', value: (v, r) => r.hL1 },
        { name: 'sharedByLength', value: (v, r) => (v.H * v.L2) / (v.L1 + v.L2) },
        { name: 'sharedEqually', value: (v, r) => v.H / 2 },
        { name: 'usedWholeHead', value: (v, r) => v.H },
        { name: 'leftOutPowerOfDiameter', value: (v, r) => (v.H * (v.L2 / v.D2)) / (v.L1 / v.D1 + v.L2 / v.D2) },
      ],
    },
  ],

  solution: (v, r) => [
    `The same flow passes through both pipes. The loss in each is h = 8fLQ²/(π²gD⁵).`,
    `First pipe: 8(${v.f})(${v.L1})/[π²(9.81)(${v.D1 / 1000})⁵] = ${g(r.r1)}, so h₁ = ${g(r.r1)}Q². Second pipe: h₂ = ${g(r.r2)}Q².`,
    `h₁ + h₂ = ${v.H}: Q = √[${v.H}/${g(r.r1 + r.r2)}] = ${g(r.Q / 1000)} m³/s, or ${say(r.Q)} L/s.`,
    `Second pipe: v = ${g(r.Q / 1000)}/[π(${v.D2 / 1000})²/4] = ${say(r.v2)} m/s.`,
    `Head lost in it: ${g(r.r2)}(${g(r.Q / 1000)})² = ${say(r.hL2)} m.`,
  ],

  refs: ['Darcy-Weisbach equation: h = fLv²/(2gD)', 'Pipes in series: same discharge, losses add up'],

  // Hand-solved: Q = √(12/1236.85) = 0.09850; v = 3.135; h₂ = 1032.8(0.0985)² = 10.02.
  reference_instance: { vars: { D1: 300, L1: 300, D2: 200, L2: 200, f: 0.02, H: 12 }, answers: ['98.5', '3.14', '10.0'] },

  status: 'verified',
  bank_version: null,
};
