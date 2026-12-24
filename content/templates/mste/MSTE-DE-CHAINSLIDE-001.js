// MSTE-DE-CHAINSLIDE-001 — chain that slides off a smooth table: time until it leaves the table.
// Single item. Original scenario and wording (ROADMAP §3).
import { slidingChain } from '../../../js/models/slidingChain.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-CHAINSLIDE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Chain that slides off a smooth table: time until it leaves the table',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 2, max: 6, step: 0.5, unit: 'm' },
    x0: { min: 0.2, max: 1.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the hanging part is not 1 m', test: (v) => v.x0 !== 1 },
    { rule: 'the hanging part is 8 to 40% of the chain', test: (v) => v.x0 >= 0.08 * v.L && v.x0 <= 0.4 * v.L },
  ],

  stem: 'An even chain {L} m long lies straight on a high smooth table, square to the edge. A part of {x0} m hangs over the edge. A smooth guide keeps the chain close to the edge. The chain is let go from rest. When x meters hang down, the weight of this part moves the whole chain: {L}x″ = 9.81x. There is no friction.',

  figure: null,
  model: slidingChain,
  live: null,

  items: [
    {
      ask: 'After what time does the last link leave the table?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'freeFall', value: (v, r) => Math.sqrt((2 * (v.L - v.x0)) / 9.81) },
        { name: 'exponential', value: (v, r) => Math.sqrt(v.L / 9.81) * Math.log(v.L / v.x0) },
        { name: 'steadyStart', value: (v, r) => Math.sqrt((2 * (v.L - v.x0) * v.L) / (9.81 * v.x0)) },
        { name: 'rootOnly', value: (v, r) => Math.sqrt(v.L / 9.81) },
        { name: 'quarterSwing', value: (v, r) => (Math.PI / 2) * Math.sqrt(v.L / 9.81) },
        { name: 'doubled', value: (v, r) => 2 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The equation x″ = (g/L)x has the solutions e^ωt and e^−ωt with ω = √(9.81/${v.L}) = ${g(Math.sqrt(9.81 / v.L))} per s.`,
    `From rest at ${v.x0} m, both get the same share: x = ${v.x0} cosh ωt.`,
    `x = ${v.L} when cosh ωt = ${g(v.L / v.x0)}, so t = cosh⁻¹(${g(v.L / v.x0)})/${g(Math.sqrt(9.81 / v.L))} = ${say(r.t)} s. The start is slow, because only a short part pulls.`,
  ],

  refs: ['Differential equations: second-order linear with constant coefficients'],

  // Hand-solved: sqrt(4/9.81) acosh 5 = 0.63856(2.29243) = 1.464 s.
  reference_instance: { vars: { L: 4, x0: 0.8 }, answers: ['1.46'] },

  status: 'verified',
  bank_version: null,
};
