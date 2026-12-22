// MSTE-NM-EULER-001 — two steps of the Euler method for a falling object with drag.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { eulerFall } from '../../../js/models/eulerFall.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-NM-EULER-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Euler’s method: two steps on a first-order equation for velocity',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 0.1, max: 0.6, step: 0.02, unit: '1/s' },
    h: { min: 0.2, max: 1, step: 0.05, unit: 's' },
  },
  constraints: [
    { rule: 'drag matters: c times h between 0.08 and 0.4', test: (v) => v.c * v.h >= 0.08 && v.c * v.h <= 0.4 },
  ],

  stem: 'A sandbag dropped from a crane picks up speed according to dv/dt = 9.81 − {c}v, where v is in m/s and t is in seconds. It starts from rest. The speed is estimated by the Euler method with a time step of {h} s.',

  figure: null,
  model: eulerFall,
  live: null,

  items: [
    {
      ask: 'Determine the estimated speed after two steps.',
      pick: 'v2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'ignoredTheDrag', value: (v, r) => 2 * r.v1 },
        { name: 'gaveExactSolution', value: (v, r) => r.exact },
        { name: 'stoppedAfterOneStep', value: (v, r) => r.v1 },
        { name: 'droppedTheStepOnDrag', value: (v, r) => r.v1 + r.a1 },
        { name: 'addedTheDrag', value: (v, r) => r.v1 + v.h * (9.81 + v.c * r.v1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Each step uses the slope at its start: v(new) = v + h(9.81 − ${v.c}v).`,
    `Step 1: v = 0 + ${v.h}(9.81) = ${g(r.v1)} m/s.`,
    `Step 2: slope = 9.81 − ${v.c}(${g(r.v1)}) = ${g(r.a1)} m/s²; v = ${g(r.v1)} + ${v.h}(${g(r.a1)}) = ${f(r.v2)} m/s.`,
    `The exact solution gives ${f(r.exact)} m/s. Euler’s method overshoots here because the slope keeps falling during each step.`,
  ],

  refs: ['Numerical methods: Euler’s method, y(new) = y + h f(x, y)'],

  // Hand-solved: v1 = 4.905; slope 9.81 - 0.981 = 8.829; v2 = 4.905 + 4.4145 = 9.3195.
  reference_instance: { vars: { c: 0.2, h: 0.5 }, answers: ['9.32'] },

  status: 'verified',
  bank_version: null,
};
