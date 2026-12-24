// HGE-DYN-SPRINKLER-001 — sprinkler with two arms: speed of the jets, torque that holds it still, turning speed.
// Situation. Original scenario and wording (ROADMAP §3).
import { armSprinkler } from '../../../js/models/armSprinkler.js';
import { figSprinkler } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-SPRINKLER-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Sprinkler with two arms: speed of the jets, torque that holds it still, turning speed',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 0.5, max: 1.6, step: 0.1, unit: 'L/s' },
    d: { min: 7, max: 12, step: 1, unit: 'mm' },
    R: { min: 0.15, max: 0.35, step: 0.05, unit: 'm' },
    f: { min: 0.2, max: 1.5, step: 0.1, unit: 'N·m' },
  },
  constraints: [
    { rule: 'the jets are 5 to 14 m/s', test: (v) => { let r; try { r = armSprinkler(v); } catch { return false; } return r.V >= 5 && r.V <= 14; } },
    { rule: 'the friction takes 35 to 80% of the torque and the arms turn at 60 to 300 rpm', test: (v) => { let r; try { r = armSprinkler(v); } catch { return false; } return v.f >= 0.35 * r.T && v.f <= 0.8 * r.T && r.s >= 60 && r.s <= 300; } },
  ],

  stem: 'A lawn sprinkler takes in {Q} L/s of water at its middle and turns in a level plane. It has two equal arms, each {R} m long. At the end of each arm a nozzle of {d} mm points square to the arm, in the plane of turning, and both nozzles push the same way round. The water leaves each nozzle as a full jet.',

  figure: figSprinkler,
  model: armSprinkler,
  live: null,

  items: [
    {
      ask: 'How fast does the water leave the nozzles, measured from the nozzle?',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'oneNozzle', value: (v, r) => 2 * r.V },
        { name: 'radiusAsDiameter', value: (v, r) => r.V * 4 },
        { name: 'quarter', value: (v, r) => r.V / 2 },
        { name: 'leftOutPi', value: (v, r) => (500 * v.Q) / (v.d * v.d) },
        { name: 'squareHole', value: (v, r) => (500 * v.Q) / (v.d * v.d) * 1.5 },
        { name: 'fourNozzles', value: (v, r) => r.V / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'What torque keeps the arms from turning?',
      pick: 'T', unit: 'N·m', sig: 3,
      distractors: [
        { name: 'oneArm', value: (v, r) => r.T / 2 },
        { name: 'bothTwice', value: (v, r) => 2 * r.T },
        { name: 'halfSquare', value: (v, r) => (v.Q * r.V * r.V) / 2 },
        { name: 'forceOnly', value: (v, r) => v.Q * r.V },
        { name: 'wholeSpan', value: (v, r) => 4 * r.T },
        { name: 'lessFriction', value: (v, r) => r.T - v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Now the sprinkler is free to turn, the flow stays the same, and the friction in its bearing is {f} N·m. How fast does it turn?',
      pick: 's', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'noFriction', value: (v, r) => r.s0 },
        { name: 'frictionOnly', value: (v, r) => r.s0 - r.s },
        { name: 'radians', value: (v, r) => (r.s * Math.PI) / 30 },
        { name: 'rootOfShare', value: (v, r) => r.s0 * Math.sqrt(1 - v.f / r.T) },
        { name: 'turnsPerSecond', value: (v, r) => r.s / 60 },
        { name: 'halfOnly', value: (v, r) => r.s / 2 },
        { name: 'oneArmTorque', value: (v, r) => r.s0 * (1 - (0.5 * v.f) / r.T) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `Each nozzle takes half of the flow: V = (${v.Q}/2)/1000 ÷ [(π/4)(${v.d / 1000})²] = ${say(r.V)} m/s.`,
    `The water comes in without any turning and leaves with it: T = ρQVR = 1.0(${v.Q})(${g(r.V)})(${v.R}) = ${say(r.T)} N·m for both arms together.`,
    `When the arms turn, the ground sees the jets leave with V − ωR. ρQ(V − ωR)R = ${v.f} gives V − ωR = ${v.f}/[${v.Q}(${v.R})] = ${g(v.f / (v.Q * v.R))} m/s. So ω = (${g(r.V)} − ${g(v.f / (v.Q * v.R))})/${v.R} = ${g((r.s * Math.PI) / 30)} rad/s = ${say(r.s)} rpm. Without friction it would reach ${g(r.s0)} rpm, and the water would drop straight down.`,
  ],

  refs: ['Hydrodynamics: angular momentum'],

  // Hand-solved: see model check.
  reference_instance: { vars: { Q: 0.8, d: 9, R: 0.25, f: 0.8 }, answers: ['6.29', '1.26', '87.4'] },

  status: 'verified',
  bank_version: null,
};
