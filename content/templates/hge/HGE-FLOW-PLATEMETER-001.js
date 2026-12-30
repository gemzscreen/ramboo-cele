// HGE-FLOW-PLATEMETER-001 — orifice plate in a pipe with a mercury gauge: difference of pressure, flow, reading at another flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { plateMeter } from '../../../js/models/plateMeter.js';
import { figPlateMeter } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PLATEMETER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Orifice plate in a pipe with a mercury gauge: difference of pressure, flow, reading at another flow',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 150, max: 400, step: 25, unit: 'mm' },
    d: { min: 75, max: 250, step: 5, unit: 'mm' },
    G: { min: 80, max: 500, step: 10, unit: 'mm' },
    C: { min: 0.6, max: 0.64, step: 0.01, unit: '' },
    F: { min: 10, max: 200, step: 5, unit: 'L/s' },
  },
  constraints: [
    { rule: 'usual size of the hole', test: (v) => v.d >= 0.45 * v.D && v.d <= 0.7 * v.D },
    { rule: 'another flow of a like size', test: (v) => { let r; try { r = plateMeter(v); } catch { return false; } return (v.F >= 0.6 * r.Q && v.F <= 0.88 * r.Q) || (v.F >= 1.12 * r.Q && v.F <= 1.4 * r.Q); } },
  ],

  stem: 'Water flows through a horizontal pipe with an inside diameter of {D} mm. A thin plate with a round hole of {d} mm is set in the pipe to measure the flow. The two legs of a U-tube with mercury (specific gravity 13.6) are connected just before and after the plate, and water fills the tubes above the mercury. The gauge shows a difference of {G} mm. The coefficient of discharge is {C}, to be used with the area of the hole and with the speed of approach counted. The unit weight of water is 9.81 kN/m³.',

  figure: figPlateMeter,
  model: plateMeter,
  live: null,

  items: [
    {
      ask: 'Determine the difference of pressure across the plate.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'mercuryOnly', value: (v, r) => (9.81 * 13.6 * v.G) / 1000 },
        { name: 'added', value: (v, r) => (9.81 * 14.6 * v.G) / 1000 },
        { name: 'water', value: (v, r) => (9.81 * v.G) / 1000 },
        { name: 'halfReading', value: (v, r) => r.p / 2 },
        { name: 'head', value: (v, r) => r.h },
        { name: 'twice', value: (v, r) => 2 * r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the flow.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'ideal', value: (v, r) => r.Q / v.C },
        { name: 'noApproach', value: (v, r) => r.Q * Math.sqrt(1 - (v.d / v.D) ** 4) },
        { name: 'pipeArea', value: (v, r) => r.Q * (v.D / v.d) ** 2 },
        { name: 'squareRatio', value: (v, r) => (r.Q * Math.sqrt(1 - (v.d / v.D) ** 4)) / Math.sqrt(1 - (v.d / v.D) ** 2) },
        { name: 'mercuryOnly', value: (v, r) => r.Q * Math.sqrt(13.6 / 12.6) },
        { name: 'coefficientTwice', value: (v, r) => r.Q * v.C },
        { name: 'noTwo', value: (v, r) => r.Q / Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.018 * r.Q,
    },
    {
      ask: 'Which reading would the gauge show at a flow of {F} L/s?',
      pick: 'R', unit: 'mm', sig: 3,
      distractors: [
        { name: 'firstPower', value: (v, r) => (v.G * v.F) / r.Q },
        { name: 'turned', value: (v, r) => v.G * (r.Q / v.F) ** 2 },
        { name: 'root', value: (v, r) => v.G * Math.sqrt(v.F / r.Q) },
        { name: 'same', value: (v, r) => v.G },
        { name: 'cube', value: (v, r) => v.G * (v.F / r.Q) ** 3 },
        { name: 'half', value: (v, r) => r.R / 2 },
        { name: 'turnedFirst', value: (v, r) => (v.G * r.Q) / v.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `In the leg after the plate the mercury stands higher by ${v.G} mm, with water beside it in the other leg. Δp = (13.6 − 1)(9.81)(${v.G / 1000}) = ${say(r.p)} kPa, a head of ${g(r.h)} m of water.`,
    `Q = CA√(2gh)/√(1 − (d/D)⁴) = ${v.C}(${g(r.a)})√(19.62 × ${g(r.h)})/√(1 − ${g((v.d / v.D) ** 4)}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `The reading grows with the square of the flow: ${v.G}(${v.F}/${g(r.Q)})² = ${say(r.R)} mm. At small flows the reading gets very small, so such a meter is not exact there.`,
  ],

  refs: ['Fluid flow: orifice meter'],

  // Hand-solved: 200 and 100 mm, 250 mm, 0.62, 30 L/s: 30.90; 39.54; 143.9.
  reference_instance: { vars: { D: 200, d: 100, G: 250, C: 0.62, F: 30 }, answers: ['30.9', '39.5', '144'] },

  status: 'verified',
  bank_version: null,
};
