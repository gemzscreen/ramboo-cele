// MSTE-NM-TWOSTEP-001 — adams-Bashforth two-step method: depth in a tank that drains.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoStepTank } from '../../../js/models/twoStepTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-TWOSTEP-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Adams-Bashforth two-step method: depth in a tank that drains',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    k: { min: 0.05, max: 0.15, step: 0.01, unit: '' },
    H: { min: 2, max: 5, step: 0.25, unit: 'm' },
    D: { min: 2, max: 5, step: 0.5, unit: 'min' },
  },
  constraints: [
    { rule: 'the depth goes down by a clear part', test: (v) => { let r; try { r = twoStepTank(v); } catch { return false; } return r.h2 <= 0.78 * v.H && r.h2 >= 0.25 * v.H; } },
  ],

  stem: 'Water leaves a tank through a hole in the floor, and dh/dt = −{k}√h, with the depth h in meters and the time t in minutes. The depth is {H} m at the start. Take steps of {D} min. Make the first step with Euler’s method. Make the second with the two-step method of Adams and Bashforth, h<sub>2</sub> = h<sub>1</sub> + (Δt/2)(3f<sub>1</sub> − f<sub>0</sub>), where f is dh/dt.',

  figure: null,
  model: twoStepTank,
  live: null,

  items: [
    {
      ask: 'What depth does this give after the second step?',
      pick: 'h2', unit: 'm', sig: 3,
      distractors: [
        { name: 'afterOneStep', value: (v, r) => r.h1 },
        { name: 'fromTheStart', value: (v, r) => v.H + (v.D / 2) * (3 * r.f1 - r.f0) },
        { name: 'halfLeftOut', value: (v, r) => r.h1 + v.D * (3 * r.f1 - r.f0) },
        { name: 'ratesSwapped', value: (v, r) => r.h1 + (v.D / 2) * (3 * r.f0 - r.f1) },
        { name: 'ratesAdded', value: (v, r) => r.h1 + (v.D / 2) * (3 * r.f1 + r.f0) },
        { name: 'meanRate', value: (v, r) => r.h1 + (v.D / 2) * (r.f1 + r.f0) },
        { name: 'halvedTwice', value: (v, r) => r.h1 + (v.D / 4) * (3 * r.f1 - r.f0) },
        { name: 'lastRateOnly', value: (v, r) => r.h1 + (v.D / 2) * r.f1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h2) >= 0.03 * r.h2,
    },
  ],

  solution: (v, r) => [
    `f<sub>0</sub> = −${v.k}√${v.H} = −${g(-r.f0)} m/min. Euler: h<sub>1</sub> = ${v.H} − ${g(-r.f0)}(${v.D}) = ${g(r.h1)} m.`,
    `f<sub>1</sub> = −${v.k}√${g(r.h1)} = −${g(-r.f1)} m/min.`,
    `h<sub>2</sub> = ${g(r.h1)} + (${v.D}/2)[3(−${g(-r.f1)}) + ${g(-r.f0)}] = ${say(r.h2)} m. The exact depth after ${2 * v.D} min is (√${v.H} − ${v.k}(${2 * v.D})/2)² = ${g(r.exact)} m. The method needs only one new value of f at each step.`,
  ],

  refs: ['Numerical methods: Adams-Bashforth two-step method'],

  // Hand-solved: f0 = -0.2, h1 = 3.2; f1 = -0.1788854; 3.2 + 2(-0.5366563 + 0.2) = 2.5266874.
  reference_instance: { vars: { k: 0.1, H: 4, D: 4 }, answers: ['2.53'] },

  status: 'verified',
  bank_version: null,
};
