// HGE-FLOW-SIPHON-001 — siphon over an embankment: velocity, discharge, vacuum at the summit.
// Situation. Original scenario and wording (ROADMAP §3).
import { siphonFlow } from '../../../js/models/siphonFlow.js';
import { figSiphon } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SIPHON-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Siphon over an embankment: velocity, discharge, vacuum at the summit',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 100, max: 250, step: 25, unit: 'mm' },
    h1: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    h2: { min: 2, max: 5, step: 0.5, unit: 'm' },
    k1: { min: 0.8, max: 1.6, step: 0.2, unit: '' },
    k2: { min: 2.4, max: 4.4, step: 0.4, unit: '' },
  },
  constraints: [
    { rule: 'the vacuum at the summit is 70 kPa or less', test: (v) => { let r; try { r = siphonFlow(v); } catch { return false; } return r.vac <= 70; } },
  ],

  stem: 'A siphon of constant bore, {d} mm, takes fresh water from a large reservoir over its embankment and lets it out into the open air. The center of the pipe at the summit is {h1} m above the water surface, and the outlet is {h2} m below the water surface. The head lost from the reservoir to the summit is {k1}v²/2g, and the head lost in the whole siphon is {k2}v²/2g, not counting the velocity head of the water as it leaves the outlet. Here v is the mean velocity in the pipe. Use g = 9.81 m/s² and γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figSiphon,
  model: siphonFlow,
  live: null,

  items: [
    {
      ask: 'Determine the mean velocity in the siphon.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => Math.sqrt(19.62 * v.h2) },
        { name: 'leftOutVelocityHead', value: (v, r) => Math.sqrt((19.62 * v.h2) / v.k2) },
        { name: 'usedHeightFromSummit', value: (v, r) => Math.sqrt((19.62 * (v.h1 + v.h2)) / (1 + v.k2)) },
        { name: 'usedLossesToSummit', value: (v, r) => Math.sqrt((19.62 * v.h2) / (1 + v.k1)) },
        { name: 'leftOutTwo', value: (v, r) => r.v / Math.sqrt(2) },
      ],
    },
    {
      ask: 'Determine the discharge of the siphon.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.Q },
        { name: 'leftOutLosses', value: (v, r) => (Math.sqrt(19.62 * v.h2) * Math.PI * v.d ** 2) / 4000 },
        { name: 'usedSquareBore', value: (v, r) => (r.v * v.d ** 2) / 1000 },
        { name: 'usedHeightFromSummit', value: (v, r) => (Math.sqrt((19.62 * (v.h1 + v.h2)) / (1 + v.k2)) * Math.PI * v.d ** 2) / 4000 },
        { name: 'usedHalfTheArea', value: (v, r) => r.Q / 2 },
      ],
    },
    {
      ask: 'By how much is the pressure at the summit below that of the air?',
      pick: 'vac', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutVelocityHead', value: (v, r) => 9.81 * (v.h1 + v.k1 * r.head) },
        { name: 'leftOutLosses', value: (v, r) => 9.81 * (v.h1 + r.head) },
        { name: 'usedHeightOnly', value: (v, r) => 9.81 * v.h1 },
        { name: 'usedAllLosses', value: (v, r) => 9.81 * (v.h1 + (1 + v.k2) * r.head) },
        { name: 'leftOutHeight', value: (v, r) => 9.81 * (1 + v.k1) * r.head },
      ],
    },
  ],

  solution: (v, r) => [
    `Energy from the water surface to the outlet: ${v.h2} = v²/2g + ${v.k2}v²/2g, so v²/2g = ${v.h2}/${g(1 + v.k2)} = ${g(r.head)} m.`,
    `v = √[2(9.81)(${g(r.head)})] = ${say(r.v)} m/s.`,
    `Q = ${g(r.v)}(π/4)(${v.d / 1000})² = ${g(r.Q / 1000)} m³/s, or ${say(r.Q)} L/s.`,
    `Energy from the water surface to the summit: 0 = p/γ + ${v.h1} + ${g(r.head)} + ${v.k1}(${g(r.head)}). p/γ = −${g(r.vac / 9.81)} m, so the pressure is ${say(r.vac)} kPa below that of the air.`,
  ],

  refs: ['Energy equation with head losses', 'Continuity: Q = Av'],

  // Hand-solved: 4/4.5 = 0.8889; v = 4.176; Q = 73.80 L/s; 9.81(1.5 + 2.2222) = 36.52.
  reference_instance: { vars: { d: 150, h1: 1.5, h2: 4, k1: 1.5, k2: 3.5 }, answers: ['4.18', '73.8', '36.5'] },

  status: 'verified',
  bank_version: null,
};
