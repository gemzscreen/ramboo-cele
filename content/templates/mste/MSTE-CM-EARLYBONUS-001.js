// MSTE-CM-EARLYBONUS-001 — bonus for an early finish against a cost that grows day by day: largest gain.
// Single item. Original scenario and wording (ROADMAP §3).
import { earlyBonus } from '../../../js/models/earlyBonus.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-EARLYBONUS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Bonus for an early finish against a cost that grows day by day: largest gain',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 60, max: 200, step: 5, unit: 'thousand pesos' },
    c: { min: 20, max: 90, step: 2, unit: 'thousand pesos' },
    g: { min: 6, max: 30, step: 1, unit: 'thousand pesos' },
  },
  constraints: [
    { rule: 'a few days are worth it', test: (v) => { let r; try { r = earlyBonus(v); } catch { return false; } return r.n >= 3 && r.n <= 7; } },
    { rule: 'one best number of days', test: (v) => Math.abs((v.B - v.c) / v.g - Math.round((v.B - v.c) / v.g)) >= 0.1 },
  ],

  stem: 'The owner pays a bonus of {B} thousand pesos for each whole day that a contractor finishes early. The first day gained costs the contractor {c} thousand pesos in overtime and extra crews. Every further day costs {g} thousand pesos more than the day before it.',

  figure: null,
  model: earlyBonus,
  live: null,

  items: [
    {
      ask: 'What is the largest gain that the contractor can make?',
      pick: 'G', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'oneDayLess', value: (v, r) => r.G - (v.B - v.c - (r.n - 1) * v.g) },
        { name: 'growthForgotten', value: (v, r) => r.n * (v.B - v.c) },
        { name: 'growthTooMuch', value: (v, r) => Math.abs(r.n * (v.B - v.c) - v.g * r.n * (r.n - 1)) },
        { name: 'firstDay', value: (v, r) => v.B - v.c },
        { name: 'oneMoreDay', value: (v, r) => r.G + (v.B - v.c - r.n * v.g) },
        { name: 'bonusOnly', value: (v, r) => r.n * v.B },
        { name: 'twoDays', value: (v, r) => 2 * (v.B - v.c) - v.g },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.02 * r.G,
    },
  ],

  solution: (v, r) => [
    `A further day pays as long as its cost stays below the bonus: ${v.c} + ${v.g}(n − 1) < ${v.B}, and the largest whole n is ${r.n} days.`,
    `The last of these days costs ${g(v.c + v.g * (r.n - 1))} thousand pesos, the next one would cost ${g(v.c + v.g * r.n)}.`,
    `Gain: ${r.n}(${v.B} − ${v.c}) − ${v.g}(${r.n})(${r.n - 1})/2 = ${say(r.G)} thousand pesos. Finishing still earlier would earn more bonus but less gain.`,
  ],

  refs: ['Construction management: time and cost'],

  // Hand-solved: 100, 42, 13: 5 days, 160.
  reference_instance: { vars: { B: 100, c: 42, g: 13 }, answers: ['160'] },

  status: 'verified',
  bank_version: null,
};
