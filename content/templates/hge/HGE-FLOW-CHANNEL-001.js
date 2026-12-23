// HGE-FLOW-CHANNEL-001 — uniform flow in a rectangular channel.
// Situation. Original scenario and wording (ROADMAP §3).
import { rectChannel } from '../../../js/models/rectChannel.js';
import { figRectChannel } from '../../../js/figures/hydraulicWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-FLOW-CHANNEL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Rectangular channel with uniform flow: velocity, discharge, critical depth',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
    y: { min: 0.8, max: 2.4, step: 0.1, unit: 'm' },
    S: { min: 0.4, max: 2, step: 0.1, unit: 'm in 1000 m' },
    n: { min: 0.013, max: 0.017, step: 0.001, unit: '' },
  },
  constraints: [
    { rule: 'depth at most three quarters of the width', test: (v) => v.y <= 0.75 * v.b },
    { rule: 'velocity between 0.8 and 3 m/s, and slow flow', test: (v) => { const r = rectChannel(v); return r.V >= 0.8 && r.V <= 3 && r.Fr <= 0.85; } },
  ],

  stem: 'A concrete irrigation canal has a rectangular section {b} m wide. Its bed drops {S} m in every 1000 m, and the Manning coefficient is n = {n}. '
    + 'Water flows at a steady, uniform depth of {y} m. Take g = 9.81 m/s².',

  figure: figRectChannel,
  model: rectChannel,
  live: null,

  items: [
    {
      ask: 'Determine the mean velocity of the flow.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedDepthAsHydraulicRadius', value: (v, r) => (v.y ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'countedOneSideOnly', value: (v, r) => ((r.A / (v.b + v.y)) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'usedSquareRootOfR', value: (v, r) => (Math.sqrt(r.R) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'includedTheWaterSurface', value: (v, r) => ((r.A / (2 * (v.b + v.y))) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'forgotTheExponentOfR', value: (v, r) => (r.R * Math.sqrt(v.S / 1000)) / v.n },
      ],
    },
    {
      ask: 'Determine the discharge in the canal.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'multipliedByWettedPerimeter', value: (v, r) => r.P * r.V },
        { name: 'usedDepthAsHydraulicRadius', value: (v, r) => (r.A * v.y ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'gaveFlowPerMetreOfWidth', value: (v, r) => r.q },
        { name: 'countedOneSideOnly', value: (v, r) => (r.A * (r.A / (v.b + v.y)) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
        { name: 'includedTheWaterSurface', value: (v, r) => (r.A * (r.A / (2 * (v.b + v.y))) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n },
      ],
    },
    {
      ask: 'Determine the critical depth for this discharge.',
      pick: 'yc', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedTotalFlow', value: (v, r) => Math.cbrt((r.Q * r.Q) / 9.81) },
        { name: 'tookSquareRoot', value: (v, r) => Math.sqrt((r.q * r.q) / 9.81) },
        { name: 'tookTwoThirdsOfTheDepth', value: (v, r) => (2 * v.y) / 3 },
        { name: 'usedVelocityHead', value: (v, r) => (r.V * r.V) / (2 * 9.81) },
        { name: 'usedTwoG', value: (v, r) => Math.cbrt((r.q * r.q) / (2 * 9.81)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Area A = ${v.b}(${v.y}) = ${g(r.A)} m². Wetted perimeter P = ${v.b} + 2(${v.y}) = ${g(r.P)} m; the free surface is not counted. Hydraulic radius R = A/P = ${g(r.R)} m.`,
    `Manning: V = R<sup>2/3</sup>S<sup>1/2</sup>/n = (${g(r.R)})<sup>2/3</sup>(${g(v.S / 1000)})<sup>1/2</sup>/${v.n} = ${f(r.V)} m/s.`,
    `Discharge: Q = AV = ${g(r.A)}(${g(r.V)}) = ${f(r.Q)} m³/s.`,
    `Flow per metre of width: q = Q/b = ${g(r.Q)}/${v.b} = ${g(r.q)} m²/s. Critical depth y<sub>c</sub> = (q²/g)<sup>1/3</sup> = [(${g(r.q)})²/9.81]<sup>1/3</sup> = ${f(r.yc)} m.`,
    `The actual depth of ${v.y} m is more than the critical depth, so the flow is subcritical (slow and deep).`,
  ],

  refs: ['Manning formula, SI: V = R^(2/3) S^(1/2)/n', 'Rectangular channel: y_c = (q²/g)^(1/3)'],

  // Hand-solved: A = 4.5, P = 6, R = 0.75; V = 0.82548(0.031623)/0.015 = 1.7403; Q = 7.8312; q = 2.6104, yc = (0.69462)^(1/3) = 0.8856 m.
  reference_instance: { vars: { b: 3, y: 1.5, S: 1, n: 0.015 }, answers: ['1.74', '7.83', '0.886'] },

  status: 'verified',
  bank_version: null,
};
