// HGE-FLOW-JETHOLE-001 — hole in a tank, tested by the path of the jet: coefficient of velocity, of contraction, head lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { jetHole } from '../../../js/models/jetHole.js';
import { figJetHole } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-JETHOLE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Hole in a tank, tested by the path of the jet: coefficient of velocity, of contraction, head lost',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 40, max: 60, step: 5, unit: 'mm' },
    h: { min: 1.2, max: 3, step: 0.1, unit: 'm' },
    x: { min: 1.4, max: 3, step: 0.05, unit: 'm' },
    y: { min: 0.4, max: 1.2, step: 0.05, unit: 'm' },
    Q: { min: 4, max: 12, step: 0.1, unit: 'L/s' },
  },
  constraints: [
    { rule: 'a sharp-edged hole', test: (v) => { let r; try { r = jetHole(v); } catch { return false; } return r.Cv >= 0.935 && r.Cv <= 0.985 && r.Cc >= 0.59 && r.Cc <= 0.69; } },
  ],

  stem: 'A round, sharp-edged hole of {d} mm in the side of an open tank is tested. The water surface is kept {h} m above the center of the hole. The jet leaves level. From the narrowest section of the jet, just outside the hole, the center of the jet travels {x} m level while it falls {y} m. A bucket and a watch give a flow of {Q} L/s. Neglect the drag of the air.',

  figure: figJetHole,
  model: jetHole,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of velocity of the hole.',
      pick: 'Cv', unit: '', sig: 3,
      distractors: [
        { name: 'squared', value: (v, r) => r.Cv * r.Cv },
        { name: 'squareRoot', value: (v, r) => Math.sqrt(r.Cv) },
        { name: 'discharge', value: (v, r) => r.Cd },
        { name: 'contraction', value: (v, r) => r.Cc },
        { name: 'noTwoInFall', value: (v, r) => r.Cv / Math.SQRT2 },
        { name: 'noLoss', value: (v, r) => 1 },
        { name: 'headToThePoint', value: (v, r) => v.x / (2 * Math.sqrt(v.y * (v.h + v.y))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Cv) >= 0.012 * r.Cv,
    },
    {
      ask: 'Determine the coefficient of contraction.',
      pick: 'Cc', unit: '', sig: 3,
      distractors: [
        { name: 'discharge', value: (v, r) => r.Cd },
        { name: 'multiplied', value: (v, r) => r.Cd * r.Cv },
        { name: 'squareRoot', value: (v, r) => Math.sqrt(r.Cd) },
        { name: 'velocity', value: (v, r) => r.Cv },
        { name: 'diameters', value: (v, r) => Math.sqrt(r.Cc) },
        { name: 'byTheSquare', value: (v, r) => r.Cd / r.Cv ** 2 },
        { name: 'byTheCube', value: (v, r) => r.Cd / r.Cv ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Cc) >= 0.012 * r.Cc,
    },
    {
      ask: 'How much head is lost in the hole?',
      pick: 'l', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstPower', value: (v, r) => v.h * (1 - r.Cv) },
        { name: 'contraction', value: (v, r) => v.h * (1 - r.Cc) },
        { name: 'discharge', value: (v, r) => v.h * (1 - r.Cd * r.Cd) },
        { name: 'ofTheJet', value: (v, r) => v.h * (1 / r.Cv ** 2 - 1) },
        { name: 'velocityHead', value: (v, r) => v.h * r.Cv * r.Cv },
        { name: 'double', value: (v, r) => 2 * r.l },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.05 * r.l,
    },
  ],

  solution: (v, r) => [
    `The fall takes t = √(2 × ${v.y}/9.81) = ${g(Math.sqrt((2 * v.y) / 9.81))} s, so the jet leaves at ${v.x}/${g(Math.sqrt((2 * v.y) / 9.81))} = ${g(r.v)} m/s. Without loss it would be √[2(9.81)(${v.h})] = ${g(r.t)} m/s. C<sub>v</sub> = ${say(r.Cv)}.`,
    `Flow without loss or contraction: (π/4)(${v.d / 1000})²(${g(r.t)}) = ${g(v.Q / r.Cd)} L/s. C<sub>d</sub> = ${v.Q}/${g(v.Q / r.Cd)} = ${g(r.Cd)}. C<sub>c</sub> = C<sub>d</sub>/C<sub>v</sub> = ${say(r.Cc)}: the jet has only this share of the area of the hole.`,
    `Head left in the jet: ${g(r.v)}²/[2(9.81)] = ${g(v.h - r.l)} m. Lost: ${v.h} − ${g(v.h - r.l)} = ${say(r.l)} m. Most of the loss of flow is caused by the contraction, not by lost energy. A rounded edge removes the contraction.`,
  ],

  refs: ['Fluid flow: orifices, coefficients of velocity, contraction and discharge'],

  // Hand-solved: 50 mm, 2 m, 2.35 m, 0.75 m, 7.6 L/s: 0.959383; 0.617901/0.959383 = 0.644061; 0.159167.
  reference_instance: { vars: { d: 50, h: 2, x: 2.35, y: 0.75, Q: 7.6 }, answers: ['0.959', '0.644', '0.159'] },

  status: 'verified',
  bank_version: null,
};
