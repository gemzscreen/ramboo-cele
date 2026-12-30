// PSAD-EM-FORKLIFT-001 — forklift with a load: force on the rear wheels, load that tips it, braking that lifts the rear wheels.
// Situation. Original scenario and wording (ROADMAP §3).
import { forkliftTip } from '../../../js/models/forkliftTip.js';
import { figForklift } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-FORKLIFT-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Forklift with a load: force on the rear wheels, load that tips it, braking that lifts the rear wheels',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 30, max: 60, step: 2, unit: 'kN' },
    P: { min: 8, max: 26, step: 1, unit: 'kN' },
    L: { min: 1.6, max: 2.2, step: 0.1, unit: 'm' },
    b: { min: 0.9, max: 1.4, step: 0.1, unit: 'm' },
    a: { min: 0.9, max: 1.3, step: 0.1, unit: 'm' },
    ht: { min: 0.6, max: 0.9, step: 0.1, unit: 'm' },
    hp: { min: 1, max: 2.4, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the center of the truck is well between the wheels', test: (v) => v.b >= 0.5 * v.L && v.b <= 0.75 * v.L },
    { rule: 'the load is safe at rest and tips under braking of 1.5 to 6.5 m/s²', test: (v) => { let r; try { r = forkliftTip(v); } catch { return false; } return v.P * v.a >= 0.25 * v.W * v.b && v.P * v.a <= 0.7 * v.W * v.b && r.d >= 1.5 && r.d <= 6.5; } },
  ],

  stem: 'A forklift weighs {W} kN. Its wheels are {L} m apart from front to rear, and its center of gravity lies {b} m behind the front wheels and {ht} m above the floor. On the fork it carries {P} kN whose center is {a} m in front of the front wheels and {hp} m above the floor. Use g = 9.81 m/s².',

  figure: figForklift,
  model: forkliftTip,
  live: null,

  items: [
    {
      ask: 'Determine the force of the floor on the two rear wheels together when the forklift stands still.',
      pick: 'Rr', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutLoad', value: (v, r) => (v.W * v.b) / v.L },
        { name: 'addedLoad', value: (v, r) => (v.W * v.b + v.P * v.a) / v.L },
        { name: 'frontWheels', value: (v, r) => r.Rf },
        { name: 'usedOtherArm', value: (v, r) => Math.abs((v.W * (v.L - v.b) - v.P * v.a) / v.L) },
        { name: 'oneWheel', value: (v, r) => r.Rr / 2 },
        { name: 'subtractedLoad', value: (v, r) => Math.abs((v.W * v.b) / v.L - v.P) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Rr) >= 0.03 * r.Rr,
    },
    {
      ask: 'What total load on the fork, with its center at the same place, would just lift the rear wheels when the forklift stands still?',
      pick: 'Pm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveExtra', value: (v, r) => r.Pm - v.P },
        { name: 'usedFrontArm', value: (v, r) => (v.W * v.L) / v.a },
        { name: 'usedOtherArm', value: (v, r) => (v.W * (v.L - v.b)) / v.a },
        { name: 'invertedArms', value: (v, r) => (v.W * v.a) / v.b },
        { name: 'usedWholeBase', value: (v, r) => (v.W * v.b) / (v.a + v.b) },
        { name: 'ownWeight', value: (v, r) => v.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pm) >= 0.03 * r.Pm,
    },
    {
      ask: 'With the load of {P} kN, what braking on a level floor would just lift the rear wheels while the forklift drives forward?',
      pick: 'd', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'leftOutLoadHeight', value: (v, r) => (9.81 * (v.W * v.b - v.P * v.a)) / (v.W * v.ht) },
        { name: 'leftOutLoadMoment', value: (v, r) => (9.81 * v.W * v.b) / (v.W * v.ht + v.P * v.hp) },
        { name: 'sameHeight', value: (v, r) => (9.81 * (v.W * v.b - v.P * v.a)) / ((v.W + v.P) * v.ht) },
        { name: 'swappedHeights', value: (v, r) => (9.81 * (v.W * v.b - v.P * v.a)) / (v.W * v.hp + v.P * v.ht) },
        { name: 'onlyLoadHeight', value: (v, r) => (9.81 * (v.W * v.b - v.P * v.a)) / (v.P * v.hp) },
        { name: 'addedLoadMoment', value: (v, r) => (9.81 * (v.W * v.b + v.P * v.a)) / (v.W * v.ht + v.P * v.hp) },
        { name: 'usedMeanHeight', value: (v, r) => (9.81 * (v.W * v.b - v.P * v.a)) / ((v.W + v.P) * v.hp) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `Moments about the front wheels: R(${v.L}) = ${v.W}(${v.b}) − ${v.P}(${v.a}) = ${g(v.W * v.b - v.P * v.a)} kN·m, so R = ${say(r.Rr)} kN.`,
    `The rear wheels lift when the two moments are equal: P(${v.a}) = ${v.W}(${v.b}), P = ${say(r.Pm)} kN. The rated load of a forklift is far below this.`,
    `While braking, each weight also pushes forward with (a/g) times itself at its own height. The rear wheels lift when (a/g)[${v.W}(${v.ht}) + ${v.P}(${v.hp})] = ${g(v.W * v.b - v.P * v.a)}. So a = 9.81(${g(v.W * v.b - v.P * v.a)})/${g(v.W * v.ht + v.P * v.hp)} = ${say(r.d)} m/s². This is why loads are carried low.`,
  ],

  refs: ['Engineering mechanics: equilibrium of rigid bodies, inertia forces'],

  // Hand-solved: 30/2 = 15; 48; 4.60.
  reference_instance: { vars: { W: 40, P: 18, L: 2, b: 1.2, a: 1, ht: 0.7, hp: 2 }, answers: ['15.0', '48.0', '4.60'] },

  status: 'verified',
  bank_version: null,
};
