// MSTE-CM-LATEFINISH-001 — project finished late: damages on the unfinished part.
// Single item. Original scenario and wording (ROADMAP §3).
import { lateFinish } from '../../../js/models/lateFinish.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LATEFINISH-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Project finished late: damages on the unfinished part',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    C: { min: 20, max: 180, step: 5, unit: 'million pesos' },
    p: { min: 60, max: 92, step: 1, unit: '%' },
    d: { min: 12, max: 60, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'the damages stay below a tenth of the contract', test: (v) => { let r; try { r = lateFinish(v); } catch { return false; } return r.D <= 90 * v.C && v.p !== 50; } },
  ],

  stem: 'A contract for a public school costs {C} million pesos. On the due date {p}% of the work, by cost, is finished and can be used. The contractor finishes the rest {d} days late. The contract sets the damages at one tenth of 1% of the cost of the unfinished part for each calendar day of delay, counted on the part that was unfinished on the due date.',

  figure: null,
  model: lateFinish,
  live: null,

  items: [
    {
      ask: 'How much does the contractor owe for the delay?',
      pick: 'D', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'wholeContract', value: (v, r) => v.C * v.d },
        { name: 'finishedPart', value: (v, r) => (v.C * v.p * v.d) / 100 },
        { name: 'onePercent', value: (v, r) => 10 * r.D },
        { name: 'oneDay', value: (v, r) => r.U },
        { name: 'hundredthOfOnePercent', value: (v, r) => r.D / 10 },
        { name: 'workingDays', value: (v, r) => r.U * Math.round((5 * v.d) / 7) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Unfinished on the due date: ${v.C}(1 − ${v.p / 100}) = ${g(r.U)} million pesos.`,
    `Each day costs 0.001(${g(r.U)}) million = ${g(r.U)} thousand pesos.`,
    `${v.d} days cost ${g(r.U)}(${v.d}) = ${say(r.D)} thousand pesos. That is ${g(r.D / (10 * v.C))}% of the contract. Many contracts let the owner end the contract when the damages reach 10% of its price.`,
  ],

  refs: ['Construction management: liquidated damages'],

  // Hand-solved: 80(0.25) = 20 million: 20 thousand a day; 35 days: 700.
  reference_instance: { vars: { C: 80, p: 75, d: 35 }, answers: ['700'] },

  status: 'verified',
  bank_version: null,
};
