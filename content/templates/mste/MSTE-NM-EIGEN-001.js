// MSTE-NM-EIGEN-001 — larger eigenvalue of a two by two matrix.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { eigenLarger } from '../../../js/models/eigenLarger.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-EIGEN-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Larger eigenvalue of a two by two matrix',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 20, max: 60, step: 2, unit: '' },
    b: { min: 5, max: 24, step: 1, unit: '' },
    c: { min: 5, max: 24, step: 1, unit: '' },
    d: { min: 10, max: 40, step: 2, unit: '' },
  },
  constraints: [
    { rule: 'the first entry is the larger one on the diagonal', test: (v) => v.a >= v.d + 4 },
    { rule: 'both eigenvalues are 2 or more', test: (v) => { let r; try { r = eigenLarger(v); } catch { return false; } return r.small >= 2; } },
  ],

  stem: 'A matrix has the first row [{a}, {b}] and the second row [{c}, {d}].',

  figure: null,
  model: eigenLarger,
  live: null,

  items: [
    {
      ask: 'Determine its larger eigenvalue.',
      pick: 'big', unit: '', sig: 3,
      distractors: [
        { name: 'gaveSmaller', value: (v, r) => r.small },
        { name: 'gaveTrace', value: (v, r) => r.tr },
        { name: 'tookLargerDiagonal', value: (v, r) => v.a },
        { name: 'leftOutHalf', value: (v, r) => (r.tr + 2 * r.root) / 2 },
        { name: 'changedSignOfProduct', value: (v, r) => (r.tr + Math.sqrt((v.a - v.d) ** 2 - 4 * v.b * v.c)) / 2 },
        { name: 'addedRowOne', value: (v, r) => v.a + v.b },
        { name: 'tookRootOfDeterminant', value: (v, r) => Math.sqrt(r.det) },
      ],
    },
  ],

  solution: (v, r) => [
    `The eigenvalues λ make the determinant of [${v.a} − λ, ${v.b}; ${v.c}, ${v.d} − λ] zero.`,
    `λ² − (${v.a} + ${v.d})λ + (${v.a} × ${v.d} − ${v.b} × ${v.c}) = 0, or λ² − ${r.tr}λ + ${r.det} = 0.`,
    `λ = [${r.tr} ± √(${r.tr}² − 4 × ${r.det})]/2 = (${r.tr} ± ${g(r.root)})/2.`,
    `The larger one is ${say(r.big)}, the smaller one ${g(r.small)}. Check: their sum is ${r.tr}.`,
  ],

  refs: ['Numerical methods: eigenvalues of a matrix'],

  // Hand-solved: λ² − 50λ + 504 = 0; √484 = 22; (50 + 22)/2 = 36.0.
  reference_instance: { vars: { a: 30, b: 12, c: 8, d: 20 }, answers: ['36.0'] },

  status: 'verified',
  bank_version: null,
};
