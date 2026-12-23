// HGE-PERM-NET-001 — flow net under a sheet-pile wall: seepage, exit gradient, safety against piping.
// Situation. Original scenario and wording (ROADMAP §3).
import { flowNet } from '../../../js/models/flowNet.js';
import { figFlowNet } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-NET-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.flow-nets',
  archetype: 'Flow net under a sheet-pile wall: seepage, exit gradient, safety against piping',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    k: { min: 1, max: 9, step: 0.5, unit: '×10⁻⁵ m/s' },
    H: { min: 3, max: 8, step: 0.5, unit: 'm' },
    Nf: { min: 3, max: 6, step: 1, unit: '' },
    Nd: { min: 8, max: 14, step: 1, unit: '' },
    l: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
    gsat: { min: 18.5, max: 20.5, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'safety against piping from 1.5 to 5', test: (v) => { const x = flowNet(v).FS; return x >= 1.5 && x <= 5; } },
    { rule: 'at least two drops for each channel', test: (v) => v.Nd >= 2 * v.Nf },
  ],

  stem: 'A sheet-pile wall is driven into sand with a permeability of {k} × 10⁻⁵ m/s. The water stands {H} m higher on one side than on the other. The flow net has {Nf} flow channels and {Nd} equal potential drops. Where the water leaves the soil beside the wall, the last square of the net measures {l} m along the direction of flow. The saturated unit weight of the sand is {gsat} kN/m³.',

  figure: figFlowNet,
  model: flowNet,
  live: null,

  items: [
    {
      ask: 'Determine the seepage under each meter of the wall.',
      pick: 'q', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'swappedChannelsAndDrops', value: (v, r) => (v.k * 0.864 * v.H * v.Nd) / v.Nf },
        { name: 'leftOutFlowNet', value: (v, r) => v.k * 0.864 * v.H },
        { name: 'usedOneChannel', value: (v, r) => r.q / v.Nf },
        { name: 'leftOutDrops', value: (v, r) => r.q * v.Nd },
        { name: 'usedHalfDay', value: (v, r) => r.q / 2 },
      ],
    },
    {
      ask: 'Determine the exit gradient beside the wall.',
      pick: 'i', unit: '', sig: 3,
      distractors: [
        { name: 'usedWholeHead', value: (v, r) => v.H / v.l },
        { name: 'gaveHeadDrop', value: (v, r) => r.drop },
        { name: 'usedFlowChannels', value: (v, r) => v.H / v.Nf / v.l },
        { name: 'multipliedByLength', value: (v, r) => r.drop * v.l },
        { name: 'invertedTheGradient', value: (v, r) => 1 / r.i },
      ],
    },
    {
      ask: 'Determine the factor of safety against piping at the exit.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedSaturatedUnitWeight', value: (v, r) => v.gsat / 9.81 / r.i },
        { name: 'gaveCriticalGradient', value: (v, r) => r.critical },
        { name: 'usedOneAsCritical', value: (v, r) => 1 / r.i },
        { name: 'invertedTheRatio', value: (v, r) => r.i / r.critical },
        { name: 'usedMidDepth', value: (v, r) => 2 * r.FS },
      ],
    },
  ],

  solution: (v, r) => [
    `Seepage: q = kH(N<sub>f</sub>/N<sub>d</sub>) = ${v.k}(10⁻⁵)(86,400)(${v.H})(${v.Nf}/${v.Nd}) = ${say(r.q)} m³/day for each meter.`,
    `Head lost in one drop: ${v.H}/${v.Nd} = ${g(r.drop)} m. Exit gradient: ${g(r.drop)}/${v.l} = ${say(r.i)}.`,
    `Critical gradient: (${v.gsat} − 9.81)/9.81 = ${g(r.critical)}.`,
    `Factor of safety: ${g(r.critical)}/${g(r.i)} = ${say(r.FS)}.`,
  ],

  refs: ['Flow net: q = kH(Nf/Nd)', 'Critical hydraulic gradient: submerged unit weight over the unit weight of water'],

  // Hand-solved: 4e-5(86,400)(5)(4/10) = 6.912; 0.5/0.8 = 0.625; 10.19/9.81 = 1.0387; 1.0387/0.625 = 1.662.
  reference_instance: { vars: { k: 4, H: 5, Nf: 4, Nd: 10, l: 0.8, gsat: 20 }, answers: ['6.91', '0.625', '1.66'] },

  status: 'verified',
  bank_version: null,
};
