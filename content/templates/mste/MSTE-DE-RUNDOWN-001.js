// MSTE-DE-RUNDOWN-001 — wheel that stops by friction and drag: time to stop.
// Single item. Original scenario and wording (ROADMAP §3).
import { runDown } from '../../../js/models/runDown.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-RUNDOWN-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Wheel that stops by friction and drag: time to stop',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    I: { min: 20, max: 160, step: 5, unit: 'kg·m²' },
    c: { min: 6, max: 30, step: 1, unit: 'N·m' },
    k: { min: 0.2, max: 1.2, step: 0.05, unit: 'N·m·s' },
    n: { min: 150, max: 600, step: 10, unit: 'rpm' },
  },
  constraints: [
    { rule: 'drag and friction both count', test: (v) => { let r; try { r = runDown(v); } catch { return false; } return v.k * r.w0 >= 0.6 * v.c && v.k * r.w0 <= 4 * v.c; } },
  ],

  stem: 'The power of a large fan is switched off while the fan turns at {n} rpm. Its moment of inertia is {I} kg·m². The bearings hold it back with a constant torque of {c} N·m, and the air with a torque of {k}ω, in N·m, where ω is the speed in rad/s. So I dω/dt = −({c} + {k}ω).',

  figure: null,
  model: runDown,
  live: null,

  items: [
    {
      ask: 'How long does the fan need to stop?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'frictionOnly', value: (v, r) => (v.I * r.w0) / v.c },
        { name: 'firstTorque', value: (v, r) => (v.I * r.w0) / (v.c + v.k * r.w0) },
        { name: 'meanTorque', value: (v, r) => (v.I * r.w0) / (v.c + (v.k * r.w0) / 2) },
        { name: 'rpmKept', value: (v, r) => (v.I / v.k) * Math.log(1 + (v.k * v.n) / v.c) },
        { name: 'commonLog', value: (v, r) => (v.I / v.k) * Math.log10(1 + (v.k * r.w0) / v.c) },
        { name: 'noLog', value: (v, r) => v.I / v.k },
        { name: 'oneLeftOut', value: (v, r) => (v.I / v.k) * Math.log((v.k * r.w0) / v.c) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `ω<sub>0</sub> = 2π(${v.n})/60 = ${g(r.w0)} rad/s. Separate the variables: dt = −I dω/(c + kω). From ω<sub>0</sub> down to 0 this gives t = (I/k) ln[(c + kω<sub>0</sub>)/c] = (${v.I}/${v.k}) ln[1 + ${v.k}(${g(r.w0)})/${v.c}] = ${g(v.I / v.k)} ln(${g(1 + (v.k * r.w0) / v.c)}) = ${say(r.t)} s. With the air alone the speed would only come closer and closer to zero. The bearings are what stops the fan.`,
  ],

  refs: ['Differential equations: separable equations'],

  // Hand-solved: 80, 12, 0.6, 400 rpm: 41.8879 rad/s: 133.333 ln(1 + 2.094395) = 150.61.
  reference_instance: { vars: { I: 80, c: 12, k: 0.6, n: 400 }, answers: ['151'] },

  status: 'verified',
  bank_version: null,
};
