// HGE-FLOW-PIPETOCHOOSE-001 — pipe to be chosen between two tanks: least diameter, flow of the pipe bought, head lost at the wanted flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipeToChoose } from '../../../js/models/pipeToChoose.js';
import { figPipeToChoose } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PIPETOCHOOSE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Pipe to be chosen between two tanks: least diameter, flow of the pipe bought, head lost at the wanted flow',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 15, max: 120, step: 5, unit: 'L/s' },
    L: { min: 400, max: 2500, step: 100, unit: 'm' },
    h: { min: 4, max: 25, step: 1, unit: 'm' },
    f: { min: 0.018, max: 0.026, step: 0.001, unit: '' },
    B: { min: 150, max: 400, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the pipe bought is the next larger size', test: (v) => { let r; try { r = pipeToChoose(v); } catch { return false; } return v.B - r.D >= 4 && v.B - r.D <= 46; } },
  ],

  stem: 'Water shall flow by gravity from one open tank to another through a pipe that is {L} m long. The difference of the water levels is {h} m and stays the same. The Darcy friction factor is {f}. Count friction in the pipe only.',

  figure: figPipeToChoose,
  model: pipeToChoose,
  live: null,

  items: [
    {
      ask: 'What is the least inside diameter of the pipe for a flow of {Q} L/s?',
      pick: 'D', unit: 'mm', sig: 3,
      distractors: [
        { name: 'squareRootLaw', value: (v, r) => 1000 * ((8 * v.f * v.L * (v.Q / 1000) ** 2) / (Math.PI ** 2 * 9.81 * v.h)) ** 0.25 },
        { name: 'noEight', value: (v, r) => r.D * (1 / 8) ** 0.2 },
        { name: 'fourTimesF', value: (v, r) => r.D * 4 ** 0.2 },
        { name: 'radius', value: (v, r) => r.D / 2 },
        { name: 'noGravity', value: (v, r) => r.D * 9.81 ** 0.2 },
        { name: 'piOnce', value: (v, r) => r.D * Math.PI ** 0.2 },
        { name: 'noTwo', value: (v, r) => r.D / 2 ** 0.2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'A pipe with an inside diameter of {B} mm is bought. What flow does it give when it is fully open?',
      pick: 'q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'byArea', value: (v, r) => (v.Q * v.B ** 2) / r.D ** 2 },
        { name: 'byDiameter', value: (v, r) => (v.Q * v.B) / r.D },
        { name: 'cube', value: (v, r) => v.Q * (v.B / r.D) ** 4 },
        { name: 'radius', value: (v, r) => r.q / 4 },
        { name: 'noTwo', value: (v, r) => r.q / Math.SQRT2 },
        { name: 'wanted', value: (v, r) => v.Q },
        { name: 'double', value: (v, r) => r.q * Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.025 * r.q,
    },
    {
      ask: 'A valve holds the flow in this pipe at {Q} L/s. How much head is then lost by friction?',
      pick: 'n', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstPower', value: (v, r) => (v.h * v.Q) / r.q },
        { name: 'all', value: (v, r) => v.h },
        { name: 'valve', value: (v, r) => v.h - r.n },
        { name: 'noTwo', value: (v, r) => 2 * r.n },
        { name: 'byArea', value: (v, r) => v.h * (r.D / v.B) ** 4 },
        { name: 'thirdPower', value: (v, r) => v.h * (v.Q / r.q) ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.03 * r.n,
    },
  ],

  solution: (v, r) => [
    `All of the ${v.h} m is lost in friction: h = 8fLQ²/(π²gD⁵). D⁵ = 8(${v.f})(${v.L})(${v.Q / 1000})²/[π²(9.81)(${v.h})] = ${g((r.D / 1000) ** 5)}, so D = ${g(r.D / 1000)} m = ${say(r.D)} mm.`,
    `v = √[2(9.81)(${v.h})(${v.B / 1000})/(${v.f} × ${v.L})] = ${g(r.v)} m/s. Q = ${g(r.v)}(π/4)(${v.B / 1000})² = ${g(r.q / 1000)} m³/s = ${say(r.q)} L/s. The flow grows with the power 2.5 of the diameter.`,
    `The friction loss varies as Q²: ${v.h}(${v.Q}/${g(r.q)})² = ${say(r.n)} m. The valve takes the other ${g(v.h - r.n)} m. Pipes get rough with age, so the spare size is not lost money.`,
  ],

  refs: ['Fluid flow: Darcy-Weisbach formula, choice of a pipe'],

  // Hand-solved: 60 L/s, 1000 m, 10 m, 0.02, 250 mm: 226.4; 76.87; 6.092.
  reference_instance: { vars: { Q: 60, L: 1000, h: 10, f: 0.02, B: 250 }, answers: ['226', '76.9', '6.09'] },

  status: 'verified',
  bank_version: null,
};
