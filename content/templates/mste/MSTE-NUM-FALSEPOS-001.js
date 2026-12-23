// MSTE-NUM-FALSEPOS-001 — method of false position: first estimate of a root.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { regulaFalsi } from '../../../js/models/regulaFalsi.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NUM-FALSEPOS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Method of false position: first estimate of a root',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 1, max: 9, step: 1, unit: '' },
    q: { min: 5, max: 60, step: 1, unit: '' },
    n: { min: 1, max: 2, step: 1, unit: '' },
    N: { min: 2, max: 3, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the ends are neighbors', test: (v) => v.N === v.n + 1 },
    { rule: 'the root lies between the ends, and the estimate is not in the middle', test: (v) => { let r; try { r = regulaFalsi(v); } catch { return false; } return r.x - v.n >= 0.1 && r.x - v.n <= 0.9 && Math.abs(r.x - v.n - 0.5) >= 0.1; } },
  ],

  stem: 'The equation x³ {p:term}x − {q} = 0 has one root between x = {n} and x = {N}.',

  figure: null,
  model: regulaFalsi,
  live: null,

  items: [
    {
      ask: 'What is the first estimate of the root by the method of false position (regula falsi)?',
      pick: 'x', unit: '', sig: 3,
      distractors: [
        { name: 'gaveSecondEstimate', value: (v, r) => { const f = (x) => x ** 3 + v.p * x - v.q; return r.x - (r.fx * (v.n + 1 - r.x)) / (f(v.n + 1) - r.fx); } },
        { name: 'usedInverseRatio', value: (v, r) => v.n - r.hi / r.lo },
        { name: 'halvedTheStep', value: (v, r) => v.n + (r.x - v.n) / 2 },
        { name: 'leftOutConstantInDifference', value: (v, r) => v.n - r.lo / (r.hi - r.lo + v.q) },
        { name: 'tookMiddle', value: (v, r) => v.n + 0.5 },
        { name: 'changedPlacesOfValues', value: (v, r) => v.n + 1 + r.lo / (r.hi - r.lo) },
        { name: 'didNewtonFromLowerEnd', value: (v, r) => v.n - r.lo / (3 * v.n * v.n + v.p) },
        { name: 'didNewtonFromUpperEnd', value: (v, r) => v.n + 1 - r.hi / (3 * (v.n + 1) ** 2 + v.p) },
        { name: 'usedRatioOfValues', value: (v, r) => v.n - r.lo / r.hi },
      ],
      valid: (x, v, r) => x > v.n && x < v.n + 1,
    },
  ],

  solution: (v, r) => [
    `f(x) = x³ ${v.p === 1 ? '+ x' : `+ ${v.p}x`} − ${v.q}. f(${v.n}) = ${String(r.lo).replace('-', '−')} and f(${v.N}) = ${r.hi}.`,
    `A straight line between the two points crosses zero at x = ${v.n} + ${-r.lo}/(${r.hi} + ${-r.lo}) = ${say(r.x)}.`,
    `There f = ${g(r.fx).replace('-', '−')}, so the root lies between ${g(r.x)} and ${v.N}, and the next line is drawn from there.`,
  ],

  refs: ['Numerical methods: false position'],

  // Hand-solved: f(2) = −8, f(3) = 13; 2 + 8/21 = 2.38.
  reference_instance: { vars: { p: 2, q: 20, n: 2, N: 3 }, answers: ['2.38'] },

  status: 'verified',
  bank_version: null,
};
