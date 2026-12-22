// MSTE-NM-SEIDEL-001 — two rounds of Gauss–Seidel iteration on two equations.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { seidelTwo } from '../../../js/models/seidelTwo.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-NM-SEIDEL-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Gauss–Seidel iteration on two equations: x after two rounds',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 4, max: 8, step: 1, unit: '' },
    q: { min: 3, max: 8, step: 1, unit: '' },
    b1: { min: 15, max: 60, step: 1, unit: '' },
    b2: { min: 15, max: 60, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'x stays positive and moves by at least 8% in the second round', test: (v) => { const r = seidelTwo(v); return r.x2 >= 1 && r.y1 >= 1 && Math.abs(r.x2 - r.x1) >= 0.08 * r.x1; } },
  ],

  stem: 'The joint rotations x and y of a small frame, in a convenient unit, satisfy {p}x + 2y = {b1} and x + {q}y = {b2}. They are found by Gauss–Seidel iteration that starts from x = 0 and y = 0. In each round x is found from the first equation, then y from the second.',

  figure: null,
  model: seidelTwo,
  live: null,

  items: [
    {
      ask: 'Determine the value of x after the second round.',
      pick: 'x2', unit: '', sig: 4,
      distractors: [
        { name: 'stoppedAfterFirstRound', value: (v, r) => r.x1 },
        { name: 'usedOldValues', value: (v, r) => r.jacobi },
        { name: 'gaveYInstead', value: (v, r) => r.y2 },
        { name: 'addedInsteadOfSubtracted', value: (v, r) => (v.b1 + 2 * r.y1) / v.p },
        { name: 'forgotTheCoefficientOfY', value: (v, r) => (v.b1 - r.y1) / v.p },
      ],
    },
  ],

  solution: (v, r) => [
    `Round 1: x = ${v.b1}/${v.p} = ${g(r.x1)}; y = (${v.b2} − ${g(r.x1)})/${v.q} = ${g(r.y1)}.`,
    `Round 2: x = [${v.b1} − 2(${g(r.y1)})]/${v.p} = ${formatSig(r.x2, 4)}. The newest value of y is used as soon as it is known.`,
    `The exact solution is x = ${formatSig(r.x, 4)}, and further rounds bring x closer to it.`,
  ],

  refs: ['Numerical methods: Gauss–Seidel iteration'],

  // Hand-solved: x1 = 24/5 = 4.8; y1 = (18 - 4.8)/4 = 3.3; x2 = (24 - 6.6)/5 = 3.480.
  reference_instance: { vars: { p: 5, q: 4, b1: 24, b2: 18 }, answers: ['3.480'] },

  status: 'verified',
  bank_version: null,
};
