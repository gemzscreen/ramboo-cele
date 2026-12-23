// MSTE-NM-SECANT-001 — secant method: next estimate of a root.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { secantStep } from '../../../js/models/secantStep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-NM-SECANT-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Secant method: next estimate of a root',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 1, max: 9, step: 1, unit: '' },
    b: { min: 6, max: 80, step: 1, unit: '' },
    x0: { min: 1, max: 3, step: 1, unit: '' },
    x1: { min: 2, max: 4, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the estimates are one apart, and the root is between them', test: (v) => v.x1 === v.x0 + 1 && v.x0 ** 3 + v.a * v.x0 - v.b < -1 && v.x1 ** 3 + v.a * v.x1 - v.b > 1 },
    { rule: 'the new estimate is not close to the middle', test: (v) => v.x1 !== v.x0 && Math.abs(secantStep(v).x2 - v.x0 - 0.5) >= 0.08 },
  ],

  stem: 'The equation x³ + {a}x − {b} = 0 is solved by the secant method. The first two estimates are x₀ = {x0} and x₁ = {x1}.',

  figure: null,
  model: secantStep,
  live: null,

  items: [
    {
      ask: 'Determine the next estimate, x₂.',
      pick: 'x2', unit: '', sig: 3,
      distractors: [
        { name: 'usedBisection', value: (v, r) => (v.x0 + v.x1) / 2 },
        { name: 'usedNewton', value: (v, r) => v.x1 - r.f1 / (3 * v.x1 ** 2 + v.a) },
        { name: 'usedNewtonFromFirst', value: (v, r) => v.x0 - r.f0 / (3 * v.x0 ** 2 + v.a) },
        { name: 'swappedTheValues', value: (v, r) => v.x0 + r.f1 / (r.f1 - r.f0) },
        { name: 'addedInsteadOfSubtracted', value: (v, r) => v.x1 + r.f1 / (r.f1 - r.f0) },
      ],
      valid: (value, v) => Math.abs(value - v.x0) > 0.02 * v.x0 && Math.abs(value - v.x1) > 0.02 * v.x1,
    },
  ],

  solution: (v, r) => [
    `f(${v.x0}) = ${r.f0 < 0 ? '−' : ''}${Math.abs(r.f0)} and f(${v.x1}) = ${r.f1}.`,
    `x₂ = x₁ − f(x₁)(x₁ − x₀)/[f(x₁) − f(x₀)] = ${v.x1} − ${r.f1}(1)/${r.f1 - r.f0} = ${say(r.x2)}.`,
  ],

  refs: ['Secant method'],

  // Hand-solved: 3 − 13/21 = 2.381.
  reference_instance: { vars: { a: 2, b: 20, x0: 2, x1: 3 }, answers: ['2.38'] },

  status: 'verified',
  bank_version: null,
};
