// MSTE-DE-SANDBAG-001 — sandbag dropped from a helicopter, drag with the square of the speed: time to a share of the final speed.
// Single item. Original scenario and wording (ROADMAP §3).
import { quickFall } from '../../../js/models/quickFall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-SANDBAG-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Sandbag dropped from a helicopter, drag with the square of the speed: time to a share of the final speed',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 20, max: 60, step: 5, unit: 'kg' },
    c: { min: 0.1, max: 0.4, step: 0.05, unit: 'N·s²/m²' },
    p: { min: 60, max: 95, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A sandbag of {m} kg is dropped from a helicopter that stands still in the air. The drag of the air is {c}v² newtons, with the speed v in m/s. The speed comes closer and closer to a final value. Use g = 9.81 m/s².',

  figure: null,
  model: quickFall,
  live: null,

  items: [
    {
      ask: 'After what time has the bag reached {p}% of its final speed?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'linearDrag', value: (v, r) => (-r.vt * Math.log(1 - v.p / 100)) / 9.81 },
        { name: 'noDrag', value: (v, r) => (r.vt * v.p) / 981 },
        { name: 'fullSpeed', value: (v, r) => r.vt / 9.81 },
        { name: 'arcTangent', value: (v, r) => (r.vt * Math.atan(v.p / 100)) / 9.81 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `m(dv/dt) = mg − cv². The final speed makes the right side zero: v<sub>t</sub> = √(mg/c) = √[${v.m}(9.81)/${v.c}] = ${g(r.vt)} m/s.`,
    `Separate: dv/(1 − v²/v<sub>t</sub>²) = g dt. From rest this gives v = v<sub>t</sub> tanh(gt/v<sub>t</sub>).`,
    `t = (${g(r.vt)}/9.81) tanh⁻¹(${v.p / 100}) = ${g(r.vt / 9.81)}(½) ln[(1 + ${v.p / 100})/(1 − ${v.p / 100})] = ${say(r.t)} s. By then the bag has fallen ${g(r.y)} m.`,
  ],

  refs: ['Differential equations: separable equations, drag'],

  // Hand-solved: vt = sqrt(392.4/0.2) = 44.294; atanh 0.8 = 1.098612: 4.9604 s.
  reference_instance: { vars: { m: 40, c: 0.2, p: 80 }, answers: ['4.96'] },

  status: 'verified',
  bank_version: null,
};
