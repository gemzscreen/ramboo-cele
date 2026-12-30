// HGE-FLOW-CONEDRAIN-001 — conical tank that drains through a hole at its point: first flow, time until it is empty, depth after half of the time.
// Situation. Original scenario and wording (ROADMAP §3).
import { coneDrain } from '../../../js/models/coneDrain.js';
import { figConeDrain } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CONEDRAIN-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Conical tank that drains through a hole at its point: first flow, time until it is empty, depth after half of the time',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    H: { min: 1.2, max: 4, step: 0.1, unit: 'm' },
    d: { min: 25, max: 100, step: 5, unit: 'mm' },
    C: { min: 0.6, max: 0.7, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'a usual shape', test: (v) => v.R >= 0.5 * v.H && v.R <= 1.1 * v.H },
    { rule: 'a time that can be waited for', test: (v) => { let r; try { r = coneDrain(v); } catch { return false; } return r.T >= 4 && r.T <= 90; } },
  ],

  stem: 'A tank has the shape of a cone with its point down. At first the water is {H} m deep, and its surface has a radius of {R} m. A round hole of {d} mm at the point is opened, and the water falls out into the air. The coefficient of discharge is {C}. Neglect the small piece of the cone that the hole cuts off.',

  figure: figConeDrain,
  model: coneDrain,
  live: null,

  items: [
    {
      ask: 'Determine the flow at the start.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'noCoefficient', value: (v, r) => r.Q / v.C },
        { name: 'noTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'mean', value: (v, r) => (5 * r.Q) / 6 },
        { name: 'radius', value: (v, r) => 4 * r.Q },
        { name: 'halfDepth', value: (v, r) => r.Q * Math.sqrt(0.5) },
        { name: 'square', value: (v, r) => (4 * r.Q) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'How long does it take until the tank is empty?',
      pick: 'T', unit: 'min', sig: 3,
      distractors: [
        { name: 'steadyFlow', value: (v, r) => (5 * r.T) / 6 },
        { name: 'cylinder', value: (v, r) => (5 * r.T) / 3 },
        { name: 'cylinderOfSameArea', value: (v, r) => 5 * r.T },
        { name: 'noCoefficient', value: (v, r) => r.T * v.C },
        { name: 'halfFlow', value: (v, r) => (4 * r.T) / 3 },
        { name: 'twice', value: (v, r) => 2 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'How deep is the water after half of this time?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'half', value: (v, r) => v.H / 2 },
        { name: 'cylinder', value: (v, r) => v.H / 4 },
        { name: 'halfVolume', value: (v, r) => v.H * Math.cbrt(0.5) },
        { name: 'root', value: (v, r) => v.H * Math.sqrt(0.5) },
        { name: 'fallen', value: (v, r) => v.H - r.h },
        { name: 'fourFifths', value: (v, r) => v.H * 0.5 ** 0.2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.04 * r.h,
    },
  ],

  solution: (v, r) => [
    `Q = CA√(2gh) = ${v.C}(π/4)(${v.d / 1000})²√(19.62 × ${v.H}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `The area of the surface falls with h² and the flow with √h. Adding up dt = −A dh/Q gives T = (6/5)(volume)/(first flow). Volume: π(${v.R})²(${v.H})/3 = ${g(r.V)} m³. T = 1.2(${g(r.V)})/${g(r.Q / 1000)} = ${g(60 * r.T)} s = ${say(r.T)} minutes.`,
    `The time that is left varies as h<sup>5/2</sup>. Half of it is left at h = ${v.H}(0.5)<sup>2/5</sup> = ${say(r.h)} m. By then 1 − 0.5<sup>6/5</sup> = 56% of the water is out: the depth falls slowly at first and very fast at the end.`,
  ],

  refs: ['Fluid flow: orifice under a falling head'],

  // Hand-solved: 1.5 m, 2 m, 50 mm, 0.62: 7.626; 12.36; 1.516.
  reference_instance: { vars: { R: 1.5, H: 2, d: 50, C: 0.62 }, answers: ['7.63', '12.4', '1.52'] },

  status: 'verified',
  bank_version: null,
};
