// HGE-FLOW-BRANCH-001 — pipe from one reservoir that splits to two others: three discharges and a water level.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeReservoirs } from '../../../js/models/threeReservoirs.js';
import { figThreeReservoirs } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-BRANCH-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Pipe from one reservoir that splits to two others: three discharges and a water level',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    zA: { min: 50, max: 80, step: 1, unit: 'm' },
    HJ: { min: 35, max: 60, step: 1, unit: 'm' },
    zB: { min: 25, max: 50, step: 1, unit: 'm' },
    L1: { min: 400, max: 1500, step: 100, unit: 'm' },
    D1: { min: 250, max: 450, step: 50, unit: 'mm' },
    L2: { min: 400, max: 1500, step: 100, unit: 'm' },
    D2: { min: 150, max: 300, step: 50, unit: 'mm' },
    L3: { min: 400, max: 1500, step: 100, unit: 'm' },
    D3: { min: 150, max: 350, step: 50, unit: 'mm' },
    f: { min: 0.016, max: 0.026, step: 0.002, unit: '' },
  },
  constraints: [
    { rule: 'the levels go down by 3 m or more', test: (v) => v.zA >= v.HJ + 3 && v.HJ >= v.zB + 3 },
    { rule: 'the speeds are 0.7 to 3.5 m/s', test: (v) => { let r; try { r = threeReservoirs(v); } catch { return false; } return [[r.Q1, v.D1], [r.Q2, v.D2], [r.Q3, v.D3]].every(([q, d]) => { const u = (4000 * q) / (Math.PI * d * d); return u >= 0.7 && u <= 3.5; }); } },
    { rule: 'the lowest level is above 5 m and differs from B', test: (v) => { let r; try { r = threeReservoirs(v); } catch { return false; } return r.zC >= 5 && Math.abs(r.zC - v.zB) >= 2; } },
  ],

  stem: 'Reservoir A supplies reservoirs B and C through pipes that meet at junction J. The water level is at elevation {zA} m in A and {zB} m in B. In an open tube connected at J, the water stands at elevation {HJ} m. Pipe AJ is {L1:comma} m long and {D1} mm in diameter, pipe JB is {L2:comma} m long and {D2} mm in diameter, and pipe JC is {L3:comma} m long and {D3} mm in diameter. The Darcy friction factor is {f} for all pipes. Neglect the small losses and the velocity heads.',

  figure: figThreeReservoirs,
  model: threeReservoirs,
  live: null,

  items: [
    {
      ask: 'Determine the discharge in pipe AJ.',
      pick: 'Q1', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'gaveFlowToB', value: (v, r) => r.Q2 },
        { name: 'gaveFlowToC', value: (v, r) => r.Q3 },
        { name: 'usedDropToB', value: (v, r) => r.Q1 * Math.sqrt((v.zA - v.zB) / (v.zA - v.HJ)) },
        { name: 'usedAreaOfPipeB', value: (v, r) => (r.Q1 * v.D2 ** 2) / v.D1 ** 2 },
        { name: 'leftOutHalfOfG', value: (v, r) => r.Q1 / Math.SQRT2 },
        { name: 'addedFlowToB', value: (v, r) => r.Q1 + r.Q2 },
      ],
    },
    {
      ask: 'Determine the discharge into reservoir C.',
      pick: 'Q3', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'addedFlows', value: (v, r) => r.Q1 + r.Q2 },
        { name: 'gaveFlowToB', value: (v, r) => r.Q2 },
        { name: 'gaveSupply', value: (v, r) => r.Q1 },
        { name: 'splitByArea', value: (v, r) => (r.Q1 * v.D3 ** 2) / (v.D2 ** 2 + v.D3 ** 2) },
        { name: 'splitInHalf', value: (v, r) => r.Q1 / 2 },
        { name: 'usedDropFromA', value: (v, r) => Math.abs(r.Q1 - r.Q2 * Math.sqrt((v.zA - v.zB) / (v.HJ - v.zB))) },
      ],
      valid: (x) => x > 5,
    },
    {
      ask: 'Determine the elevation of the water level in reservoir C.',
      pick: 'zC', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFlowToB', value: (v, r) => v.HJ - r.h3 * (r.Q2 / r.Q3) ** 2 },
        { name: 'usedLevelAtB', value: (v, r) => v.zB - r.h3 },
        { name: 'usedLevelAtA', value: (v, r) => v.zA - r.h3 },
        { name: 'tookHalfTheLoss', value: (v, r) => v.HJ - r.h3 / 2 },
        { name: 'gaveLostHead', value: (v, r) => r.h3 },
        { name: 'addedLoss', value: (v, r) => v.HJ + r.h3 },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Head lost in a pipe: h = 8fLQ²/(π²gD⁵).`,
    `Pipe AJ loses ${v.zA} − ${v.HJ} = ${v.zA - v.HJ} m, so Q = ${say(r.Q1)} L/s.`,
    `Pipe JB loses ${v.HJ} − ${v.zB} = ${v.HJ - v.zB} m, so Q = ${g(r.Q2)} L/s.`,
    `What is left goes to C: ${g(r.Q1)} − ${g(r.Q2)} = ${say(r.Q3)} L/s.`,
    `Pipe JC loses ${g(r.h3)} m with this flow. Level in C: ${v.HJ} − ${g(r.h3)} = ${say(r.zC)} m.`,
  ],

  refs: ['Fluid mechanics: Darcy-Weisbach formula and branching pipes'],

  // Hand-solved: with h = 8fLQ²/(π²gD⁵), 10 m in AJ gives 121.26 L/s and 10 m in JB gives 49.20; 72.1 to C; 16.09 m lost; 50 − 16.09 = 33.9.
  reference_instance: { vars: { zA: 60, HJ: 50, zB: 40, L1: 1000, D1: 300, L2: 800, D2: 200, L3: 600, D3: 200, f: 0.02 }, answers: ['121', '72.1', '33.9'] },

  status: 'verified',
  bank_version: null,
};
