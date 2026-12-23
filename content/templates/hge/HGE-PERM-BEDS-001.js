// HGE-PERM-BEDS-001 — flow net in bedded sand: drawn width, seepage, pressure under the base.
// Situation. Original scenario and wording (ROADMAP §3).
import { squeezedNet } from '../../../js/models/squeezedNet.js';
import { figLeanNet } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-BEDS-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.flow-nets',
  archetype: 'Flow net in bedded sand: drawn width, seepage, pressure under the base',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    kh: { min: 6, max: 40, step: 2, unit: 'x10⁻⁶ m/s' },
    kv: { min: 1, max: 8, step: 1, unit: 'x10⁻⁶ m/s' },
    B: { min: 12, max: 36, step: 1, unit: 'm' },
    H: { min: 3, max: 9, step: 0.5, unit: 'm' },
    Nf: { min: 3, max: 5, step: 1, unit: 'channels' },
    Nd: { min: 10, max: 16, step: 1, unit: 'drops' },
    j: { min: 2, max: 5, step: 1, unit: 'drops' },
    z: { min: 1, max: 3, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'water moves 3 to 16 times more easily along the beds', test: (v) => v.kh >= 3 * v.kv && v.kh <= 16 * v.kv },
    { rule: 'A is under the upstream half of the dam', test: (v) => v.j <= 0.4 * v.Nd },
  ],

  stem: 'A concrete dam with a base {B} m wide rests on sand laid down in horizontal beds. The permeability of the sand is {kh} × 10⁻⁶ m/s horizontally and {kv} × 10⁻⁶ m/s vertically. To get a net of squares, an engineer draws the section with its horizontal lengths made shorter and its vertical lengths kept. The net has {Nf} flow channels and {Nd} equal drops of head. The water level upstream is {H} m above the water level downstream. Water weighs 9.81 kN/m³.',

  figure: figLeanNet,
  model: squeezedNet,
  live: null,

  items: [
    {
      ask: 'What length must the base have in the drawing, at the scale of the vertical lengths?',
      pick: 'Bt', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutRoot', value: (v, r) => (v.B * v.kv) / v.kh },
        { name: 'madeLonger', value: (v, r) => v.B / r.a },
        { name: 'usedMeanPermeability', value: (v, r) => v.B * Math.sqrt((2 * v.kv) / (v.kh + v.kv)) },
        { name: 'usedCubeRoot', value: (v, r) => v.B * Math.cbrt(v.kv / v.kh) },
        { name: 'usedFourthRoot', value: (v, r) => v.B * Math.sqrt(r.a) },
        { name: 'usedShareOfSum', value: (v, r) => (v.B * v.kv) / (v.kh + v.kv) },
      ],
    },
    {
      ask: 'Determine the seepage under each meter of length of the dam.',
      pick: 'q', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'usedHorizontalPermeability', value: (v, r) => (r.q * v.kh * 1e-6) / r.k },
        { name: 'usedVerticalPermeability', value: (v, r) => (r.q * v.kv * 1e-6) / r.k },
        { name: 'usedMeanPermeability', value: (v, r) => (r.q * ((v.kh + v.kv) / 2) * 1e-6) / r.k },
        { name: 'invertedNet', value: (v, r) => (r.q * v.Nd * v.Nd) / (v.Nf * v.Nf) },
        { name: 'leftOutChannels', value: (v, r) => r.q / v.Nf },
        { name: 'countedOneMoreChannel', value: (v, r) => (r.q * (v.Nf + 1)) / v.Nf },
      ],
    },
    {
      ask: 'Point A is under the base, {z} m below the water level downstream. Water passes {j} of the drops before it reaches A. Determine the water pressure at A.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDepth', value: (v, r) => 9.81 * v.H * (1 - v.j / v.Nd) },
        { name: 'usedDropsPassed', value: (v, r) => 9.81 * ((v.H * v.j) / v.Nd + v.z) },
        { name: 'leftOutLoss', value: (v, r) => 9.81 * (v.H + v.z) },
        { name: 'gaveDepthOnly', value: (v, r) => 9.81 * v.z },
        { name: 'subtractedDepth', value: (v, r) => 9.81 * (v.H * (1 - v.j / v.Nd) - v.z) },
        { name: 'gaveLoss', value: (v, r) => (9.81 * v.H * v.j) / v.Nd },
        { name: 'countedOneDropMore', value: (v, r) => 9.81 * (v.H * (1 - (v.j + 1) / v.Nd) + v.z) },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Horizontal lengths are multiplied by √(k<sub>v</sub>/k<sub>h</sub>) = √(${v.kv}/${v.kh}) = ${g(r.a)}. Base in the drawing: ${g(r.a)}(${v.B}) = ${say(r.Bt)} m.`,
    `The net then works with k = √(k<sub>h</sub>k<sub>v</sub>) = √[${v.kh}(${v.kv})] × 10⁻⁶ = ${g(1e6 * r.k)} × 10⁻⁶ m/s.`,
    `Seepage: ${g(1e6 * r.k)} × 10⁻⁶ (${v.H})(${v.Nf}/${v.Nd})(86,400) = ${say(r.q)} m³ per day.`,
    `Head left at A above the water level downstream: ${v.H}(1 − ${v.j}/${v.Nd}) = ${g(v.H * (1 - v.j / v.Nd))} m. A lies ${v.z} m below that level, so p = 9.81(${g(v.H * (1 - v.j / v.Nd))} + ${v.z}) = ${say(r.p)} kPa.`,
  ],

  refs: ['Soil mechanics: flow nets in soil with different horizontal and vertical permeability'],

  // Hand-solved: √(1/9)(24) = 8.00; 6 × 10⁻⁶(6)(4/12)(86,400) = 1.04; 9.81(4.5 + 2) = 63.8.
  reference_instance: { vars: { kh: 18, kv: 2, B: 24, H: 6, Nf: 4, Nd: 12, j: 3, z: 2 }, answers: ['8.00', '1.04', '63.8'] },

  status: 'verified',
  bank_version: null,
};
