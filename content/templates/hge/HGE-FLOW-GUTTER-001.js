// HGE-FLOW-GUTTER-001 — street gutter in the rain: depth at the curb, flow, length of street between two inlets.
// Situation. Original scenario and wording (ROADMAP §3).
import { streetGutter } from '../../../js/models/streetGutter.js';
import { figGutter } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-GUTTER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Street gutter in the rain: depth at the curb, flow, length of street between two inlets',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    T: { min: 1.5, max: 3, step: 0.25, unit: 'm' },
    x: { min: 2, max: 4, step: 0.5, unit: '%' },
    s: { min: 0.5, max: 3, step: 0.5, unit: '%' },
    k: { min: 0.013, max: 0.016, step: 0.001, unit: '' },
    c: { min: 0.8, max: 0.9, step: 0.05, unit: '' },
    i: { min: 80, max: 150, step: 10, unit: 'mm/h' },
    W: { min: 8, max: 16, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the inlets stand 25 to 160 m apart', test: (v) => { let r; try { r = streetGutter(v); } catch { return false; } return r.L >= 25 && r.L <= 160; } },
    { rule: 'the two slopes differ', test: (v) => Math.abs(v.x - v.s) >= 0.4 },
  ],

  stem: 'A street has a cross slope of {x}% down to a vertical curb and falls {s}% along its length. In heavy rain the water beside the curb may spread {T} m into the street. Manning’s n is {k}. Rain of {i} mm/h falls on a strip {W} m wide that drains to this gutter, and its runoff coefficient is {c}.',

  figure: figGutter,
  model: streetGutter,
  live: null,

  items: [
    {
      ask: 'How deep is the water at the curb when it spreads that far?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'alongSlope', value: (v, r) => 10 * v.T * v.s * 0.9 },
        { name: 'halfDepth', value: (v, r) => r.y / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.y },
        { name: 'bothSlopes', value: (v, r) => 10 * v.T * (v.x + v.s) },
        { name: 'hydraulicRadius', value: (v, r) => 1000 * r.R },
        { name: 'oneThird', value: (v, r) => r.y / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'Determine the flow in the gutter by Manning’s formula for the whole section. The hydraulic radius is the area divided by the wetted length of curb and street.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'rectangle', value: (v, r) => 2 * r.Q },
        { name: 'depthAsRadius', value: (v, r) => (1000 * r.A * (r.y / 1000) ** (2 / 3) * Math.sqrt(v.s / 100)) / v.k },
        { name: 'crossSlope', value: (v, r) => r.Q * Math.sqrt(v.x / v.s) * 1.04 },
        { name: 'squareRoot', value: (v, r) => (1000 * r.A * Math.sqrt(r.R) * Math.sqrt(v.s / 100)) / v.k },
        { name: 'leftOutHalfRadius', value: (v, r) => r.Q / 2 },
        { name: 'oneQuarter', value: (v, r) => r.Q / 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'The first inlet must take the water before it spreads farther. The gutter starts at the upper end of the street. What is the greatest distance along the street from there to the first inlet?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutRunoff', value: (v, r) => r.L * v.c },
        { name: 'dividedTwice', value: (v, r) => r.L / v.c },
        { name: 'twiceStrip', value: (v, r) => r.L / 2 },
        { name: 'bothSides', value: (v, r) => 2 * r.L },
        { name: 'fullWidth', value: (v, r) => (3600 * r.Q) / (v.c * v.i * (v.W + v.T)) },
        { name: 'oneThirdLess', value: (v, r) => (2 * r.L) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `y = ${v.T}(${v.x}/100) = ${g(r.y / 1000)} m = ${say(r.y)} mm.`,
    `A = ½(${v.T})(${g(r.y / 1000)}) = ${g(r.A)} m². The water touches the curb and the street: P = ${g(r.y / 1000)} + √(${v.T}² + ${g(r.y / 1000)}²) = ${g(r.A / r.R)} m, and R = ${g(r.R)} m. V = (1/${v.k})(${g(r.R)})^(2/3)(${g(v.s / 100)})^(1/2) = ${g(r.V)} m/s, so Q = ${g(r.A)}(${g(r.V)}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `Each meter of street brings ${v.c}(${v.i})(${v.W})/3600 = ${g((v.c * v.i * v.W) / 3600)} L/s. ${g(r.Q)}/${g((v.c * v.i * v.W) / 3600)} = ${say(r.L)} m. Highway manuals use a form that adds up thin strips of the section, Q = (0.376/n)S<sub>x</sub>^(5/3)S^(1/2)T^(8/3), and it gives about a fifth more. A narrower limit for the spread would need many more inlets, because the flow falls with about the 8/3 power of the width.`,
  ],

  refs: ['Open channels: Manning’s formula', 'Hydrology: rational method'],

  // Hand-solved: 120; Manning; 4Q.
  reference_instance: { vars: { T: 2, x: 3, s: 1, k: 0.015, c: 0.9, i: 100, W: 10 }, answers: ['60.0', '37.9', '151'] },

  status: 'verified',
  bank_version: null,
};
