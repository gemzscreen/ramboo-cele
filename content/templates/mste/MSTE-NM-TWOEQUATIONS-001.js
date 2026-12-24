// MSTE-NM-TWOEQUATIONS-001 — sides of a lot from its diagonal and area: one step of Newton's method for two equations.
// Single item. Original scenario and wording (ROADMAP §3).
import { newtonPair } from '../../../js/models/newtonPair.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-TWOEQUATIONS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Sides of a lot from its diagonal and area: one step of Newton\'s method for two equations',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    c: { min: 30, max: 60, step: 1, unit: 'm' },
    S: { min: 300, max: 1200, step: 20, unit: 'm²' },
    x0: { min: 24, max: 50, step: 1, unit: 'm' },
    y0: { min: 10, max: 30, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the lot is longer than wide', test: (v) => v.x0 >= 1.5 * v.y0 && v.x0 < v.c && v.S <= 0.45 * v.c * v.c },
    { rule: 'the guess is close, and the step is clear', test: (v) => { let r; try { r = newtonPair(v); } catch { return false; } return Math.abs(r.x - v.x0) >= 0.03 * v.x0 && Math.abs(r.x - v.x0) <= 0.15 * v.x0 && Math.abs(r.y - v.y0) >= 0.04 * v.y0 && Math.abs(r.y - v.y0) <= 0.25 * v.y0; } },
  ],

  stem: 'A rectangular lot has a diagonal of {c} m and an area of {S} m². Its length x and width y are to be found from x² + y² = {c}² and xy = {S} by Newton\'s method for two equations. The first guess is x = {x0} m and y = {y0} m.',

  figure: null,
  model: newtonPair,
  live: null,

  items: [
    {
      ask: 'What is the length x after one step?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'signTurned', value: (v, r) => 2 * v.x0 - r.x },
        { name: 'firstOnly', value: (v, r) => v.x0 + r.e1 / (2 * v.x0) },
        { name: 'secondOnly', value: (v, r) => v.x0 + r.e2 / v.y0 },
        { name: 'noSecond', value: (v, r) => v.x0 + (v.x0 * r.e1) / r.det },
        { name: 'plusInstead', value: (v, r) => v.x0 + (v.x0 * r.e1 + 2 * v.y0 * r.e2) / r.det },
        { name: 'halfDeterminant', value: (v, r) => v.x0 + (2 * (v.x0 * r.e1 - 2 * v.y0 * r.e2)) / r.det },
        { name: 'stepOfWidth', value: (v, r) => v.x0 + r.y - v.y0 },
        { name: 'fixedWidth', value: (v, r) => Math.sqrt(v.c * v.c - v.y0 * v.y0) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.006 * r.x,
    },
  ],

  solution: (v, r) => [
    `What is missing at the guess: ${v.c}² − ${v.x0}² − ${v.y0}² = ${String(r.e1).replace('-', '−')} and ${v.S} − ${v.x0}(${v.y0}) = ${String(r.e2).replace('-', '−')}.`,
    `The steps p and q follow from the derivatives: 2(${v.x0})p + 2(${v.y0})q = ${String(r.e1).replace('-', '−')} and ${v.y0}p + ${v.x0}q = ${String(r.e2).replace('-', '−')}. The determinant is 2(${v.x0}² − ${v.y0}²) = ${r.det}.`,
    `p = [${v.x0}(${String(r.e1).replace('-', '−')}) − 2(${v.y0})(${String(r.e2).replace('-', '−')})]/${r.det} = ${g(r.x - v.x0)} m, so x = ${say(r.x)} m. In the same way y = ${g(r.y)} m. A second step would come much closer.`,
  ],

  refs: ['Numerical methods: Newton\'s method for systems'],

  // Hand-solved: e1 = 2025 - 1600 - 324 = 101; e2 = 640 - 720 = -80; det = 2(1276) = 2552; (4040 + 2880)/2552 = 2.7116.
  reference_instance: { vars: { c: 45, S: 640, x0: 40, y0: 18 }, answers: ['42.7'] },

  status: 'verified',
  bank_version: null,
};
