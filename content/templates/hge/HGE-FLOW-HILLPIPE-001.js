// HGE-FLOW-HILLPIPE-001 — pipeline over a hill between two reservoirs: discharge, vacuum at the top, highest hill.
// Situation. Original scenario and wording (ROADMAP §3).
import { hillPipe } from '../../../js/models/hillPipe.js';
import { figHillPipe } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-HILLPIPE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Pipeline over a hill between two reservoirs: discharge, vacuum at the top, highest hill',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 10, max: 35, step: 1, unit: 'm' },
    z: { min: 0.5, max: 3.5, step: 0.1, unit: 'm' },
    L: { min: 2, max: 7, step: 0.5, unit: 'km' },
    a: { min: 0.4, max: 2.5, step: 0.1, unit: 'km' },
    D: { min: 200, max: 500, step: 50, unit: 'mm' },
    f: { min: 0.017, max: 0.026, step: 0.001, unit: '' },
  },
  constraints: [
    { rule: 'the hilltop is on the first half of the pipe', test: (v) => v.a <= 0.45 * v.L },
    { rule: 'the water does not boil at the top, and the hill could be higher', test: (v) => { let r; try { r = hillPipe(v); } catch { return false; } return r.zm >= v.z + 0.3 && r.hf >= 1 && r.v >= 0.6 && r.v <= 2.5; } },
  ],

  stem: 'A steel pipe with a bore of {D} mm and a length of {L} km carries water from an upper reservoir over a hill to a lower reservoir. The lower water surface is {H} m below the upper one. The highest point S of the pipe is {z} m above the upper water surface, and {a} km of pipe lie between the upper reservoir and S. The Darcy friction factor is {f}. The pipe runs full. Count friction only, and neglect all velocity heads.',

  figure: figHillPipe,
  model: hillPipe,
  live: null,

  items: [
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'hillTakenOff', value: (v, r) => r.Q * Math.sqrt((v.H - v.z) / v.H) },
        { name: 'hillAdded', value: (v, r) => r.Q * Math.sqrt((v.H + v.z) / v.H) },
        { name: 'toHilltopOnly', value: (v, r) => r.Q * Math.sqrt(v.L / v.a) },
        { name: 'noTwo', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'radius', value: (v, r) => r.Q / 4 },
        { name: 'fourTimesF', value: (v, r) => r.Q / 2 },
        { name: 'noRest', value: (v, r) => r.Q * Math.sqrt(v.L / (v.L - v.a)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'By how much is the pressure of the water at S below atmospheric pressure?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'hillOnly', value: (v, r) => 9.81 * v.z },
        { name: 'frictionOnly', value: (v, r) => 9.81 * r.hf },
        { name: 'allFriction', value: (v, r) => 9.81 * (v.z + v.H) },
        { name: 'restOfPipe', value: (v, r) => 9.81 * (v.z + v.H - r.hf) },
        { name: 'difference', value: (v, r) => 9.81 * Math.abs(r.hf - v.z) },
        { name: 'absolute', value: (v, r) => Math.abs(101.3 - r.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'The pressure head in the pipe must not fall below −7 m of water. With the same pipe lengths, how high above the upper water surface could S be?',
      pick: 'zm', unit: 'm', sig: 3,
      distractors: [
        { name: 'noFriction', value: (v, r) => 7 },
        { name: 'frictionAdded', value: (v, r) => 7 + r.hf },
        { name: 'sameHill', value: (v, r) => 7 - v.z },
        { name: 'restOfPipe', value: (v, r) => Math.abs(7 - (v.H - r.hf)) },
        { name: 'halfFriction', value: (v, r) => 7 - r.hf / 2 },
        { name: 'hillAndFriction', value: (v, r) => 7 - r.hf - v.z },
        { name: 'fullVacuum', value: (v, r) => 10.33 - r.hf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.zm) >= 0.05 * r.zm,
    },
  ],

  solution: (v, r) => [
    `All of the ${v.H} m is lost in friction: fLv²/(2gD) = ${v.H}, so v = √[2(9.81)(${v.H})(${v.D / 1000})/(${v.f} × ${1000 * v.L})] = ${g(r.v)} m/s. Q = ${g(r.v)}(π/4)(${v.D / 1000})² = ${say(r.Q)} L/s. The height of the hill does not matter, as long as the pipe stays full.`,
    `Up to S the friction takes ${v.H}(${v.a}/${v.L}) = ${g(r.hf)} m. S is also ${v.z} m above the water surface, so the pressure head there is −(${v.z} + ${g(r.hf)}) = −${g(v.z + r.hf)} m, or ${say(r.p)} kPa below atmospheric pressure.`,
    `z + ${g(r.hf)} = 7 gives z = ${say(r.zm)} m. Air comes out of the water at low pressure and collects at S, so such a pipe needs a way to draw the air off, or a deeper trench.`,
  ],

  refs: ['Fluid flow: pipes between reservoirs, hydraulic grade line'],

  // Hand-solved: 20 m, 1 m, 4 km, 1 km, 300 mm, 0.02: 1.21305 m/s: 85.7456; 9.81(6) = 58.86; 2.
  reference_instance: { vars: { H: 20, z: 1, L: 4, a: 1, D: 300, f: 0.02 }, answers: ['85.7', '58.9', '2.00'] },

  status: 'verified',
  bank_version: null,
};
