// HGE-FLOW-CANALEND-001 — canal that ends in a free fall, measured at its edge: critical depth, flow, speed at the edge.
// Situation. Original scenario and wording (ROADMAP §3).
import { canalEnd } from '../../../js/models/canalEnd.js';
import { figCanalEnd } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CANALEND-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Canal that ends in a free fall, measured at its edge: critical depth, flow, speed at the edge',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 0.8, max: 4, step: 0.2, unit: 'm' },
    y: { min: 120, max: 600, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the canal is wider than the water is deep', test: (v) => v.b >= 0.003 * v.y },
  ],

  stem: 'A long, nearly level rectangular canal, {b} m wide, ends in a free fall. Right at the edge the water is {y} mm deep. Tests show that this depth is 0.715 of the critical depth, which occurs a short way upstream. In this way the edge can serve to measure the flow.',

  figure: figCanalEnd,
  model: canalEnd,
  live: null,

  items: [
    {
      ask: 'Determine the critical depth.',
      pick: 'yc', unit: 'mm', sig: 3,
      distractors: [
        { name: 'edgeDepth', value: (v, r) => v.y },
        { name: 'multiplied', value: (v, r) => 0.715 * v.y },
        { name: 'twoThirds', value: (v, r) => 1.5 * v.y },
        { name: 'noted', value: (v, r) => v.y * (2 - 0.715) },
        { name: 'squared', value: (v, r) => v.y / 0.715 ** 2 },
        { name: 'squareRoot', value: (v, r) => v.y / Math.sqrt(0.715) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.yc) >= 0.03 * r.yc,
    },
    {
      ask: 'Determine the flow in the canal.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'edgeCritical', value: (v, r) => v.b * Math.sqrt(9.81 * (v.y / 1000) ** 3) },
        { name: 'mixed', value: (v, r) => (v.b * v.y * Math.sqrt((9.81 * r.yc) / 1000)) / 1000 },
        { name: 'leftOutWidth', value: (v, r) => r.Q / v.b },
        { name: 'doubleHead', value: (v, r) => v.b * (r.yc / 1000) * Math.sqrt((19.62 * r.yc) / 1000) },
        { name: 'weir', value: (v, r) => (2 / 3) * v.b * (r.yc / 1000) * Math.sqrt((19.62 * r.yc) / 1000) },
        { name: 'halfOnly', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'What is the mean speed of the water at the edge?',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'atCritical', value: (v, r) => (1000 * r.Q) / (v.b * r.yc) },
        { name: 'edgeCritical', value: (v, r) => Math.sqrt((9.81 * v.y) / 1000) },
        { name: 'fall', value: (v, r) => Math.sqrt((19.62 * v.y) / 1000) },
        { name: 'energyHead', value: (v, r) => Math.sqrt((19.62 * r.yc) / 1000) },
        { name: 'doubled', value: (v, r) => 2 * r.V },
        { name: 'halfOnly', value: (v, r) => r.V / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `y<sub>c</sub> = ${v.y}/0.715 = ${say(r.yc)} mm.`,
    `At the critical depth the speed is √(gy<sub>c</sub>) = √[9.81(${g(r.yc / 1000)})] = ${g(Math.sqrt((9.81 * r.yc) / 1000))} m/s. Q = ${v.b}(${g(r.yc / 1000)})(${g(Math.sqrt((9.81 * r.yc) / 1000))}) = ${say(r.Q)} m³/s.`,
    `The same flow passes the smaller section at the edge: V = ${g(r.Q)}/[${v.b}(${v.y / 1000})] = ${say(r.V)} m/s. At the edge the water already begins to fall and the pressure in it is lower, so the depth there is less than critical.`,
  ],

  refs: ['Hydraulics: critical flow, free overfall'],

  // Hand-solved: 400 mm; 1.6 sqrt(9.81 x 0.064) = 1.268; 1.268/0.4576 = 2.77.
  reference_instance: { vars: { b: 1.6, y: 286 }, answers: ['400', '1.27', '2.77'] },

  status: 'verified',
  bank_version: null,
};
