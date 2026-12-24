// MSTE-PHYS-CONVEYOR-001 — belt that carries gravel up: power of the motor with the push that speeds the gravel up.
// Single item. Original scenario and wording (ROADMAP §3).
import { beltPower } from '../../../js/models/beltPower.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CONVEYOR-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Belt that carries gravel up: power of the motor with the push that speeds the gravel up',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q: { min: 180, max: 720, step: 20, unit: 't/h' },
    v: { min: 2, max: 4, step: 0.5, unit: 'm/s' },
    h: { min: 2, max: 6, step: 0.5, unit: 'm' },
    e: { min: 75, max: 90, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the speed matters', test: (v) => v.v * v.v >= 0.12 * 9.81 * v.h },
  ],

  stem: 'A conveyor belt moves at a steady {v} m/s. A hopper drops {q} t of gravel per hour onto it. The gravel has no speed along the belt when it lands, and it slips until it moves with the belt. The gravel stops slipping while the belt is still level. The belt then lifts it {h} m and lets it fall off at the top. The drive has an efficiency of {e}%. Friction in the rollers is counted in this efficiency.',

  figure: null,
  model: beltPower,
  live: null,

  items: [
    {
      ask: 'What power does the motor take in?',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'liftOnly', value: (v, r) => (r.m * 9.81 * v.h) / 10 / v.e },
        { name: 'halfSquare', value: (v, r) => (r.m * (9.81 * v.h + (v.v * v.v) / 2)) / 10 / v.e },
        { name: 'leftOutEfficiency', value: (v, r) => (r.P * v.e) / 100 },
        { name: 'timesEfficiency', value: (v, r) => (r.P * v.e * v.e) / 10000 },
        { name: 'speedOnly', value: (v, r) => (r.m * v.v * v.v) / 10 / v.e },
        { name: 'doubled', value: (v, r) => 2 * r.P },
        { name: 'oneFourthMore', value: (v, r) => 1.25 * r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.025 * r.P,
    },
  ],

  solution: (v, r) => [
    `The belt takes ${v.q}/3.6 = ${g(r.m)} kg/s.`,
    `To speed the gravel up, the belt pushes with F = ${g(r.m)}(${v.v}) = ${g(r.F)} N, and the push moves at ${v.v} m/s: ${g(r.F * v.v)} W. Only half of this becomes energy of motion. The slipping turns the other half into heat.`,
    `The lift takes ${g(r.m)}(9.81)(${v.h}) = ${g(r.m * 9.81 * v.h)} W. P = (${g(r.F * v.v)} + ${g(r.m * 9.81 * v.h)})/[1000(${v.e / 100})] = ${say(r.P)} kW.`,
  ],

  refs: ['Physics: momentum, work and power'],

  // Hand-solved: 12.8.
  reference_instance: { vars: { q: 360, v: 3, h: 4, e: 80 }, answers: ['6.03'] },

  status: 'verified',
  bank_version: null,
};
