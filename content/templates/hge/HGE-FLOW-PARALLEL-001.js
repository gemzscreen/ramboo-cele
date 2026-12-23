// HGE-FLOW-PARALLEL-001 — division of flow between two parallel pipes.
// Situation. Original scenario and wording (ROADMAP §3).
import { parallelPipes } from '../../../js/models/parallelPipes.js';
import { figParallelPipes } from '../../../js/figures/hydraulicWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-FLOW-PARALLEL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Two pipes in parallel: share of the flow, head loss, velocity',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 40, max: 160, step: 10, unit: 'L/s' },
    L1: { min: 200, max: 800, step: 100, unit: 'm' },
    D1: { min: 150, max: 300, step: 50, unit: 'mm' },
    L2: { min: 200, max: 800, step: 100, unit: 'm' },
    D2: { min: 150, max: 300, step: 50, unit: 'mm' },
    f: { min: 0.018, max: 0.024, step: 0.002, unit: '' },
  },
  constraints: [
    { rule: 'the pipes differ in diameter', test: (v) => v.D1 !== v.D2 },
    { rule: 'each pipe takes at least 15% of the flow, and not close to half', test: (v) => { const r = parallelPipes(v); const s = r.Q1 / v.Q; return s >= 0.15 && s <= 0.85 && Math.abs(s - 0.5) >= 0.04; } },
    { rule: 'the two velocities differ by at least 8%', test: (v) => { const r = parallelPipes(v); return Math.abs(r.V1 / r.V2 - 1) >= 0.08; } },
    { rule: 'velocities between 0.6 and 3.5 m/s', test: (v) => { const r = parallelPipes(v); return Math.min(r.V1, r.V2) >= 0.6 && Math.max(r.V1, r.V2) <= 3.5; } },
  ],

  stem: 'A water main carrying {Q} L/s splits at junction A into two pipes that meet again at junction B. Pipe 1 is {L1} m long and {D1} mm in diameter. Pipe 2 is {L2} m long and {D2} mm in diameter. '
    + 'The Darcy friction factor is {f} for both. Neglect minor losses and take g = 9.81 m/s².',

  figure: figParallelPipes,
  model: parallelPipes,
  live: null,

  items: [
    {
      ask: 'Determine the flow in pipe 1.',
      pick: 'Q1', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'gaveFlowInPipe2', value: (v, r) => r.Q2 },
        { name: 'splitFlowEqually', value: (v, r) => v.Q / 2 },
        { name: 'splitByArea', value: (v, r) => (v.Q * r.A1) / (r.A1 + r.A2) },
        { name: 'ignoredTheLengths', value: (v, r) => v.Q / (1 + (v.D2 / v.D1) ** 2.5) },
        { name: 'forgotTheSquareRoot', value: (v, r) => (v.Q * r.ratio ** 2) / (1 + r.ratio ** 2) },
      ],
    },
    {
      ask: 'Determine the head lost between A and B.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'addedTheTwoLosses', value: (v, r) => 2 * r.hf },
        { name: 'usedTotalFlowInPipe1', value: (v, r) => r.hf * (v.Q / r.Q1) ** 2 },
        { name: 'usedHalfTheFlow', value: (v, r) => r.hf * (v.Q / 2 / r.Q1) ** 2 },
        { name: 'forgotTheTwoInTwoG', value: (v, r) => 2 * r.hf * 0.5 ** 2 },
        { name: 'usedFlowOfPipe2', value: (v, r) => r.hf * (r.Q2 / r.Q1) ** 2 },
      ],
    },
    {
      ask: 'Determine the mean velocity in pipe 2.',
      pick: 'V2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'gaveVelocityInPipe1', value: (v, r) => r.V1 },
        { name: 'usedFlowOfPipe1', value: (v, r) => r.Q1 / 1000 / r.A2 },
        { name: 'usedAreaOfPipe1', value: (v, r) => r.Q2 / 1000 / r.A1 },
        { name: 'usedTotalFlow', value: (v, r) => v.Q / 1000 / r.A2 },
        { name: 'dividedByBothAreas', value: (v, r) => v.Q / 1000 / (r.A1 + r.A2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Both pipes lose the same head between A and B. With h<sub>f</sub> = 0.0826fLQ²/D⁵ and the same f, L<sub>1</sub>Q<sub>1</sub>²/D<sub>1</sub>⁵ = L<sub>2</sub>Q<sub>2</sub>²/D<sub>2</sub>⁵.`,
    `Q<sub>1</sub>/Q<sub>2</sub> = √[(L<sub>2</sub>/L<sub>1</sub>)(D<sub>1</sub>/D<sub>2</sub>)⁵] = √[(${v.L2}/${v.L1})(${v.D1}/${v.D2})⁵] = ${g(r.ratio)}.`,
    `The flows add up to ${v.Q} L/s, so Q<sub>2</sub> = ${v.Q}/(1 + ${g(r.ratio)}) = ${g(r.Q2)} L/s and Q<sub>1</sub> = ${f(r.Q1)} L/s.`,
    `Velocity in pipe 1: V<sub>1</sub> = ${g(r.Q1 / 1000)}/${g(r.A1)} = ${g(r.V1)} m/s. Head loss: h<sub>f</sub> = fLV²/(2gD) = ${v.f}(${v.L1})(${g(r.V1)})²/[2(9.81)(${v.D1 / 1000})] = ${f(r.hf)} m, the same in both pipes.`,
    `Velocity in pipe 2: V<sub>2</sub> = Q<sub>2</sub>/A<sub>2</sub> = ${g(r.Q2 / 1000)}/${g(r.A2)} = ${f(r.V2)} m/s.`,
  ],

  refs: ['Pipes in parallel: same head loss, flows add', 'Darcy-Weisbach: hf = fLV²/(2gD)'],

  // Hand-solved: Q1/Q2 = sqrt[2(4/3)^5] = 2.9031; Q2 = 25.621, Q1 = 74.379; V1 = 2.3676, hf = 0.02(300)(5.6054)/3.924 = 8.571; V2 = 0.025621/0.0176715 = 1.4498.
  reference_instance: { vars: { Q: 100, L1: 300, D1: 200, L2: 600, D2: 150, f: 0.02 }, answers: ['74.4', '8.57', '1.45'] },

  status: 'verified',
  bank_version: null,
};
