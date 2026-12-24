// MSTE-DE-SINKING-001 — sensor that sinks in water with a drag in proportion to its speed: depth after a time.
// Single item. Original scenario and wording (ROADMAP §3).
import { slowFall } from '../../../js/models/slowFall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-SINKING-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Sensor that sinks in water with a drag in proportion to its speed: depth after a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 1, max: 4, step: 0.5, unit: 'm/s²' },
    vt: { min: 1, max: 2.5, step: 0.25, unit: 'm/s' },
    t: { min: 0.5, max: 3, step: 0.5, unit: 's' },
  },
  constraints: [
    { rule: 'the steady speed is not reached yet', test: (v) => v.a * v.t >= 0.8 * v.vt && v.a * v.t <= 3 * v.vt },
  ],

  stem: 'A measuring sensor is let go at rest just below the surface of a deep lake. At first it accelerates downward at {a} m/s². As a simple model, take the drag of the water in proportion to the speed, so its speed v follows dv/dt = {a}(1 − v/{vt}), with v in m/s.',

  figure: null,
  model: slowFall,
  live: null,

  items: [
    {
      ask: 'How deep below the starting point is the sensor after {t} s?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'noDrag', value: (v, r) => (v.a * v.t * v.t) / 2 },
        { name: 'steadySpeed', value: (v, r) => v.vt * v.t },
        { name: 'speedTimesTime', value: (v, r) => r.v * v.t },
        { name: 'halfSpeed', value: (v, r) => (r.v * v.t) / 2 },
        { name: 'added', value: (v, r) => v.vt * (v.t + r.T * (1 - Math.exp(-v.t / r.T))) },
        { name: 'leftOutBracket', value: (v, r) => Math.abs(v.vt * (v.t - r.T)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The solution that starts at rest is v = ${v.vt}(1 − e^−t/τ), with τ = ${v.vt}/${v.a} = ${g(r.T)} s.`,
    `The depth is the integral of v: x = ${v.vt}[t − τ(1 − e^−t/τ)].`,
    `x = ${v.vt}[${v.t} − ${g(r.T)}(1 − e^−${g(v.t / r.T)})] = ${say(r.x)} m. The speed is then ${g(r.v)} m/s.`,
  ],

  refs: ['Differential equations: motion with drag'],

  // Hand-solved: 3.86.
  reference_instance: { vars: { a: 2, vt: 2, t: 2 }, answers: ['2.27'] },

  status: 'verified',
  bank_version: null,
};
