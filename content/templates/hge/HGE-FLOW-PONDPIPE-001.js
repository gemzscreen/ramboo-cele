// HGE-FLOW-PONDPIPE-001 — pond that empties through a long pipe: first flow, flow at the end, time.
// Situation. Original scenario and wording (ROADMAP §3).
import { pondPipe } from '../../../js/models/pondPipe.js';
import { figPondPipe } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PONDPIPE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Pond that empties through a long pipe: first flow, flow at the end, time',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 500, max: 6000, step: 100, unit: 'm²' },
    L: { min: 60, max: 500, step: 10, unit: 'm' },
    D: { min: 150, max: 400, step: 50, unit: 'mm' },
    f: { min: 0.018, max: 0.026, step: 0.001, unit: '' },
    h: { min: 5, max: 12, step: 0.5, unit: 'm' },
    k: { min: 2.5, max: 9, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the water falls clearly, but by no more than a pond is deep', test: (v) => v.h - v.k >= 1 && v.h - v.k <= 4 && v.k <= 0.85 * v.h },
    { rule: 'a time between some hours and a few days', test: (v) => { let r; try { r = pondPipe(v); } catch { return false; } return r.T >= 3 && r.T <= 72; } },
  ],

  stem: 'A pond with upright sides has an area of {A} m². It is emptied through a pipe that is {L} m long and has an inside diameter of {D} mm. The pipe ends in the open air, lower down the slope. At first the water of the pond stands {h} m above the end of the pipe. The pipe is shut again when it stands {k} m above it. The Darcy friction factor is {f}. The loss at the entrance is 0.5v²/(2g), and the speed v is lost at the end of the pipe. No water flows into the pond.',

  figure: figPondPipe,
  model: pondPipe,
  live: null,

  items: [
    {
      ask: 'Determine the flow in the pipe at the start.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'frictionOnly', value: (v, r) => r.Q * Math.sqrt(r.K / (r.K - 1.5)) },
        { name: 'noFriction', value: (v, r) => r.Q * Math.sqrt(r.K / 1.5) },
        { name: 'last', value: (v, r) => r.q },
        { name: 'noTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'radius', value: (v, r) => r.Q / 4 },
        { name: 'meanHeight', value: (v, r) => r.Q * Math.sqrt((v.h + v.k) / (2 * v.h)) },
        { name: 'twice', value: (v, r) => r.Q * Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'Determine the flow just before the pipe is shut.',
      pick: 'q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'first', value: (v, r) => r.Q },
        { name: 'proportion', value: (v, r) => (r.Q * v.k) / v.h },
        { name: 'fallenPart', value: (v, r) => r.Q * Math.sqrt((v.h - v.k) / v.h) },
        { name: 'mean', value: (v, r) => (r.Q + r.q) / 2 },
        { name: 'half', value: (v, r) => r.q / 2 },
        { name: 'square', value: (v, r) => r.Q * (v.k / v.h) ** 2 },
        { name: 'more', value: (v, r) => r.Q * Math.sqrt(v.h / v.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'How long does the pipe stay open?',
      pick: 'T', unit: 'h', sig: 3,
      distractors: [
        { name: 'firstFlow', value: (v, r) => (v.A * (v.h - v.k)) / (3.6 * r.Q) },
        { name: 'lastFlow', value: (v, r) => (v.A * (v.h - v.k)) / (3.6 * r.q) },
        { name: 'sumOfFlows', value: (v, r) => r.T / 2 },
        { name: 'allWater', value: (v, r) => (v.A * v.h) / (1.8 * (r.Q + r.q)) },
        { name: 'noFriction', value: (v, r) => r.T * Math.sqrt(1.5 / r.K) },
        { name: 'twice', value: (v, r) => 2 * r.T },
        { name: 'toEmpty', value: (v, r) => (2 * v.A * v.h) / (3.6 * r.Q) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `The height is used up by the entrance, the friction and the speed: h = (0.5 + ${v.f}(${v.L})/${v.D / 1000} + 1)v²/(2g) = ${g(r.K)}v²/(2g). v = √(19.62 × ${v.h}/${g(r.K)}) = ${g(Math.sqrt((19.62 * v.h) / r.K))} m/s. Q = v(π/4)(${v.D / 1000})² = ${say(r.Q)} L/s.`,
    `The flow varies as the square root of the height: ${g(r.Q)}√(${v.k}/${v.h}) = ${say(r.q)} L/s.`,
    `A flow that varies as the square root of the height falls evenly with time, so its mean is (${g(r.Q)} + ${g(r.q)})/2 = ${g((r.Q + r.q) / 2)} L/s. Volume: ${v.A}(${v.h} − ${v.k}) = ${g(v.A * (v.h - v.k))} m³. Time: ${g(v.A * (v.h - v.k))}/${g((r.Q + r.q) / 2000)} = ${g(3600 * r.T)} s = ${say(r.T)} hours.`,
  ],

  refs: ['Fluid flow: pipe friction under a falling head'],

  // Hand-solved: 2000 m2, 200 m, 200 mm, 0.02, 9 and 6 m: 90.03; 73.51; 20.4.
  reference_instance: { vars: { A: 2000, L: 200, D: 200, f: 0.02, h: 9, k: 6 }, answers: ['90.0', '73.5', '20.4'] },

  status: 'verified',
  bank_version: null,
};
