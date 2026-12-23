// MSTE-NM-RK4-001 — fourth-order Runge-Kutta method: one step for a falling speed.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { rk4Step } from '../../../js/models/rk4Step.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-RK4-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Fourth-order Runge-Kutta method: one step for a falling speed',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    c: { min: 0.4, max: 1.1, step: 0.05, unit: '/s' },
    h: { min: 0.8, max: 1.4, step: 0.1, unit: 's' },
  },
  constraints: [
    { rule: 'the step is neither tiny nor too large', test: (v) => v.c * v.h >= 0.5 && v.c * v.h <= 1.3 },
  ],

  stem: 'A bag of cement slips from a scaffold into a dust chute. Its speed v, in m/s, follows dv/dt = 9.81 − {c}v, and it starts from rest.',

  figure: null,
  model: rk4Step,
  live: null,

  items: [
    {
      ask: 'Estimate its speed after {h} s with one step of the fourth-order Runge-Kutta method.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedEuler', value: (v, r) => v.h * r.k1 },
        { name: 'usedMidpointMethod', value: (v, r) => v.h * r.k2 },
        { name: 'leftOutLastSlope', value: (v, r) => (v.h * (r.k1 + 2 * r.k2 + 2 * r.k3)) / 6 },
        { name: 'usedLastSlopeOnly', value: (v, r) => v.h * r.k4 },
        { name: 'usedThirdSlopeOnly', value: (v, r) => v.h * r.k3 },
      ],
      valid: (x) => x > 0.5,
    },
  ],

  solution: (v, r) => [
    `k<sub>1</sub> = 9.81 m/s², at rest.`,
    `k<sub>2</sub> = 9.81 − ${v.c}(${v.h}/2)(${g(r.k1)}) = ${g(r.k2)}, and k<sub>3</sub> = 9.81 − ${v.c}(${v.h}/2)(${g(r.k2)}) = ${g(r.k3)}.`,
    `k<sub>4</sub> = 9.81 − ${v.c}(${v.h})(${g(r.k3)}) = ${g(r.k4)}.`,
    `v = (${v.h}/6)[${g(r.k1)} + 2(${g(r.k2)}) + 2(${g(r.k3)}) + ${g(r.k4)}] = ${say(r.v)} m/s. The exact speed is ${g(r.exact)} m/s.`,
  ],

  refs: ['Numerical methods: Runge-Kutta method of the fourth order'],

  // Hand-solved: 9.81; 9.81(1 − 0.4) = 5.886; 9.81(1 − 0.24) = 7.4556; hk3 term: 9.81 − 0.8(7.4556) = 3.8455; (9.81 + 11.772 + 14.911 + 3.8455)/6 = 6.72.
  reference_instance: { vars: { c: 0.8, h: 1 }, answers: ['6.72'] },

  status: 'verified',
  bank_version: null,
};
