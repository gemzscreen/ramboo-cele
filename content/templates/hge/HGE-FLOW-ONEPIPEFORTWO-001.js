// HGE-FLOW-ONEPIPEFORTWO-001 — two pipes in a row replaced by one: length with the same loss, flow, diameter of the one pipe.
// Situation. Original scenario and wording (ROADMAP §3).
import { onePipeForTwo } from '../../../js/models/onePipeForTwo.js';
import { figPipesInRow } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-ONEPIPEFORTWO-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Two pipes in a row replaced by one: length with the same loss, flow, diameter of the one pipe',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 300, max: 1500, step: 50, unit: 'm' },
    D: { min: 250, max: 450, step: 50, unit: 'mm' },
    l: { min: 200, max: 1200, step: 50, unit: 'm' },
    d: { min: 150, max: 350, step: 50, unit: 'mm' },
    h: { min: 5, max: 30, step: 1, unit: 'm' },
    f: { min: 0.018, max: 0.025, step: 0.001, unit: '' },
  },
  constraints: [
    { rule: 'the second pipe is narrower', test: (v) => v.d <= v.D - 50 && v.d >= 0.5 * v.D },
    { rule: 'a usual speed', test: (v) => { let r; try { r = onePipeForTwo(v); } catch { return false; } return (0.004 * r.Q) / (Math.PI * (v.d / 1000) ** 2) >= 0.8 && (0.004 * r.Q) / (Math.PI * (v.d / 1000) ** 2) <= 3.5; } },
  ],

  stem: 'Two tanks are joined by {L} m of pipe with an inside diameter of {D} mm, followed by {l} m of pipe with an inside diameter of {d} mm. The water levels of the tanks differ by {h} m. The Darcy friction factor is {f} for all pipes. Count friction in the pipes only.',

  figure: figPipesInRow,
  model: onePipeForTwo,
  live: null,

  items: [
    {
      ask: 'What length of {D} mm pipe would lose as much head as the {d} mm pipe at the same flow?',
      pick: 'e', unit: 'm', sig: 3,
      distractors: [
        { name: 'fourthPower', value: (v, r) => v.l * (v.D / v.d) ** 4 },
        { name: 'area', value: (v, r) => v.l * (v.D / v.d) ** 2 },
        { name: 'diameter', value: (v, r) => (v.l * v.D) / v.d },
        { name: 'turned', value: (v, r) => v.l * (v.d / v.D) ** 5 },
        { name: 'both', value: (v, r) => v.L + r.e },
        { name: 'same', value: (v, r) => v.l },
        { name: 'sixthPower', value: (v, r) => v.l * (v.D / v.d) ** 6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the flow.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'largeOnly', value: (v, r) => r.Q * Math.sqrt((v.L + r.e) / v.L) },
        { name: 'smallOnly', value: (v, r) => r.Q * Math.sqrt((v.L + r.e) / r.e) },
        { name: 'allLarge', value: (v, r) => r.Q * Math.sqrt((v.L + r.e) / (v.L + v.l)) },
        { name: 'allSmall', value: (v, r) => r.Q * Math.sqrt((v.L + r.e) / ((v.L + v.l) * (v.D / v.d) ** 5)) },
        { name: 'noTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'radius', value: (v, r) => r.Q / 2 ** 2.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'The whole line is replaced by one pipe of the same total length. Which diameter gives the same flow?',
      pick: 'B', unit: 'mm', sig: 3,
      distractors: [
        { name: 'mean', value: (v, r) => (v.D + v.d) / 2 },
        { name: 'byLength', value: (v, r) => (v.L * v.D + v.l * v.d) / (v.L + v.l) },
        { name: 'small', value: (v, r) => v.d },
        { name: 'byArea', value: (v, r) => Math.sqrt((v.L * v.D ** 2 + v.l * v.d ** 2) / (v.L + v.l)) },
        { name: 'squareRoot', value: (v, r) => v.D * Math.sqrt((v.L + v.l) / (v.L + r.e)) },
        { name: 'large', value: (v, r) => v.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.02 * r.B,
    },
  ],

  solution: (v, r) => [
    `At one flow the loss grows with L/D⁵. Same loss: ${v.l}(${v.D}/${v.d})⁵ = ${say(r.e)} m.`,
    `The line works like ${v.L} + ${g(r.e)} = ${g(v.L + r.e)} m of ${v.D} mm pipe. h = 8fLQ²/(π²gD⁵), so Q = √[${v.h}π²(9.81)(${v.D / 1000})⁵/(8 × ${v.f} × ${g(v.L + r.e)})] = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `D⁵ = (${v.L} + ${v.l})/(${v.L}/${v.D}⁵ + ${v.l}/${v.d}⁵), so D = ${v.D}[${g(v.L + v.l)}/${g(v.L + r.e)}]<sup>1/5</sup> = ${say(r.B)} mm. The narrow pipe counts for much more than its length.`,
  ],

  refs: ['Fluid flow: equivalent pipe'],

  // Hand-solved: 600 m of 300, 400 m of 250 mm, 12 m, 0.02: 995.3; 105.2; 273.2.
  reference_instance: { vars: { L: 600, D: 300, l: 400, d: 250, h: 12, f: 0.02 }, answers: ['995', '105', '273'] },

  status: 'verified',
  bank_version: null,
};
