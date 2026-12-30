// PSAD-EM-BANDBRAKE-001 — band brake: pull at the slack end, force on the lever, force when the drum turns the other way.
// Situation. Original scenario and wording (ROADMAP §3).
import { bandBrake } from '../../../js/models/bandBrake.js';
import { figBandBrake } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-BANDBRAKE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Band brake: pull at the slack end, force on the lever, force when the drum turns the other way',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    T: { min: 200, max: 900, step: 50, unit: 'N·m' },
    D: { min: 300, max: 500, step: 50, unit: 'mm' },
    beta: { min: 210, max: 240, step: 10, unit: '°' },
    mu: { min: 0.2, max: 0.35, step: 0.05, unit: '' },
    a: { min: 80, max: 120, step: 10, unit: 'mm' },
    L: { min: 500, max: 900, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'a hand or a foot can work the lever', test: (v) => { let r; try { r = bandBrake(v); } catch { return false; } return r.P >= 60 && r.P <= 400; } },
  ],

  stem: 'A band brake holds the drum of a small hoist. The drum has a diameter of {D} mm, and the band touches it over {beta}°. The coefficient of friction is {mu}. One end of the band is fixed at the pivot of a lever. The other end passes a small free roller and is joined to the lever {a} mm from the pivot, where it pulls at a right angle to it. A force P acts at a right angle to the lever, {L} mm from the pivot. The load on the hoist tries to turn the drum clockwise with a torque of {T} N·m, which makes the end at the pivot the tight end. Neglect the weight of the lever.',

  figure: figBandBrake,
  model: bandBrake,
  live: null,

  items: [
    {
      ask: 'Determine the least pull in the slack end of the band that keeps the drum from turning.',
      pick: 'T2', unit: 'N', sig: 3,
      distractors: [
        { name: 'gaveTight', value: (v, r) => r.T1 },
        { name: 'gaveDifference', value: (v, r) => r.df },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.T2 / 2 },
        { name: 'usedDegreesOfHalfTurn', value: (v, r) => r.df / (Math.exp(v.mu * Math.PI) - 1) },
        { name: 'usedFlatFriction', value: (v, r) => r.df / v.mu / 2 },
        { name: 'leftOutOne', value: (v, r) => r.df / r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T2) >= 0.03 * r.T2,
    },
    {
      ask: 'Determine the least force P on the lever.',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'usedTightEnd', value: (v, r) => r.P2 },
        { name: 'usedDifference', value: (v, r) => (r.df * v.a) / v.L },
        { name: 'usedRestOfLever', value: (v, r) => (r.T2 * v.a) / (v.L - v.a) },
        { name: 'gaveSlack', value: (v, r) => r.T2 },
        { name: 'halved', value: (v, r) => r.P / 2 },
        { name: 'addedBoth', value: (v, r) => r.P + r.P2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'The rope is wound the other way, so that the same torque acts anticlockwise. Determine the least force P now.',
      pick: 'P2', unit: 'N', sig: 3,
      distractors: [
        { name: 'noChange', value: (v, r) => r.P },
        { name: 'squaredRatio', value: (v, r) => r.P2 * r.k },
        { name: 'sumOfBoth', value: (v, r) => r.P + r.P2 },
        { name: 'usedDifference', value: (v, r) => (r.df * v.a) / v.L },
        { name: 'doubledFirst', value: (v, r) => 2 * r.P },
        { name: 'usedRestOfLever', value: (v, r) => (r.T1 * v.a) / (v.L - v.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P2) >= 0.03 * r.P2,
    },
  ],

  solution: (v, r) => [
    `The band must give a torque of ${v.T} N·m: T₁ − T₂ = ${v.T}/${v.D / 2000} = ${g(r.df)} N. When the band is about to slip, T₁/T₂ = e<sup>μβ</sup> = e<sup>${v.mu} × ${g((v.beta * Math.PI) / 180)}</sup> = ${g(r.k)}. So T₂ = ${g(r.df)}/(${g(r.k)} − 1) = ${say(r.T2)} N.`,
    `Only the slack end pulls on the lever away from the pivot: P(${v.L}) = ${g(r.T2)}(${v.a}), P = ${say(r.P)} N.`,
    `Now the end on the lever is the tight end, with ${g(r.k)}(${g(r.T2)}) = ${g(r.T1)} N. P = ${g(r.T1)}(${v.a})/${v.L} = ${say(r.P2)} N, which is ${g(r.k)} times as much. A brake of this kind should be built for the direction in which the load pulls.`,
  ],

  refs: ['Engineering mechanics: belt friction, band brake'],

  // Hand-solved: 1622; 232; 660.
  reference_instance: { vars: { T: 600, D: 400, beta: 240, mu: 0.25, a: 100, L: 700 }, answers: ['1620', '232', '660'] },

  status: 'verified',
  bank_version: null,
};
