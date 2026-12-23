// MSTE-CALC-FRACTIONS-001 — integral by partial fractions.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoFactorIntegral } from '../../../js/models/twoFactorIntegral.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-FRACTIONS-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Integral by partial fractions',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 10, max: 60, step: 2, unit: '' },
    a: { min: 1, max: 3, step: 1, unit: '' },
    b: { min: 4, max: 9, step: 1, unit: '' },
    c: { min: 2, max: 12, step: 1, unit: '' },
  },
  constraints: [
  ],

  stem: 'A quantity grows at the rate {K}/[(x + {a})(x + {b})].',

  figure: null,
  model: twoFactorIntegral,
  live: null,

  items: [
    {
      ask: 'Determine its total growth from x = 0 to x = {c}.',
      pick: 'A', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutDivisor', value: (v, r) => r.A * (v.b - v.a) },
        { name: 'leftOutLowerLimit', value: (v, r) => r.m * Math.abs(Math.log((v.c + v.a) / (v.c + v.b))) },
        { name: 'addedLogs', value: (v, r) => r.m * Math.log(((v.c + v.a) * (v.c + v.b)) / (v.a * v.b)) },
        { name: 'dividedBySum', value: (v, r) => (r.A * (v.b - v.a)) / (v.a + v.b) },
        { name: 'usedCommonLog', value: (v, r) => r.A / Math.LN10 },
        { name: 'leftOutSecondPart', value: (v, r) => r.m * Math.log((v.c + v.a) / v.a) },
        { name: 'multipliedByEnd', value: (v, r) => (v.K * v.c) / ((v.c + v.a) * (v.c + v.b)) },
      ],
      valid: (x) => x > 0.02,
    },
  ],

  solution: (v, r) => [
    `Split: ${v.K}/[(x + ${v.a})(x + ${v.b})] = ${g(r.m)}[1/(x + ${v.a}) − 1/(x + ${v.b})], where ${g(r.m)} = ${v.K}/(${v.b} − ${v.a}).`,
    `Integral: ${g(r.m)} ln[(x + ${v.a})/(x + ${v.b})] from 0 to ${v.c}.`,
    `= ${g(r.m)}[ln(${v.c + v.a}/${v.c + v.b}) − ln(${v.a}/${v.b})] = ${g(r.m)} ln ${g((v.b * (v.c + v.a)) / (v.a * (v.c + v.b)))} = ${say(r.A)}.`,
  ],

  refs: ['Integral calculus: partial fractions'],

  // Hand-solved: 10[ln(8/11) − ln(2/5)] = 10 ln 1.81818 = 5.98.
  reference_instance: { vars: { K: 30, a: 2, b: 5, c: 6 }, answers: ['5.98'] },

  status: 'verified',
  bank_version: null,
};
