// PSAD-EM-AXLESHIFT-001 — truck that brakes: rear axle at rest, front axle with all brakes, deceleration with the rear brakes alone.
// Situation. Original scenario and wording (ROADMAP §3).
import { brakedTruck } from '../../../js/models/brakedTruck.js';
import { figBrakedTruck } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-AXLESHIFT-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Truck that brakes: rear axle at rest, front axle with all brakes, deceleration with the rear brakes alone',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 6, max: 20, step: 0.5, unit: 't' },
    b: { min: 3.4, max: 5.4, step: 0.1, unit: 'm' },
    c: { min: 1.2, max: 2.4, step: 0.05, unit: 'm' },
    h: { min: 1, max: 1.7, step: 0.05, unit: 'm' },
    u: { min: 0.5, max: 0.75, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the rear axle carries more', test: (v) => v.c >= 0.3 * v.b && v.c <= 0.46 * v.b },
    { rule: 'the shift is clear', test: (v) => v.u * v.h >= 0.15 * v.b },
  ],

  stem: 'A loaded truck has a mass of {m} t. Its axles are {b} m apart. The center of gravity is {c} m in front of the rear axle and {h} m above the level road. The friction coefficient between the tires and the road is {u}. Use g = 9.81 m/s², and neglect the springs and the turning parts of the wheels.',

  figure: figBrakedTruck,
  model: brakedTruck,
  live: null,

  items: [
    {
      ask: 'Determine the load on the rear axle while the truck stands still.',
      pick: 'Rr', unit: 'kN', sig: 3,
      distractors: [
        { name: 'frontAxle', value: (v, r) => r.Rf },
        { name: 'half', value: (v, r) => r.W / 2 },
        { name: 'braked', value: (v, r) => r.W - r.Nf },
        { name: 'rearBrakesOnly', value: (v, r) => r.Nr },
        { name: 'allOfIt', value: (v, r) => r.W },
        { name: 'otherWay', value: (v, r) => (r.W * (v.c + v.u * v.h)) / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Rr) >= 0.03 * r.Rr,
    },
    {
      ask: 'The driver brakes all wheels, and they are all just about to slide. Determine the load on the front axle.',
      pick: 'Nf', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atRest', value: (v, r) => r.Rf },
        { name: 'rearAxle', value: (v, r) => r.W - r.Nf },
        { name: 'half', value: (v, r) => r.W / 2 },
        { name: 'noFriction', value: (v, r) => (r.W * (v.c + v.h)) / v.b },
        { name: 'halfHeight', value: (v, r) => (r.W * (v.c + (v.u * v.h) / 2)) / v.b },
        { name: 'restRear', value: (v, r) => r.Rr },
        { name: 'wrongEnd', value: (v, r) => (r.W * (v.b - v.c + v.u * v.h)) / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Nf) >= 0.03 * r.Nf,
    },
    {
      ask: 'The front brakes fail. What is the greatest deceleration that the rear brakes alone can give the truck?',
      pick: 'a', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'allWheels', value: (v, r) => 9.81 * v.u },
        { name: 'loadAtRest', value: (v, r) => (9.81 * v.u * (v.b - v.c)) / v.b },
        { name: 'wrongSign', value: (v, r) => (9.81 * v.u * (v.b - v.c)) / (v.b - v.u * v.h) },
        { name: 'frontBrakes', value: (v, r) => (9.81 * v.u * v.c) / (v.b - v.u * v.h) },
        { name: 'shiftOfAllBrakes', value: (v, r) => (9.81 * v.u * (v.b - v.c - v.u * v.h)) / v.b },
        { name: 'half', value: (v, r) => 4.905 * v.u },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
  ],

  solution: (v, r) => [
    `W = ${v.m}(9.81) = ${g(r.W)} kN. Moments about the front axle: R(${v.b}) = ${g(r.W)}(${v.b} − ${v.c}), so R = ${say(r.Rr)} kN.`,
    `The friction on all wheels is μW = ${g(v.u * r.W)} kN. It acts at the road, ${v.h} m below the center of gravity, and tips the truck forward. Take moments about the rear contact point with the inertia force μW at the center of gravity: N(${v.b}) = ${g(r.W)}[${v.c} + ${v.u}(${v.h})], so N = ${say(r.Nf)} kN. At rest it was ${g(r.Rf)} kN.`,
    `Now only the rear wheels brake: ma = μN<sub>r</sub>. Moments about the front contact point give N<sub>r</sub>(${v.b}) = W(${v.b} − ${v.c}) − ma(${v.h}), so N<sub>r</sub> = W(${v.b} − ${v.c})/[${v.b} + ${v.u}(${v.h})] = ${g(r.Nr)} kN. a = μg(N<sub>r</sub>/W) = ${say(r.a)} m/s². This is only ${g((100 * r.a) / (9.81 * v.u))}% of what all wheels can do, because the rear axle carries only a part of the weight, and the braking takes even more load off it.`,
  ],

  refs: ['Engineering mechanics: plane motion of a rigid body'],

  // Hand-solved: 12 t: 117.72; b 4, c 1.6, h 1.2, 0.7: 70.632; 117.72(1.6 + 0.84)/4 = 71.8092; 9.81(0.7)(2.4)/4.84.
  reference_instance: { vars: { m: 12, b: 4.2, c: 1.7, h: 1.25, u: 0.6 }, answers: ['70.1', '68.7', '2.97'] },

  status: 'verified',
  bank_version: null,
};
