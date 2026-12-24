// HGE-PERM-LAYEREDDAM-001 — dam on layered sand: length of the base in the flow net, equivalent permeability, seepage.
// Situation. Original scenario and wording (ROADMAP §3).
import { layeredNet } from '../../../js/models/layeredNet.js';
import { figLayeredDam } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-LAYEREDDAM-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.flow-nets',
  archetype: 'Dam on layered sand: length of the base in the flow net, equivalent permeability, seepage',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 12, max: 40, step: 1, unit: 'm' },
    h: { min: 3, max: 12, step: 0.5, unit: 'm' },
    kh: { min: 2, max: 9, step: 0.5, unit: 'm/day' },
    kv: { min: 0.4, max: 2, step: 0.2, unit: 'm/day' },
    Nf: { min: 3, max: 5, step: 1, unit: '' },
    Nd: { min: 9, max: 16, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the layers matter', test: (v) => v.kh / v.kv >= 2.5 && v.kh / v.kv <= 12 },
  ],

  stem: 'A concrete dam has a flat base {B} m long, across the river, and rests on sand that was laid down in thin level layers. The sand has a permeability of {kh} m/day along the layers and {kv} m/day across them. The dam holds back {h} m of water, and the river bed behind it is dry. For the flow net, the section is drawn with its true heights and with shorter horizontal lengths, so that the squares of an ordinary flow net can be used.',

  figure: figLayeredDam,
  model: layeredNet,
  live: null,

  items: [
    {
      ask: 'How long must the base of the dam be in this drawing, in meters at the scale of the heights?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'noRoot', value: (v, r) => (v.B * v.kv) / v.kh },
        { name: 'stretched', value: (v, r) => v.B * Math.sqrt(v.kh / v.kv) },
        { name: 'unchanged', value: (v, r) => v.B },
        { name: 'byMean', value: (v, r) => (2 * v.B * v.kv) / (v.kh + v.kv) },
        { name: 'fourthRoot', value: (v, r) => v.B * (v.kv / v.kh) ** 0.25 },
        { name: 'byShare', value: (v, r) => (v.B * v.kh) / (v.kh + v.kv) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
    {
      ask: 'What permeability belongs to the net in this drawing?',
      pick: 'k', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'mean', value: (v, r) => (v.kh + v.kv) / 2 },
        { name: 'along', value: (v, r) => v.kh },
        { name: 'across', value: (v, r) => v.kv },
        { name: 'harmonic', value: (v, r) => (2 * v.kh * v.kv) / (v.kh + v.kv) },
        { name: 'product', value: (v, r) => v.kh * v.kv },
        { name: 'rootOfSum', value: (v, r) => Math.sqrt(v.kh + v.kv) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'The net has {Nf} flow channels and {Nd} equal drops. How much water seeps below each meter of the dam in a day?',
      pick: 'q', unit: 'm³', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => (r.k * v.h * v.Nd) / v.Nf },
        { name: 'along', value: (v, r) => (v.kh * v.h * v.Nf) / v.Nd },
        { name: 'across', value: (v, r) => (v.kv * v.h * v.Nf) / v.Nd },
        { name: 'mean', value: (v, r) => ((v.kh + v.kv) * v.h * v.Nf) / (2 * v.Nd) },
        { name: 'oneChannel', value: (v, r) => (r.k * v.h) / v.Nd },
        { name: 'oneMore', value: (v, r) => (r.k * v.h * (v.Nf + 1)) / v.Nd },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `Water moves more easily along the layers, so horizontal lengths count less. They are multiplied by √(k<sub>v</sub>/k<sub>h</sub>) = √(${v.kv}/${v.kh}) = ${g(Math.sqrt(v.kv / v.kh))}. The base is drawn ${v.B}(${g(Math.sqrt(v.kv / v.kh))}) = ${say(r.b)} m long.`,
    `In this drawing the sand acts like an even soil with k = √(k<sub>h</sub>k<sub>v</sub>) = √[${v.kh}(${v.kv})] = ${say(r.k)} m/day.`,
    `q = kh(N<sub>f</sub>/N<sub>d</sub>) = ${g(r.k)}(${v.h})(${v.Nf}/${v.Nd}) = ${say(r.q)} m³ a day for each meter of the dam. The mean of the two permeabilities would give too much.`,
  ],

  refs: ['Geotechnical engineering: flow nets in anisotropic soil'],

  // Hand-solved: 30 sqrt(1/4) = 15; 2; 2(8)(4)/12 = 5.33.
  reference_instance: { vars: { B: 30, h: 8, kh: 4, kv: 1, Nf: 4, Nd: 12 }, answers: ['15.0', '2.00', '5.33'] },

  status: 'verified',
  bank_version: null,
};
