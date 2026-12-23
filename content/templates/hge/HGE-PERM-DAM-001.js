// HGE-PERM-DAM-001 — flow net under a concrete dam: seepage, pressure under the heel, uplift.
// Situation. Original scenario and wording (ROADMAP §3).
import { damFlowNet } from '../../../js/models/damFlowNet.js';
import { figDamNet } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-DAM-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.flow-nets',
  archetype: 'Flow net under a concrete dam: seepage, pressure under the heel, uplift',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 5, max: 12, step: 0.5, unit: 'm' },
    k: { min: 2, max: 20, step: 2, unit: '10⁻³ mm/s' },
    nf: { min: 3, max: 5, step: 1, unit: 'channels' },
    nd: { min: 10, max: 16, step: 1, unit: 'drops' },
    a: { min: 1, max: 3, step: 1, unit: 'drops' },
    b: { min: 7, max: 14, step: 1, unit: 'drops' },
    D: { min: 1, max: 2, step: 0.25, unit: 'm' },
    B: { min: 8, max: 20, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the drops before the heel and after the toe are equal, as the section is symmetrical', test: (v) => v.nd - v.b === v.a },
    { rule: 'three drops at the heel only for a deeper or narrower base', test: (v) => v.a < 3 || v.D / v.B >= 0.1 },
    { rule: 'the base is 1.4 to 2.5 times as wide as the head', test: (v) => v.B >= 1.4 * v.H && v.B <= 2.5 * v.H },
  ],

  stem: 'A concrete dam with a flat base {B} m wide stands on fine sand with k = {k} × 10⁻³ mm/s. The base is {D} m below the level ground. The reservoir is {H} m deep above the ground, and downstream the water stands at the level of the ground. The flow net has {nf} flow channels and {nd} equal drops of head. {a} of the drops are used up at the heel of the base and {b} at its toe.',

  figure: figDamNet,
  model: damFlowNet,
  live: null,

  items: [
    {
      ask: 'Determine the seepage under each meter of the dam in one day.',
      pick: 'q', unit: 'm³', sig: 3,
      distractors: [
        { name: 'swappedCounts', value: (v, r) => (r.q * v.nd * v.nd) / (v.nf * v.nf) },
        { name: 'leftOutChannels', value: (v, r) => r.q / v.nf },
        { name: 'leftOutDrops', value: (v, r) => r.q * v.nd },
        { name: 'countedLines', value: (v, r) => (r.q * v.nd * (v.nf + 1)) / (v.nf * (v.nd + 1)) },
      ],
    },
    {
      ask: 'Determine the water pressure under the heel of the base.',
      pick: 'uh', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDepth', value: (v, r) => 9.81 * r.h1 },
        { name: 'leftOutDrops', value: (v, r) => 9.81 * (v.H + v.D) },
        { name: 'usedDropsUsed', value: (v, r) => 9.81 * ((v.H * v.a) / v.nd + v.D) },
        { name: 'subtractedDepth', value: (v, r) => 9.81 * (r.h1 - v.D) },
        { name: 'gaveToe', value: (v, r) => r.ut },
      ],
    },
    {
      ask: 'Determine the uplift on each meter of the dam, with a pressure that varies in a straight line from heel to toe.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHeelPressure', value: (v, r) => r.uh * v.B },
        { name: 'leftOutDepth', value: (v, r) => (9.81 * (r.h1 + r.h2) * v.B) / 2 },
        { name: 'tookTriangle', value: (v, r) => (r.uh * v.B) / 2 },
        { name: 'usedFullHead', value: (v, r) => 9.81 * (v.H + v.D) * v.B },
        { name: 'usedDifference', value: (v, r) => ((r.uh - r.ut) * v.B) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `q = kH(N<sub>f</sub>/N<sub>d</sub>) = ${v.k} × 10⁻⁶(${v.H})(${v.nf}/${v.nd})(86 400) = ${say(r.q)} m³ a day for each meter.`,
    `Each drop takes ${v.H}/${v.nd} = ${g(v.H / v.nd)} m. At the heel ${v.H} − ${v.a}(${g(v.H / v.nd)}) = ${g(r.h1)} m of head is left above the downstream level.`,
    `The base is ${v.D} m below that level: u = 9.81(${g(r.h1)} + ${v.D}) = ${say(r.uh)} kPa.`,
    `At the toe ${v.H} − ${v.b}(${g(v.H / v.nd)}) = ${g(r.h2)} m is left: u = 9.81(${g(r.h2)} + ${v.D}) = ${g(r.ut)} kPa.`,
    `Uplift = (${g(r.uh)} + ${g(r.ut)})(${v.B})/2 = ${say(r.U)} kN for each meter.`,
  ],

  refs: ['Seepage: flow nets, q = kH(N<sub>f</sub>/N<sub>d</sub>)'],

  // Hand-solved: 6e-6(8)(1/3)(86 400) = 1.382; 9.81(6.667 + 1.5) = 80.1; (80.115 + 27.795)(12)/2 = 647.
  reference_instance: { vars: { H: 8, k: 6, nf: 4, nd: 12, a: 2, b: 10, D: 1.5, B: 12 }, answers: ['1.38', '80.1', '647'] },

  status: 'verified',
  bank_version: null,
};
