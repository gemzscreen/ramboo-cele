// MSTE-DE-TSINE-001 — laplace transform of a sine that grows with time, read at a value of s.
// Single item. Original scenario and wording (ROADMAP §3).
import { growingSineLaplace } from '../../../js/models/growingSineLaplace.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-TSINE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Laplace transform of a sine that grows with time, read at a value of s',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 2, max: 12, step: 1, unit: '' },
    b: { min: 2, max: 6, step: 1, unit: '' },
    s: { min: 1, max: 6, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a value that is not tiny', test: (v) => { let r; try { r = growingSineLaplace(v); } catch { return false; } return r.F >= 0.05 && v.s !== v.b; } },
  ],

  stem: 'In a study of resonance, a push that grows with time is written as f(t) = {A}t sin {b}t, where the angle is in radians.',

  figure: null,
  model: growingSineLaplace,
  live: null,

  items: [
    {
      ask: 'Determine the value of its Laplace transform F(s) at s = {s}.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutT', value: (v, r) => (v.A * v.b) / r.D },
        { name: 'leftOutTwo', value: (v, r) => r.F / 2 },
        { name: 'notSquared', value: (v, r) => r.F * r.D },
        { name: 'usedCosine', value: (v, r) => (v.A * Math.abs(v.s * v.s - v.b * v.b)) / (r.D * r.D) },
        { name: 'productOfTransforms', value: (v, r) => (v.A * v.b) / (v.s * v.s * r.D) },
        { name: 'minusInside', value: (v, r) => (2 * v.A * v.b * v.s) / (v.s * v.s - v.b * v.b) ** 2 },
        { name: 'leftOutB', value: (v, r) => r.F / v.b },
        { name: 'leftOutS', value: (v, r) => r.F / v.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `For sin ${v.b}t the transform is ${v.b}/(s² + ${v.b * v.b}).`,
    `A factor t means: take the derivative by s and change the sign. −d/ds[${v.b}/(s² + ${v.b * v.b})] = ${2 * v.b}s/(s² + ${v.b * v.b})².`,
    `F(${v.s}) = ${v.A}(${2 * v.b})(${v.s})/${r.D}² = ${say(r.F)}.`,
  ],

  refs: ['Laplace transforms: multiplication by t'],

  // Hand-solved: 20/25 = 0.8.
  reference_instance: { vars: { A: 5, b: 1, s: 2 }, answers: ['0.800'] },

  status: 'verified',
  bank_version: null,
};
