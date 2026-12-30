// HGE-FLOW-RISER-001 — upright pipe that narrows while the water rises: speed, pressure at rest, pressure with the flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { riserTaper } from '../../../js/models/riserTaper.js';
import { figRiser } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-RISER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Upright pipe that narrows while the water rises: speed, pressure at rest, pressure with the flow',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 20, max: 110, step: 5, unit: 'L/s' },
    D: { min: 200, max: 300, step: 25, unit: 'mm' },
    d: { min: 100, max: 200, step: 25, unit: 'mm' },
    z: { min: 2, max: 6, step: 0.5, unit: 'm' },
    p: { min: 80, max: 220, step: 10, unit: 'kPa' },
    K: { min: 0.05, max: 0.25, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the pipe narrows clearly', test: (v) => v.D - v.d >= 50 },
    { rule: 'speeds and pressures of a real pipe', test: (v) => { let r; try { r = riserTaper(v); } catch { return false; } return r.v >= 2.5 && r.v <= 7 && r.P >= 15 && r.S - r.P >= 3.5; } },
  ],

  stem: 'Water rises in an upright pipe that narrows from {D} mm at gauge 1 to {d} mm at gauge 2, which is {z} m higher. Gauge 1 shows {p} kPa while the flow is {Q} L/s. Between the gauges a head of {K}v²/(2g) is lost, where v is the speed at gauge 2. The unit weight of water is 9.81 kN/m³.',

  figure: figRiser,
  model: riserTaper,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the water at gauge 2.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'below', value: (v, r) => r.V },
        { name: 'firstPower', value: (v, r) => (r.V * v.D) / v.d },
        { name: 'radius', value: (v, r) => 4 * r.v },
        { name: 'noQuarter', value: (v, r) => v.Q / 1000 / (Math.PI * (v.d / 1000) ** 2) },
        { name: 'square', value: (v, r) => v.Q / 1000 / (v.d / 1000) ** 2 },
        { name: 'mean', value: (v, r) => (r.V + r.v) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
    {
      ask: 'What pressure does gauge 2 show?',
      pick: 'P', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'atRest', value: (v, r) => r.S },
        { name: 'noLoss', value: (v, r) => r.S - (r.v ** 2 - r.V ** 2) / 2 },
        { name: 'heightAdded', value: (v, r) => r.P + 19.62 * v.z },
        { name: 'noHeight', value: (v, r) => v.p - (r.v ** 2 - r.V ** 2) / 2 - 9.81 * r.l },
        { name: 'noLowerSpeed', value: (v, r) => r.S - r.v ** 2 / 2 - 9.81 * r.l },
        { name: 'gain', value: (v, r) => r.S + (r.v ** 2 - r.V ** 2) / 2 - 9.81 * r.l },
        { name: 'lossAdded', value: (v, r) => r.S - (r.v ** 2 - r.V ** 2) / 2 + 9.81 * r.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.02 * r.P,
    },
    {
      ask: 'A closed valve above gauge 2 stops the flow, and gauge 1 still shows {p} kPa. What pressure does gauge 2 show then?',
      pick: 'S', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'same', value: (v, r) => v.p },
        { name: 'asBefore', value: (v, r) => r.P },
        { name: 'heightAdded', value: (v, r) => v.p + 9.81 * v.z },
        { name: 'halfHeight', value: (v, r) => v.p - (9.81 * v.z) / 2 },
        { name: 'speedAdded', value: (v, r) => r.S + r.v ** 2 / 2 },
        { name: 'lossTaken', value: (v, r) => r.S - 9.81 * r.l },
        { name: 'heightTwice', value: (v, r) => Math.abs(v.p - 19.62 * v.z) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.025 * r.S,
    },
  ],

  solution: (v, r) => [
    `v<sub>2</sub> = ${v.Q / 1000}/[(π/4)(${v.d / 1000})²] = ${say(r.v)} m/s, and v<sub>1</sub> = ${g(r.v)}(${v.d}/${v.D})² = ${g(r.V)} m/s.`,
    `Energy in kPa, with ρ = 1 t/m³: p<sub>2</sub> = ${v.p} − 9.81(${v.z}) − (${g(r.v)}² − ${g(r.V)}²)/2 − ${v.K}(${g(r.v)})²/2 = ${v.p} − ${g(9.81 * v.z)} − ${g((r.v ** 2 - r.V ** 2) / 2)} − ${g(9.81 * r.l)} = ${say(r.P)} kPa.`,
    `At rest only the height counts: ${v.p} − ${g(9.81 * v.z)} = ${say(r.S)} kPa. The difference of ${g(r.S - r.P)} kPa between the two states tells the flow, so two gauges on such a pipe can serve as a flow meter.`,
  ],

  refs: ['Fluid flow: energy equation'],

  // Hand-solved: 60 L/s, 200 and 150 mm, 3 m, 90 kPa, 0.1: 3.3953; 56.05; 60.57.
  reference_instance: { vars: { Q: 60, D: 200, d: 150, z: 3, p: 90, K: 0.1 }, answers: ['3.40', '56.1', '60.6'] },

  status: 'verified',
  bank_version: null,
};
