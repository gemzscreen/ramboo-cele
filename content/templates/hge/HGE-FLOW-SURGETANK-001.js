// HGE-FLOW-SURGETANK-001 — surge tank after a sudden stop of the flow: rise, period, least diameter.
// Situation. Original scenario and wording (ROADMAP §3).
import { surgeTank } from '../../../js/models/surgeTank.js';
import { figSurgeTank } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SURGETANK-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Surge tank after a sudden stop of the flow: rise, period, least diameter',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 400, max: 2000, step: 50, unit: 'm' },
    Dt: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    Ds: { min: 6, max: 16, step: 0.5, unit: 'm' },
    V: { min: 1, max: 2.5, step: 0.1, unit: 'm/s' },
    Z: { min: 2, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the tank is wider than the tunnel', test: (v) => v.Ds >= 2.5 * v.Dt && v.Ds <= 6 * v.Dt },
    { rule: 'the rise is common, and more than allowed', test: (v) => { let r; try { r = surgeTank(v); } catch { return false; } return r.z >= 1.15 * v.Z && r.z <= 1.8 * v.Z && Math.abs(r.Dn / v.Ds - 1.25) >= 0.02; } },
  ],

  stem: 'A tunnel {L} m long and {Dt} m in diameter brings water from a lake to a power plant. Just before the plant stands an open surge tank {Ds} m in diameter. The water in the tunnel flows at {V} m/s when the gates of the plant suddenly close. The moving water then swings between the lake and the tank. Neglect all friction, and use g = 9.81 m/s².',

  figure: figSurgeTank,
  model: surgeTank,
  live: null,

  items: [
    {
      ask: 'What is the greatest height of the water in the tank above the level of the lake?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'diameterSquared', value: (v, r) => (r.z * v.Dt) / v.Ds },
        { name: 'noRatio', value: (v, r) => r.z * Math.sqrt(v.Dt / v.Ds) },
        { name: 'leftOutTwo', value: (v, r) => r.z / Math.SQRT2 },
        { name: 'twice', value: (v, r) => r.z * Math.SQRT2 },
        { name: 'equalAreas', value: (v, r) => v.V * r.s },
        { name: 'allowed', value: (v, r) => v.Z },
        { name: 'quarterEnergy', value: (v, r) => r.z / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.03 * r.z,
    },
    {
      ask: 'How long does one full swing take, from the lake level up, then down, and back to the lake level?',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'halfSwing', value: (v, r) => r.T / 2 },
        { name: 'pendulum', value: (v, r) => 2 * Math.PI * r.s },
        { name: 'leftOutPi', value: (v, r) => 2 * (v.Ds / v.Dt) * r.s },
        { name: 'diameterSquared', value: (v, r) => (r.T * v.Ds) / v.Dt },
        { name: 'quarterSwing', value: (v, r) => r.T / 4 },
        { name: 'rootOfRatio', value: (v, r) => r.T * Math.sqrt(v.Dt / v.Ds) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'The rise may not be more than {Z} m. What is the least diameter of the tank?',
      pick: 'Dn', unit: 'm', sig: 3,
      distractors: [
        { name: 'rootOfRatio', value: (v, r) => v.Ds * Math.sqrt(r.z / v.Z) },
        { name: 'squareOfRatio', value: (v, r) => (v.Ds * r.z ** 2) / v.Z ** 2 },
        { name: 'present', value: (v, r) => v.Ds },
        { name: 'inverted', value: (v, r) => (v.Ds * v.Z) / r.z },
        { name: 'addedDifference', value: (v, r) => v.Ds + r.z - v.Z },
        { name: 'leftOutTwo', value: (v, r) => (v.Ds * r.z * Math.SQRT2) / v.Z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Dn) >= 0.03 * r.Dn,
    },
  ],

  solution: (v, r) => [
    `The energy of motion in the tunnel lifts the water in the tank: A<sub>t</sub>LV²/2 = gA<sub>s</sub>z²/2. So z = V√[A<sub>t</sub>L/(A<sub>s</sub>g)] = V(D<sub>t</sub>/D<sub>s</sub>)√(L/g) = ${v.V}(${v.Dt}/${v.Ds})√(${v.L}/9.81) = ${say(r.z)} m. Friction would make the real rise smaller.`,
    `The water swings like a weight on a spring: T = 2π√[LA<sub>s</sub>/(gA<sub>t</sub>)] = 2π(${v.Ds}/${v.Dt})(${g(r.s)}) = ${say(r.T)} s. The water in the tunnel slows down gradually, so there is no strong water hammer in the tunnel.`,
    `The rise is inversely proportional to the diameter of the tank: D = ${v.Ds}(${g(r.z)}/${v.Z}) = ${say(r.Dn)} m.`,
  ],

  refs: ['Fluid mechanics: unsteady flow in pipes, surge tanks'],

  // Hand-solved: 1000 m: s = 10.0964; 2(3/10)(10.0964) = 6.0578; 2 pi (10/3)(10.0964) = 211.46; 10(6.0578/4) = 15.145.
  reference_instance: { vars: { L: 1000, Dt: 3, Ds: 10, V: 2, Z: 4 }, answers: ['6.06', '211', '15.1'] },

  status: 'verified',
  bank_version: null,
};
