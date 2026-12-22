// MSTE-DE-LAPLACE-001 — Laplace transform of an exponential plus a ramp.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { laplaceSum } from '../../../js/models/laplaceSum.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-DE-LAPLACE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Laplace transform of Ae⁻ᵃᵗ + Bt evaluated at a value of s',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 2, max: 12, step: 1, unit: '' },
    a: { min: 2, max: 6, step: 1, unit: '' },
    B: { min: 2, max: 15, step: 1, unit: '' },
    s: { min: 2, max: 5, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'both terms count', test: (v) => { const r = laplaceSum(v); return r.F1 >= 0.2 * r.F && r.F2 >= 0.2 * r.F; } },
  ],

  stem: 'The load on a test frame varies with time as f(t) = {A}e<sup>−{a}t</sup> + {B}t for t ≥ 0. Let F(s) be the Laplace transform of f(t).'
    + ' The transform is needed at s = {s}.',

  figure: null,
  model: laplaceSum,
  live: null,

  items: [
    {
      ask: 'Determine the value of the transform there.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'multipliedSAndA', value: (v, r) => v.A / (v.s * v.a) + r.F2 },
        { name: 'usedOneOverSForRamp', value: (v, r) => r.F1 + v.B / v.s },
        { name: 'exponentialOnly', value: (v, r) => r.F1 },
        { name: 'rampOnly', value: (v, r) => r.F2 },
        { name: 'usedCubeForRamp', value: (v, r) => r.F1 + (2 * v.B) / v.s ** 3 },
        { name: 'ignoredTheExponent', value: (v, r) => v.A / v.s + r.F2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Transform of e<sup>−at</sup> is 1/(s + a), so the first term gives ${v.A}/(s + ${v.a}).`,
    `Transform of t is 1/s², so the second term gives ${v.B}/s².`,
    `At s = ${v.s}: ${v.A}/${v.s + v.a} + ${v.B}/${v.s * v.s} = ${g(r.F1)} + ${g(r.F2)} = ${f(r.F)}.`,
  ],

  refs: ['Differential equations: Laplace transforms of e⁻ᵃᵗ and t'],

  // Hand-solved: 8/(2 + 3) = 1.6; 5/4 = 1.25; sum 2.85.
  reference_instance: { vars: { A: 8, a: 3, B: 5, s: 2 }, answers: ['2.85'] },

  status: 'verified',
  bank_version: null,
};
