// PSAD-EM-GEARWINCH-001 — winch with two pairs of gears: turns of the drum, speed of the load, power of the motor.
// Situation. Original scenario and wording (ROADMAP §3).
import { gearWinch } from '../../../js/models/gearWinch.js';
import { figGearWinch } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-GEARWINCH-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Winch with two pairs of gears: turns of the drum, speed of the load, power of the motor',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 700, max: 1450, step: 10, unit: 'rpm' },
    a: { min: 14, max: 20, step: 1, unit: 'teeth' },
    b: { min: 60, max: 100, step: 2, unit: 'teeth' },
    c: { min: 14, max: 22, step: 1, unit: 'teeth' },
    d: { min: 60, max: 100, step: 2, unit: 'teeth' },
    D: { min: 150, max: 350, step: 10, unit: 'mm' },
    W: { min: 2, max: 15, step: 0.5, unit: 'kN' },
    e: { min: 75, max: 92, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a drum shaft outside the second gear', test: (v) => v.b <= v.c + v.d - 4 },
    { rule: 'a common lifting speed', test: (v) => { let r; try { r = gearWinch(v); } catch { return false; } return r.v >= 15 && r.v <= 70; } },
  ],

  stem: 'The motor of a small winch turns at {n} rpm. Its gear with {a} teeth drives a gear with {b} teeth. On the shaft of this second gear, a third gear with {c} teeth drives a fourth gear with {d} teeth. The fourth gear is fixed to the drum. The rope winds on the drum at a diameter of {D} mm.',

  figure: figGearWinch,
  model: gearWinch,
  live: null,

  items: [
    {
      ask: 'How fast does the drum turn?',
      pick: 'N', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'firstPairOnly', value: (v, r) => (v.n * v.a) / v.b },
        { name: 'secondPairOnly', value: (v, r) => (v.n * v.c) / v.d },
        { name: 'ratiosAdded', value: (v, r) => v.n / (v.b / v.a + v.d / v.c) },
        { name: 'outerGears', value: (v, r) => (v.n * v.a) / v.d },
        { name: 'firstPairTwice', value: (v, r) => v.n * (v.a / v.b) ** 2 },
        { name: 'secondPairTwice', value: (v, r) => v.n * (v.c / v.d) ** 2 },
        { name: 'quarter', value: (v, r) => r.N / 4 },
        { name: 'half', value: (v, r) => r.N / 2 },
        { name: 'double', value: (v, r) => 2 * r.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'How fast does the load rise?',
      pick: 'v', unit: 'm/min', sig: 3,
      distractors: [
        { name: 'radiusForDiameter', value: (v, r) => r.v / 2 },
        { name: 'twoPi', value: (v, r) => 2 * r.v },
        { name: 'piLeftOut', value: (v, r) => r.v / Math.PI },
        { name: 'firstPairOnly', value: (v, r) => (Math.PI * v.D * v.n * v.a) / (1000 * v.b) },
        { name: 'radiusWithoutPi', value: (v, r) => (r.N * v.D) / 2000 },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.v },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.v },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
    {
      ask: 'What power must the motor give to lift {W} kN at this speed? The efficiency of the gears and the drum together is {e}%.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'noLoss', value: (v, r) => (v.W * r.v) / 60 },
        { name: 'lossTurnedAround', value: (v, r) => (v.W * r.v * v.e) / 6000 },
        { name: 'radiusForDiameter', value: (v, r) => r.P / 2 },
        { name: 'double', value: (v, r) => 2 * r.P },
        { name: 'lossAddedOnly', value: (v, r) => ((v.W * r.v) / 60) * (2 - v.e / 100) },
        { name: 'lossTwice', value: (v, r) => (v.W * r.v) / (60 * (v.e / 100) ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Each pair of gears slows the turning by the ratio of the teeth: N = ${v.n}(${v.a}/${v.b})(${v.c}/${v.d}) = ${say(r.N)} rpm.`,
    `In one turn the drum winds up π(${v.D / 1000}) = ${g((Math.PI * v.D) / 1000)} m of rope. v = ${g(r.N)}(${g((Math.PI * v.D) / 1000)}) = ${say(r.v)} m/min.`,
    `The load needs Wv = ${v.W}(${g(r.v)}/60) = ${g((v.W * r.v) / 60)} kW. The motor must also cover the losses: ${g((v.W * r.v) / 60)}/${g(v.e / 100)} = ${say(r.P)} kW. A slower drum needs less power for the same load, but the lift takes longer.`,
  ],

  refs: ['Engineering mechanics: gears and power'],

  // Hand-solved: 960/20 = 48; x 0.785398 = 37.6991; 6(0.628319)/0.9 = 4.18879.
  reference_instance: { vars: { n: 960, a: 16, b: 80, c: 18, d: 72, D: 250, W: 6, e: 90 }, answers: ['48.0', '37.7', '4.19'] },

  status: 'verified',
  bank_version: null,
};
