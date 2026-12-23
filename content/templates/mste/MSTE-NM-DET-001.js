// MSTE-NM-DET-001 — determinant of a three by three stiffness matrix.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { threeByThree } from '../../../js/models/threeByThree.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-DET-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Determinant of a three by three stiffness matrix',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 12, step: 1, unit: '' },
    b: { min: 1, max: 6, step: 1, unit: '' },
    c: { min: 4, max: 15, step: 1, unit: '' },
    d: { min: 1, max: 6, step: 1, unit: '' },
    e: { min: 3, max: 12, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the matrix is that of a stable frame', test: (v) => { let r; try { r = threeByThree(v); } catch { return false; } return r.M >= 5 && r.D >= 40; } },
    { rule: 'the side entries differ', test: (v) => v.b !== v.d },
  ],

  stem: 'The stiffness matrix of a small frame, in suitable units, has the rows [{a}, −{b}, 0], [−{b}, {c}, −{d}] and [0, −{d}, {e}].',

  figure: null,
  model: threeByThree,
  live: null,

  items: [
    {
      ask: 'Determine its determinant.',
      pick: 'D', unit: '', sig: 3, decimals: 0,
      distractors: [
        { name: 'multipliedDiagonal', value: (v, r) => v.a * v.c * v.e },
        { name: 'leftOutSecondTerm', value: (v, r) => v.a * r.M },
        { name: 'addedSecondTerm', value: (v, r) => v.a * r.M + v.b * v.b * v.e },
        { name: 'addedProductInMinor', value: (v, r) => v.a * (v.c * v.e + v.d * v.d) - v.b * v.b * v.e },
        { name: 'leftOutSquare', value: (v, r) => v.a * r.M - v.b * v.e },
        { name: 'usedThirdSideTerm', value: (v, r) => v.a * v.c * v.e - v.b * v.b * v.e },
        { name: 'leftOutLastEntry', value: (v, r) => v.a * r.M - v.b * v.b },
      ],
      valid: (x) => x > 0,
    },
  ],

  solution: (v, r) => [
    `Expand along the first row, where one entry is zero.`,
    `Minor of ${v.a}: ${v.c}(${v.e}) − (−${v.d})(−${v.d}) = ${r.M}.`,
    `Minor of −${v.b}: (−${v.b})(${v.e}) − (−${v.d})(0) = −${v.b * v.e}.`,
    `Determinant: ${v.a}(${r.M}) − (−${v.b})(−${v.b * v.e}) = ${v.a * r.M} − ${v.b * v.b * v.e} = ${r.D}.`,
  ],

  refs: ['Numerical methods: determinant by cofactors'],

  // Hand-solved: 5(24 − 9) − 4(4) = 59.0.
  reference_instance: { vars: { a: 5, b: 2, c: 6, d: 3, e: 4 }, answers: ['59'] },

  status: 'verified',
  bank_version: null,
};
