// MSTE-CALC-EXPLIM-001 — limit that gives e: growth added in more and more steps.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { growthLimit } from '../../../js/models/growthLimit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-EXPLIM-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Limit that gives e: growth added in more and more steps',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 0.05, max: 0.16, step: 0.01, unit: '' },
    b: { min: 5, max: 16, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the growth is 1.6 to 6 times', test: (v) => { let r; try { r = growthLimit(v); } catch { return false; } return r.F >= 1.6 && r.F <= 6; } },
    { rule: 'many steps and one step differ', test: (v) => { let r; try { r = growthLimit(v); } catch { return false; } return r.F >= 1.025 * r.y; } },
  ],

  stem: 'A fund grows at a rate of {a} a year. If the growth is added in n equal steps each year, the fund is multiplied by (1 + {a}/n)<sup>{b}n</sup> in {b} years.',

  figure: null,
  model: growthLimit,
  live: null,

  items: [
    {
      ask: 'What number does this multiplier approach as n grows without end?',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'addedOnceAYear', value: (v, r) => r.y },
        { name: 'usedSimpleGrowth', value: (v, r) => 1 + v.a * v.b },
        { name: 'gaveGrowthOnly', value: (v, r) => r.F - 1 },
        { name: 'multipliedByYears', value: (v, r) => v.b * Math.exp(v.a) },
        { name: 'gaveExponent', value: (v, r) => v.a * v.b },
        { name: 'usedTwoAsBase', value: (v, r) => 2 ** (v.a * v.b) },
        { name: 'usedTenAsBase', value: (v, r) => 10 ** (v.a * v.b) },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `As n grows, 1 + ${v.a}/n goes to 1 and the power grows without end. This form, 1<sup>∞</sup>, has to be worked out.`,
    `Take the logarithm: ln y = ${v.b}n ln(1 + ${v.a}/n). For small x, ln(1 + x) approaches x, so ln y approaches ${v.b}n(${v.a}/n) = ${g(v.a * v.b)}.`,
    `The limit is e<sup>${g(v.a * v.b)}</sup> = ${say(r.F)}. With one step a year the multiplier is ${g(r.y)}, which is less.`,
  ],

  refs: ['Differential calculus: indeterminate form 1^∞, the number e'],

  // Hand-solved: e^0.8 = 2.2255.
  reference_instance: { vars: { a: 0.08, b: 10 }, answers: ['2.23'] },

  status: 'verified',
  bank_version: null,
};
