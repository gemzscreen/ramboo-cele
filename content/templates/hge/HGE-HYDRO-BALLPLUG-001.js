// HGE-HYDRO-BALLPLUG-001 — ball that closes a hole in a tank floor: volume above the floor, push of the water, pull that lifts it.
// Situation. Original scenario and wording (ROADMAP §3).
import { ballPlug } from '../../../js/models/ballPlug.js';
import { figBallPlug } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BALLPLUG-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Ball that closes a hole in a tank floor: volume above the floor, push of the water, pull that lifts it',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 240, max: 600, step: 20, unit: 'mm' },
    d: { min: 120, max: 440, step: 20, unit: 'mm' },
    H: { min: 1, max: 4, step: 0.1, unit: 'm' },
    s: { min: 1.2, max: 2.6, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the hole is 50 to 80% of the ball', test: (v) => v.d >= 0.5 * v.D && v.d <= 0.8 * v.D },
    { rule: 'the ball is well under water', test: (v) => v.H >= 1.5 * v.D / 1000 },
    { rule: 'the water clearly presses down', test: (v) => { let r; try { r = ballPlug(v); } catch { return false; } return r.F >= 0.3 * r.W; } },
  ],

  stem: 'A solid ball with a diameter of {D} mm and a specific gravity of {s} closes a round hole with a diameter of {d} mm in the thin floor of a water tank. The ball sits on the edge of the hole, and the lower part of it sticks out into the air below. The water stands {H} m above the floor. No water leaks.',

  figure: figBallPlug,
  model: ballPlug,
  live: null,

  items: [
    {
      ask: 'What volume of the ball lies above the floor?',
      pick: 'V', unit: 'L', sig: 3,
      distractors: [
        { name: 'wholeBall', value: (v, r) => r.all },
        { name: 'halfBall', value: (v, r) => r.all / 2 },
        { name: 'capOnly', value: (v, r) => r.cap },
        { name: 'capTwice', value: (v, r) => r.all - 2 * r.cap },
        { name: 'lessCylinder', value: (v, r) => r.all - (Math.PI * v.d ** 2 * (v.D / 2 - 1000 * r.x)) / 4e6 },
        { name: 'hemisphereAndCylinder', value: (v, r) => r.all / 2 + (Math.PI * v.d ** 2 * 1000 * r.x) / 4e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.012 * r.V,
    },
    {
      ask: 'With what total force does the water press the ball down?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutVolume', value: (v, r) => r.F + 9.81 * r.V },
        { name: 'buoyancyOnly', value: (v, r) => 9.81 * r.V },
        { name: 'added', value: (v, r) => r.F + 19.62 * r.V },
        { name: 'wholeBall', value: (v, r) => Math.abs(r.F + 9.81 * r.V - 9.81 * r.all) },
        { name: 'wideColumn', value: (v, r) => (9810 * Math.PI * v.D ** 2 * v.H) / 4e6 - 9.81 * r.V },
        { name: 'halfOnly', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What upward pull lifts the ball off the hole?',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'weightOnly', value: (v, r) => r.W },
        { name: 'waterOnly', value: (v, r) => r.F },
        { name: 'lessBuoyancy', value: (v, r) => Math.abs(r.P - 9.81 * r.all) },
        { name: 'inWater', value: (v, r) => r.W - 9.81 * r.all },
        { name: 'columnAndWeight', value: (v, r) => r.P + 9.81 * r.V },
        { name: 'difference', value: (v, r) => Math.abs(r.F - r.W) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The center of the ball lies √(${v.D / 2}² − ${v.d / 2}²) = ${g(1000 * r.x)} mm above the floor, so a cap ${g(v.D / 2)} − ${g(1000 * r.x)} = ${g(1000 * r.c)} mm high sticks out below. Its volume is πc²(3R − c)/3 = ${g(r.cap)} L. The whole ball has πD³/6 = ${g(r.all)} L. Above the floor: ${g(r.all)} − ${g(r.cap)} = ${say(r.V)} L.`,
    `If water also pressed on the hole from below, it would push the part above the floor up with γV = ${g(9.81 * r.V)} N. That pressure is missing. It would be γH on the area of the hole: 9810(${v.H})(π/4)(${v.d / 1000})² = ${g(r.F + 9.81 * r.V)} N. The water presses down with ${g(r.F + 9.81 * r.V)} − ${g(9.81 * r.V)} = ${say(r.F)} N.`,
    `The ball weighs 9.81(${v.s})(${g(r.all)}) = ${g(r.W)} N. The pull is ${g(r.F)} + ${g(r.W)} = ${say(r.P)} N. Once the ball is off the hole and water presses on it from all sides, the pull drops to ${g(r.W - 9.81 * r.all)} N, the weight of the ball in water.`,
  ],

  refs: ['Fluid mechanics: forces on curved surfaces'],

  // Hand-solved: 0.4 m ball, 0.24 m hole: center 0.16 up, cap 0.04 high.
  reference_instance: { vars: { D: 400, d: 240, H: 2, s: 2 }, answers: ['32.6', '568', '1230'] },

  status: 'verified',
  bank_version: null,
};
