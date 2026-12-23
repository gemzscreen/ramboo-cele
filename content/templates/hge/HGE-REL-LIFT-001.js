// HGE-REL-LIFT-001 — open tank in a hoist and on a ramp: bottom pressures, tilt of the surface.
// Situation. Original scenario and wording (ROADMAP §3).
import { liftedTank } from '../../../js/models/liftedTank.js';
import { figLiftedTank } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-LIFT-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.linear-acceleration',
  archetype: 'Open tank in a hoist and on a ramp: bottom pressures, tilt of the surface',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    a: { min: 1.5, max: 2.5, step: 0.25, unit: 'm/s²' },
    th: { min: 5, max: 15, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the surface tilts 6 degrees or more, and not as much as the ramp', test: (v) => { let r; try { r = liftedTank(v); } catch { return false; } return r.tilt >= 6 && Math.abs(r.tilt - v.th) >= 0.5; } },
  ],

  stem: 'An open tank holds water {h} m deep. It is first lifted by a hoist, then lowered, and last pulled by a truck up a straight ramp that rises {th}° from the level. Each of the three movements starts with an acceleration of {a} m/s² in the direction of the movement. Nothing spills. Water has a density of 1000 kg/m³ and g = 9.81 m/s².',

  figure: figLiftedTank,
  model: liftedTank,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at the bottom of the tank at the start of the lift.',
      pick: 'up', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutAcceleration', value: (v, r) => 9.81 * v.h },
        { name: 'subtractedAcceleration', value: (v, r) => r.down },
        { name: 'usedAccelerationOnly', value: (v, r) => v.a * v.h },
        { name: 'doubledAcceleration', value: (v, r) => v.h * (9.81 + 2 * v.a) },
      ],
    },
    {
      ask: 'Determine the gauge pressure at the bottom at the start of the lowering.',
      pick: 'down', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedAcceleration', value: (v, r) => r.up },
        { name: 'leftOutAcceleration', value: (v, r) => 9.81 * v.h },
        { name: 'doubledAcceleration', value: (v, r) => v.h * (9.81 - 2 * v.a) },
        { name: 'usedAccelerationOnly', value: (v, r) => v.a * v.h },
      ],
    },
    {
      ask: 'Determine the angle between the water surface and the level while the truck speeds up on the ramp.',
      pick: 'tilt', unit: '°', sig: 3,
      distractors: [
        { name: 'leftOutSlope', value: (v, r) => (Math.atan(v.a / 9.81) * 180) / Math.PI },
        { name: 'leftOutUprightPart', value: (v, r) => (Math.atan(r.ax / 9.81) * 180) / Math.PI },
        { name: 'subtractedUprightPart', value: (v, r) => (Math.atan(r.ax / (9.81 - r.ay)) * 180) / Math.PI },
        { name: 'gaveRamp', value: (v, r) => v.th },
        { name: 'addedRamp', value: (v, r) => r.tilt + v.th },
      ],
    },
  ],

  solution: (v, r) => [
    `Going up, the water is pushed with g + a: p = ${v.h}(9.81 + ${v.a}) = ${say(r.up)} kPa.`,
    `At the start of the lowering the acceleration is downward: p = ${v.h}(9.81 − ${v.a}) = ${say(r.down)} kPa.`,
    `On the ramp the acceleration has a level part ${v.a} cos ${v.th}° = ${g(r.ax)} m/s² and an upward part ${v.a} sin ${v.th}° = ${g(r.ay)} m/s².`,
    `tan θ = a<sub>x</sub>/(g + a<sub>y</sub>) = ${g(r.ax)}/(9.81 + ${g(r.ay)}) = ${g(r.ax / (9.81 + r.ay))}, so θ = ${say(r.tilt)}° from the level. The surface is lower at the front.`,
  ],

  refs: ['Relative equilibrium of liquids: uniform acceleration'],

  // Hand-solved: 2(11.81) = 23.6; 2(7.81) = 15.6; 1.9696/10.1573 = 0.19391, 10.97°.
  reference_instance: { vars: { h: 2, a: 2, th: 10 }, answers: ['23.6', '15.6', '11.0'] },

  status: 'verified',
  bank_version: null,
};
