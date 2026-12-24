// HGE-FLOW-FLOODPLAIN-001 — river in flood over one bank: discharge of the main channel and of the flood plain, mean velocity.
// Situation. Original scenario and wording (ROADMAP §3).
import { floodPlain } from '../../../js/models/floodPlain.js';
import { figFloodPlain } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-FLOODPLAIN-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'River in flood over one bank: discharge of the main channel and of the flood plain, mean velocity',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b1: { min: 8, max: 24, step: 1, unit: 'm' },
    b2: { min: 15, max: 60, step: 5, unit: 'm' },
    y: { min: 3, max: 5, step: 0.25, unit: 'm' },
    h: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    S: { min: 0.3, max: 0.9, step: 0.1, unit: 'm/km' },
    n1: { min: 0.028, max: 0.036, step: 0.002, unit: '' },
    n2: { min: 0.05, max: 0.08, step: 0.005, unit: '' },
  },
  constraints: [
    { rule: 'the plain is 0.75 to 2 m under water', test: (v) => v.y - v.h >= 0.75 && v.y - v.h <= 2 },
  ],

  stem: 'In a flood, a river flows in a rectangular main channel {b1} m wide and also over a flat plain {b2} m wide on one side. The water is {y} m deep in the main channel, and the bank next to the plain is {h} m high. An upright flood wall stands at the outer edge of the plain, and the other side of the main channel is an upright wall too. The flow is uniform, and the river bed falls {S} m in each kilometre. Manning’s n is {n1} in the main channel and {n2} on the plain. Treat the two parts separately and do not count the upright line of water between them as wetted.',

  figure: figFloodPlain,
  model: floodPlain,
  live: null,

  items: [
    {
      ask: 'Determine the discharge of the main channel.',
      pick: 'Q1', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedTwoFullSides', value: (v, r) => (r.A1 / v.n1) * (r.A1 / (v.b1 + 2 * v.y)) ** (2 / 3) * Math.sqrt(v.S / 1000) },
        { name: 'usedDepthAsRadius', value: (v, r) => (r.A1 / v.n1) * v.y ** (2 / 3) * Math.sqrt(v.S / 1000) },
        { name: 'usedPlainRoughness', value: (v, r) => (r.Q1 * v.n1) / v.n2 },
        { name: 'usedBankDepth', value: (v, r) => (r.Q1 * v.h) / v.y },
        { name: 'gavePlain', value: (v, r) => r.Q2 },
        { name: 'usedHalfPower', value: (v, r) => (r.A1 / v.n1) * Math.sqrt((r.A1 / r.P1) * (v.S / 1000)) },
        { name: 'addedBoth', value: (v, r) => r.Q1 + r.Q2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q1) >= 0.03 * r.Q1,
    },
    {
      ask: 'Determine the discharge over the flood plain.',
      pick: 'Q2', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedChannelRoughness', value: (v, r) => (r.Q2 * v.n2) / v.n1 },
        { name: 'usedWholeDepth', value: (v, r) => ((v.b2 * v.y) / v.n2) * v.y ** (2 / 3) * Math.sqrt(v.S / 1000) },
        { name: 'usedHalfPower', value: (v, r) => (r.A2 / v.n2) * Math.sqrt((r.A2 / r.P2) * (v.S / 1000)) },
        { name: 'gaveChannel', value: (v, r) => r.Q1 },
        { name: 'usedBankDepth', value: (v, r) => ((v.b2 * v.h) / v.n2) * v.h ** (2 / 3) * Math.sqrt(v.S / 1000) },
        { name: 'leftOutRadius', value: (v, r) => (r.A2 / v.n2) * Math.sqrt(v.S / 1000) },
        { name: 'gaveHalf', value: (v, r) => r.Q2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q2) >= 0.05 * Math.abs(r.Q2),
    },
    {
      ask: 'Determine the mean velocity of the whole river.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'gaveChannelVelocity', value: (v, r) => r.Q1 / r.A1 },
        { name: 'gavePlainVelocity', value: (v, r) => r.Q2 / r.A2 },
        { name: 'meanOfTwo', value: (v, r) => (r.Q1 / r.A1 + r.Q2 / r.A2) / 2 },
        { name: 'dividedByChannel', value: (v, r) => (r.Q1 + r.Q2) / r.A1 },
        { name: 'usedChannelDischarge', value: (v, r) => r.Q1 / (r.A1 + r.A2) },
        { name: 'usedWholeWidth', value: (v, r) => (r.Q1 + r.Q2) / ((v.b1 + v.b2) * v.y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.05 * Math.abs(r.V),
    },
  ],

  solution: (v, r) => [
    `Main channel: A = ${v.b1}(${v.y}) = ${g(r.A1)} m². Wetted perimeter: ${v.b1} + ${v.y} + ${v.h} = ${g(r.P1)} m. Q = (1/${v.n1})(${g(r.A1)})(${g(r.A1 / r.P1)})<sup>2/3</sup>√${g(v.S / 1000)} = ${say(r.Q1)} m³/s.`,
    `Plain: the water is ${v.y} − ${v.h} = ${g(r.y2)} m deep, A = ${g(r.A2)} m², P = ${v.b2} + ${g(r.y2)} = ${g(r.P2)} m. Q = (1/${v.n2})(${g(r.A2)})(${g(r.A2 / r.P2)})<sup>2/3</sup>√${g(v.S / 1000)} = ${say(r.Q2)} m³/s.`,
    `V = (${g(r.Q1)} + ${g(r.Q2)})/(${g(r.A1)} + ${g(r.A2)}) = ${say(r.V)} m/s. The main channel flows much faster than the plain.`,
  ],

  refs: ['Hydraulics: compound channels, Manning formula'],

  // Hand-solved: 38.9; 7.90; 0.936.
  reference_instance: { vars: { b1: 10, b2: 20, y: 3, h: 2, S: 0.6, n1: 0.03, n2: 0.06 }, answers: ['38.9', '7.90', '0.936'] },

  status: 'verified',
  bank_version: null,
};
