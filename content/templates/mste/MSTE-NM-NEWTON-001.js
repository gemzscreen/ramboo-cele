// MSTE-NM-NEWTON-001 — one step of the Newton-Raphson method on a cubic.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { newtonStep } from '../../../js/models/newtonStep.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const exactRoot = (v) => { let x = 10; for (let i = 0; i < 60; i++) x -= (x ** 3 - v.p * x - v.q) / (3 * x * x - v.p); return x; };

export default {
  id: 'MSTE-NM-NEWTON-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Newton-Raphson: improved root of a cubic after one iteration',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 2, max: 8, step: 1, unit: '' },
    q: { min: 4, max: 45, step: 1, unit: '' },
    x0: { min: 2, max: 4, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the step changes the estimate by 8% to 45%', test: (v) => { const r = newtonStep(v); const s = Math.abs(r.x1 - v.x0) / v.x0; return s >= 0.08 && s <= 0.45; } },
  ],

  stem: 'The depth x of a trial footing, in units chosen by the designer, must satisfy x³ − {p}x − {q} = 0. The designer starts from the estimate x = {x0} and '
    + 'improves it by the Newton–Raphson method.',

  figure: null,
  model: newtonStep,
  live: null,

  items: [
    {
      ask: 'Determine the estimate after one iteration, not the exact root.',
      pick: 'x1', unit: '', sig: 4,
      valid: (value, v) => Math.abs(value / exactRoot(v) - 1) > 0.004, // no wrong choice may be the converged root
      distractors: [
        { name: 'addedTheCorrection', value: (v, r) => v.x0 + r.fx / r.slope },
        { name: 'droppedLinearTermFromDerivative', value: (v, r) => v.x0 - r.fx / (3 * v.x0 ** 2) },
        { name: 'droppedLinearTermFromFunction', value: (v, r) => v.x0 - (v.x0 ** 3 - v.q) / r.slope },
        { name: 'forgotThreeInDerivative', value: (v, r) => v.x0 - r.fx / (v.x0 ** 2 - v.p) },
        { name: 'keptTheOldEstimate', value: (v) => v.x0 },
        { name: 'droppedTheConstant', value: (v, r) => v.x0 - (r.fx + v.q) / r.slope },
      ],
    },
  ],

  solution: (v, r) => [
    `f(x) = x³ − ${v.p}x − ${v.q} and f′(x) = 3x² − ${v.p}.`,
    `At x = ${v.x0}: f = ${v.x0 ** 3} − ${v.p * v.x0} − ${v.q} = ${String(r.fx).replace('-', '−')} and f′ = 3(${v.x0})² − ${v.p} = ${r.slope}.`,
    `New estimate: x₁ = x₀ − f/f′ = ${v.x0} − (${String(r.fx).replace('-', '−')})/${r.slope} = ${formatSig(r.x1, 4)}.`,
    'Geometrically, the curve is replaced by its tangent at x₀, and x₁ is where that tangent crosses the x-axis.',
  ],

  refs: ['Numerical methods: Newton–Raphson, x₁ = x₀ − f(x₀)/f′(x₀)'],

  // Hand-solved: f(2) = 8 - 6 - 10 = -8; f'(2) = 12 - 3 = 9; x1 = 2 + 8/9 = 2.8889.
  reference_instance: { vars: { p: 3, q: 10, x0: 2 }, answers: ['2.889'] },

  status: 'verified',
  bank_version: null,
};
