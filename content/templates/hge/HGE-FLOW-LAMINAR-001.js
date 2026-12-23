// HGE-FLOW-LAMINAR-001 — oil in laminar flow: Reynolds number, head lost, pipe that halves the loss.
// Situation. Original scenario and wording (ROADMAP §3).
import { laminarPipe } from '../../../js/models/laminarPipe.js';
import { figLaminarPipe } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-LAMINAR-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Oil in laminar flow: Reynolds number, head lost, pipe that halves the loss',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 75, max: 200, step: 25, unit: 'mm' },
    Q: { min: 2, max: 12, step: 1, unit: 'L/s' },
    nu: { min: 80, max: 300, step: 10, unit: '10⁻⁶ m²/s' },
    L: { min: 50, max: 400, step: 50, unit: 'm' },
  },
  constraints: [
    { rule: 'the flow is laminar: Re is 200 to 1800', test: (v) => { let r; try { r = laminarPipe(v); } catch { return false; } return r.Re >= 200 && r.Re <= 1800; } },
    { rule: 'the head lost is 1 to 30 m', test: (v) => { let r; try { r = laminarPipe(v); } catch { return false; } return r.hf >= 1 && r.hf <= 30; } },
  ],

  stem: 'Heavy oil with a kinematic viscosity of {nu} × 10⁻⁶ m²/s flows through a level pipe {D} mm in diameter and {L} m long. The flow is {Q} L/s. Use g = 9.81 m/s².',

  figure: figLaminarPipe,
  model: laminarPipe,
  live: null,

  items: [
    {
      ask: 'Determine the Reynolds number of the flow.',
      pick: 'Re', unit: '', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => r.Re / 2 },
        { name: 'usedCenterVelocity', value: (v, r) => 2 * r.Re },
        { name: 'usedSquareArea', value: (v, r) => (1e6 * v.Q) / (v.D * v.nu) },
        { name: 'usedDiameterForRadius', value: (v, r) => r.Re / 4 },
      ],
    },
    {
      ask: 'Determine the head lost in the pipe.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedSixteen', value: (v, r) => r.hf / 4 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.hf },
        { name: 'usedBlasius', value: (v, r) => (r.hf * 0.316) / r.Re ** 0.25 / r.f },
        { name: 'usedCenterVelocity', value: (v, r) => 4 * r.hf },
        { name: 'usedTurbulentFactor', value: (v, r) => (0.02 * v.L * r.V ** 2) / ((v.D / 1000) * 19.62) },
      ],
    },
    {
      ask: 'What diameter would halve the head lost at the same flow?',
      pick: 'D2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedSquare', value: (v, r) => v.D * Math.SQRT2 },
        { name: 'usedFifthPower', value: (v, r) => v.D * 2 ** 0.2 },
        { name: 'doubledDiameter', value: (v, r) => 2 * v.D },
        { name: 'invertedRatio', value: (v, r) => v.D / 2 ** 0.25 },
        { name: 'usedCube', value: (v, r) => v.D * 2 ** (1 / 3) },
      ],
    },
  ],

  solution: (v, r) => [
    `Mean velocity: V = 4(${v.Q / 1000})/[π(${v.D / 1000})²] = ${g(r.V)} m/s.`,
    `Re = VD/ν = ${g(r.V)}(${v.D / 1000})/(${v.nu} × 10⁻⁶) = ${say(r.Re)}. It is under 2000, so the flow is laminar.`,
    `f = 64/Re = ${g(r.f)}. h<sub>f</sub> = f(L/D)V²/(2g) = ${g(r.f)}(${v.L}/${v.D / 1000})(${g(r.V)})²/19.62 = ${say(r.hf)} m.`,
    `With f = 64ν/(VD) the loss is 128νLQ/(πgD⁴). At one flow it goes with 1/D⁴.`,
    `D = ${v.D}(2)<sup>1/4</sup> = ${say(r.D2)} mm. The wider pipe has a still lower Reynolds number, so the flow stays laminar.`,
  ],

  refs: ['Laminar flow in pipes: f = 64/Re, Hagen-Poiseuille'],

  // Hand-solved: 1.01859(0.1)/10⁻⁴ = 1020; 0.062832(1500)(1.03753)/19.62 = 4.98; 100(1.18921) = 119.
  reference_instance: { vars: { D: 100, Q: 8, nu: 100, L: 150 }, answers: ['1020', '4.98', '119'] },

  status: 'verified',
  bank_version: null,
};
