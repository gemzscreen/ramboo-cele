// MSTE-CALC-ROOTDIFF-001 — limit of a difference of two large lengths.
// Single item. Original scenario and wording (ROADMAP §3).
import { rootDifference } from '../../../js/models/rootDifference.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-ROOTDIFF-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Limit of a difference of two large lengths',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 40, step: 1, unit: 'm' },
    c: { min: 40, max: 900, step: 20, unit: 'm²' },
  },
  constraints: [
    { rule: 'the two values differ', test: (v) => Math.abs(Math.sqrt(v.c) - v.a) >= 0.5 && Math.abs(Math.sqrt(v.c) - v.a / 2) >= 0.5 },
  ],

  stem: 'A level cable x meters long is replaced by a sloping one with a length of √(x² + {a}x + {c}) meters. The extra length is √(x² + {a}x + {c}) − x.',

  figure: null,
  model: rootDifference,
  live: null,

  items: [
    {
      ask: 'What value does the extra length approach as x grows without bound?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeCoefficient', value: (v, r) => v.a },
        { name: 'usedB', value: (v, r) => Math.sqrt(v.c) },
        { name: 'added', value: (v, r) => v.a / 2 + Math.sqrt(v.c) },
        { name: 'hypotenuse', value: (v, r) => Math.hypot(v.a, Math.sqrt(v.c)) },
        { name: 'quarter', value: (v, r) => v.a / 4 },
        { name: 'withB', value: (v, r) => v.a / 2 + v.c / v.a },
        { name: 'rootOfA', value: (v, r) => Math.sqrt(v.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Multiply and divide by √(x² + ${v.a}x + ${v.c}) + x. The top becomes ${v.a}x + ${v.c}.`,
    `Divide top and bottom by x: (${v.a} + ${v.c}/x)/[√(1 + ${v.a}/x + ${v.c}/x²) + 1]. As x grows, this goes to ${v.a}/2 = ${say(r.L)} m. The constant ${v.c} does not matter far away.`,
  ],

  refs: ['Calculus: limits at infinity'],

  // Hand-solved: 6/2 = 3.
  reference_instance: { vars: { a: 6, c: 16 }, answers: ['3.00'] },

  status: 'verified',
  bank_version: null,
};
