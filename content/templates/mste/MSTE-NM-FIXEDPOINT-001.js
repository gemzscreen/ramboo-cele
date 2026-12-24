// MSTE-NM-FIXEDPOINT-001 — repeated substitution: value after two rounds.
// Single item. Original scenario and wording (ROADMAP §3).
import { fixedPoint } from '../../../js/models/fixedPoint.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-FIXEDPOINT-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Repeated substitution: value after two rounds',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 5, max: 40, step: 1, unit: '' },
    b: { min: 2, max: 8, step: 1, unit: '' },
    x0: { min: 1, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the rounds differ clearly', test: (v) => { let r; try { r = fixedPoint(v); } catch { return false; } return r.x2 <= 0.94 * r.root && r.x2 >= 1.08 * r.x1 && r.x3 >= 1.03 * r.x2; } },
  ],

  stem: 'The positive root of x² = {a} + {b}x is found by repeated substitution. It is written as x = √({a} + {b}x), and each new value of x goes back into the right side. The first value is x₀ = {x0}.',

  figure: null,
  model: fixedPoint,
  live: null,

  items: [
    {
      ask: 'What is x₂, the value after the second round?',
      pick: 'x2', unit: '', sig: 3,
      distractors: [
        { name: 'firstRound', value: (v, r) => r.x1 },
        { name: 'thirdRound', value: (v, r) => r.x3 },
        { name: 'root', value: (v, r) => r.root },
        { name: 'newton', value: (v, r) => v.x0 - (v.x0 ** 2 - v.a - v.b * v.x0) / (2 * v.x0 - v.b) },
        { name: 'meanOfRounds', value: (v, r) => (v.x0 + r.x1) / 2 },
        { name: 'oneTermOnly', value: (v, r) => Math.sqrt(v.b * r.x1) },
        { name: 'factorOutside', value: (v, r) => Math.sqrt(v.a) + Math.sqrt(v.b * r.x1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x2) >= 0.02 * r.x2,
    },
  ],

  solution: (v, r) => [
    `First round: x₁ = √[${v.a} + ${v.b}(${v.x0})] = √${g(v.a + v.b * v.x0)} = ${g(r.x1)}.`,
    `Second round: x₂ = √[${v.a} + ${v.b}(${g(r.x1)})] = √${g(v.a + v.b * r.x1)} = ${say(r.x2)}.`,
    `The values come closer to the root ${g(r.root)}. The method works because the slope of the right side is smaller than 1 there.`,
  ],

  refs: ['Numerical methods: fixed-point iteration'],

  // Hand-solved: sqrt(10 + 3) = 3.60555; sqrt(10 + 10.81665) = 4.5625.
  reference_instance: { vars: { a: 10, b: 3, x0: 1 }, answers: ['4.56'] },

  status: 'verified',
  bank_version: null,
};
