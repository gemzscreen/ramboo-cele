// MSTE-NM-DEPTHTURNS-001 — depth of flow in a channel by repeated substitution: second value.
// Single item. Original scenario and wording (ROADMAP §3).
import { depthByTurns } from '../../../js/models/depthByTurns.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-DEPTHTURNS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Depth of flow in a channel by repeated substitution: second value',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 2, max: 16, step: 1, unit: 'm³/s' },
    n: { min: 0.013, max: 0.025, step: 0.002, unit: '' },
    b: { min: 2, max: 5, step: 0.5, unit: 'm' },
    S: { min: 0.5, max: 3, step: 0.5, unit: 'per 1000' },
  },
  constraints: [
    { rule: 'the depth is 0.25 to 0.8 of the width', test: (v) => { let r; try { r = depthByTurns(v); } catch { return false; } return r.y >= 0.25 * v.b && r.y <= 0.8 * v.b; } },
  ],

  stem: 'Water flows evenly in a rectangular channel {b} m wide with a slope of {S} m in 1000 m and n = {n}. The flow is {Q} m³/s. Manning\'s formula can be written as y = [Qn/(b√S)]<sup>0.6</sup>[(b + 2y)/b]<sup>0.4</sup>, with S as a plain ratio. To solve it, a depth is put into the right side, and the result is used again. Start with y = 0 in the right side.',

  figure: null,
  model: depthByTurns,
  live: null,

  items: [
    {
      ask: 'What depth does the second turn give?',
      pick: 'y2', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstTurn', value: (v, r) => r.y1 },
        { name: 'oneWall', value: (v, r) => r.y1 * ((v.b + r.y1) / v.b) ** 0.4 },
        { name: 'powerSix', value: (v, r) => r.y1 * ((v.b + 2 * r.y1) / v.b) ** 0.6 },
        { name: 'leftOutPower', value: (v, r) => (r.y1 * (v.b + 2 * r.y1)) / v.b },
        { name: 'inverted', value: (v, r) => r.y1 * (v.b / (v.b + 2 * r.y1)) ** 0.4 },
        { name: 'mean', value: (v, r) => (r.y1 + r.y2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y2) >= 0.02 * r.y2,
    },
  ],

  solution: (v, r) => [
    `First turn: y = [${v.Q}(${v.n})/(${v.b}√${v.S / 1000})]^0.6 = ${g(r.y1)} m. This is the depth of a very wide channel.`,
    `Second turn: y = ${g(r.y1)}[(${v.b} + 2(${g(r.y1)}))/${v.b}]^0.4 = ${say(r.y2)} m.`,
    `More turns lead to ${g(r.y)} m. Each turn leaves only a small part of the error, because the right side changes much less than the depth that is put in.`,
  ],

  refs: ['Numerical methods: fixed-point iteration'],

  // Hand-solved: [8(0.015)/(3 sqrt 0.001)]^0.6 = 1.1573; times 1.7715^0.4 = 1.4546.
  reference_instance: { vars: { Q: 8, n: 0.015, b: 3, S: 1 }, answers: ['1.45'] },

  status: 'verified',
  bank_version: null,
};
