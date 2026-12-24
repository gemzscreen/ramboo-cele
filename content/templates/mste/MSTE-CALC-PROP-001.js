// MSTE-CALC-PROP-001 — shortest prop that passes over a fence and reaches a wall.
// Single item. Original scenario and wording (ROADMAP §3).
import { shortProp } from '../../../js/models/shortProp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-PROP-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Shortest prop that passes over a fence and reaches a wall',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1.5, max: 4, step: 0.1, unit: 'm' },
    b: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the two lengths differ', test: (v) => Math.abs(v.a - v.b) >= 0.3 && v.a / v.b <= 3 },
  ],

  stem: 'A tall wall must be held by a straight prop that starts on level ground, passes over the top of a fence and reaches the wall. The fence is {a} m high, stands parallel to the wall and is {b} m away from it. Neglect the thickness of the fence and the prop.',

  figure: null,
  model: shortProp,
  live: null,

  items: [
    {
      ask: 'Determine the length of the shortest prop.',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFortyFiveDegrees', value: (v, r) => (v.a + v.b) * Math.SQRT2 },
        { name: 'usedPythagoras', value: (v, r) => Math.hypot(v.a, v.b) },
        { name: 'addedThem', value: (v, r) => v.a + v.b },
        { name: 'gaveLowerPart', value: (v, r) => v.a / Math.sin((r.q * Math.PI) / 180) },
        { name: 'usedDiagonalTwice', value: (v, r) => 2 * Math.hypot(v.a, v.b) },
        { name: 'leftOutPower', value: (v, r) => v.a ** (2 / 3) + v.b ** (2 / 3) },
        { name: 'usedSixtyDegrees', value: (v, r) => v.a / Math.sin(Math.PI / 3) + 2 * v.b },
        { name: 'usedThirtyDegrees', value: (v, r) => 2 * v.a + v.b / Math.cos(Math.PI / 6) },
      ],
      valid: (x, v, r) => x > Math.max(v.a, v.b) + 0.1 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Let θ be the angle of the prop with the ground. The part up to the fence is ${v.a}/sin θ and the part beyond it is ${v.b}/cos θ, so L = ${v.a}/sin θ + ${v.b}/cos θ.`,
    `dL/dθ = 0 gives ${v.a}cos³θ = ${v.b}sin³θ, so tan θ = (${v.a}/${v.b})<sup>1/3</sup> = ${g(Math.cbrt(v.a / v.b))} and θ = ${g(r.q)}°.`,
    `L = ${v.a}/sin ${g(r.q)}° + ${v.b}/cos ${g(r.q)}° = ${say(r.L)} m.`,
  ],

  refs: ['Calculus: maxima and minima'],

  // Hand-solved: 3.667485^1.5 = 7.02.
  reference_instance: { vars: { a: 3, b: 2 }, answers: ['7.02'] },

  status: 'verified',
  bank_version: null,
};
