// MSTE-NM-IMPLICIT-001 — backward Euler method: two steps for concrete that cools.
// Single item. Original scenario and wording (ROADMAP §3).
import { implicitCooling } from '../../../js/models/implicitCooling.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-IMPLICIT-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Backward Euler method: two steps for concrete that cools',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T0: { min: 60, max: 85, step: 1, unit: '°C' },
    A: { min: 22, max: 32, step: 1, unit: '°C' },
    k: { min: 0.1, max: 0.4, step: 0.02, unit: '/h' },
    h: { min: 1, max: 3, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the steps are neither tiny nor huge', test: (v) => v.k * v.h >= 0.25 && v.k * v.h <= 0.8 },
  ],

  stem: 'The temperature T of a concrete block after steam curing falls by dT/dt = −{k}(T − {A}), with T in °C and t in hours. At the start T = {T0}°C. Use the backward (implicit) Euler method, in which the rate is taken at the end of each step.',

  figure: null,
  model: implicitCooling,
  live: null,

  items: [
    {
      ask: 'With a step of {h} h, what temperature does the method give after two steps?',
      pick: 'T2', unit: '°C', sig: 3,
      distractors: [
        { name: 'forwardEuler', value: (v, r) => v.A + (v.T0 - v.A) * (1 - v.h * v.k) ** 2 },
        { name: 'oneStep', value: (v, r) => r.T1 },
        { name: 'exact', value: (v, r) => r.E },
        { name: 'leftOutAir', value: (v, r) => v.T0 / (r.f * r.f) },
        { name: 'differenceOnly', value: (v, r) => (v.T0 - v.A) / (r.f * r.f) },
        { name: 'forwardOneStep', value: (v, r) => v.A + (v.T0 - v.A) * (1 - v.h * v.k) },
        { name: 'threeSteps', value: (v, r) => v.A + (v.T0 - v.A) / r.f ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T2) >= 0.8,
    },
  ],

  solution: (v, r) => [
    `T₁ = T₀ − hk(T₁ − ${v.A}). The new value is on both sides, so solve for it: T₁ − ${v.A} = (T₀ − ${v.A})/(1 + ${v.h}(${v.k})).`,
    `First step: ${v.A} + ${v.T0 - v.A}/${g(r.f)} = ${g(r.T1)}°C.`,
    `Second step: ${v.A} + ${g(r.T1 - v.A)}/${g(r.f)} = ${say(r.T2)}°C. The exact value is ${g(r.E)}°C. This method stays stable even with large steps, but it is less accurate then.`,
  ],

  refs: ['Numerical methods: backward Euler method'],

  // Hand-solved: 60, then 45.
  reference_instance: { vars: { T0: 80, A: 30, k: 0.2, h: 2 }, answers: ['55.5'] },

  status: 'verified',
  bank_version: null,
};
