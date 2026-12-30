// PSAD-EM-ROPE-001 — rope over a fixed pipe: pull to hold, pull to lift, angle of contact needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { ropeOnPost } from '../../../js/models/ropeOnPost.js';
import { figRope } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ROPE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Rope over a fixed pipe: pull to hold, pull to lift, angle of contact needed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 1000, max: 4000, step: 100, unit: 'N' },
    mu: { min: 0.2, max: 0.35, step: 0.01, unit: '' },
    a: { min: 90, max: 270, step: 15, unit: 'deg' },
    H: { min: 60, max: 200, step: 10, unit: 'N' },
  },
  constraints: [
    { rule: 'friction changes the pull by 1.5 to 4 times', test: (v) => { let r; try { r = ropeOnPost(v); } catch { return false; } return r.k >= 1.5 && r.k <= 4; } },
    { rule: 'the angle needed is from 1 to 3.5 turns', test: (v) => { let r; try { r = ropeOnPost(v); } catch { return false; } return r.need >= 360 && r.need <= 1260; } },
  ],

  stem: 'A load of {W} N hangs from a rope that passes over a fixed horizontal steel pipe. The rope touches the pipe over an angle of {a}°, and the coefficient of friction between them is {mu}. Neglect the weight of the rope. One worker can pull on the rope with no more than {H} N.',

  figure: figRope,
  model: ropeOnPost,
  live: null,

  items: [
    {
      ask: 'Determine the least pull at the other end that keeps the load from going down.',
      pick: 'hold', unit: 'N', sig: 3,
      distractors: [
        { name: 'gavePullToLift', value: (v, r) => r.lift },
        { name: 'leftOutFriction', value: (v, r) => v.W },
        { name: 'usedSimpleFriction', value: (v, r) => v.W * (1 - v.mu) },
        { name: 'usedHalfAngle', value: (v, r) => v.W / Math.sqrt(r.k) },
        { name: 'usedDoubleAngle', value: (v, r) => v.W / r.k ** 2 },
      ],
    },
    {
      ask: 'Determine the pull needed to start lifting the load.',
      pick: 'lift', unit: 'N', sig: 3,
      distractors: [
        { name: 'gavePullToHold', value: (v, r) => r.hold },
        { name: 'leftOutFriction', value: (v, r) => v.W },
        { name: 'usedSimpleFriction', value: (v, r) => v.W * (1 + v.mu) },
        { name: 'usedHalfAngle', value: (v, r) => v.W * Math.sqrt(r.k) },
        { name: 'usedDoubleAngle', value: (v, r) => v.W * r.k ** 2 },
      ],
    },
    {
      ask: 'Determine the least angle of contact with which this worker can hold the load.',
      pick: 'need', unit: '°', sig: 3,
      distractors: [
        { name: 'usedCommonLog', value: (v, r) => (Math.log10(v.W / v.H) / v.mu) * (180 / Math.PI) },
        { name: 'addedPresentAngle', value: (v, r) => r.need + v.a },
        { name: 'subtractedPresentAngle', value: (v, r) => r.need - v.a },
        { name: 'usedRatioOfAngles', value: (v, r) => (v.a * r.hold) / v.H },
      ],
    },
  ],

  solution: (v, r) => [
    `Belt friction: the larger tension is e<sup>μβ</sup> times the smaller one. β = ${v.a}° = ${g((v.a * Math.PI) / 180)} rad, so e<sup>μβ</sup> = ${g(r.k)}.`,
    `To hold: the side of the load has the larger tension, T = ${v.W}/${g(r.k)} = ${say(r.hold)} N.`,
    `To lift: the side of the worker has the larger tension, T = ${v.W}(${g(r.k)}) = ${say(r.lift)} N.`,
    `With ${v.H} N: μβ = ln(${v.W}/${v.H}) = ${g(Math.log(v.W / v.H))}, so β = ${g(Math.log(v.W / v.H) / v.mu)} rad = ${say(r.need)}°, or ${g(r.need / 360)} turns.`,
  ],

  refs: ['Belt friction: T₁/T₂ = e^(μβ)'],

  // Hand-solved: 2000/e^0.785398 = 911.88; 2000(2.19328) = 4386.6; ln 13.333/0.25 = 10.361 rad = 593.65°.
  reference_instance: { vars: { W: 2000, mu: 0.25, a: 180, H: 150 }, answers: ['912', '4390', '594'] },

  status: 'verified',
  bank_version: null,
};
