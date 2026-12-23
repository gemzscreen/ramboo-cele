// MSTE-CM-LATE-001 — late completion: liquidated damages on the part of the work not yet done.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lateWork } from '../../../js/models/lateWork.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LATE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Late completion: liquidated damages on the part of the work not yet done',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    C: { min: 12, max: 120, step: 2, unit: 'million pesos' },
    done: { min: 60, max: 95, step: 1, unit: '%' },
    n: { min: 10, max: 60, step: 1, unit: 'days' },
    r: { min: 0.1, max: 0.1, step: 0.1, unit: '%' },
  },
  constraints: [
    { rule: 'the damages stay below 10% of the contract', test: (v) => { let r; try { r = lateWork(v); } catch { return false; } return r.D < 100 * v.C; } },
  ],

  stem: 'A government building contract of {C} million pesos passed its due date when {done}% of the work, by cost, was finished and usable. The contractor finished the rest {n} days late. For each day of delay the contract charges liquidated damages of one tenth of one percent of the cost of the unperformed part. The unperformed part is taken as it stood on the due date. No extension of time was granted.',

  figure: null,
  model: lateWork,
  live: null,

  items: [
    {
      ask: 'Determine the liquidated damages.',
      pick: 'D', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'usedWholeContract', value: (v, r) => v.C * v.n },
        { name: 'usedFinishedPart', value: (v, r) => (v.C * v.done * v.n) / 100 },
        { name: 'usedOnePercent', value: (v, r) => 10 * r.D },
        { name: 'tookRateOnce', value: (v, r) => r.day },
        { name: 'usedHalfOfRest', value: (v, r) => r.D / 2 },
        { name: 'usedPercentTwice', value: (v, r) => r.D * (1 - v.done / 100) },
        { name: 'usedMonthsOfThirty', value: (v, r) => r.day * Math.ceil(v.n / 30) * 30 },
      ],
    },
  ],

  solution: (v, r) => [
    `Cost of the unperformed part: ${v.C}(1 − ${v.done / 100}) = ${g(r.left)} million pesos.`,
    `Damages for each day: 0.001(${g(r.left)}) million = ${g(r.day)} thousand pesos.`,
    `For ${v.n} days: ${v.n}(${g(r.day)}) = ${say(r.D)} thousand pesos.`,
  ],

  refs: ['Rules on government procurement: liquidated damages of 1/10 of 1% of the cost of the unperformed portion for each day of delay'],

  // Hand-solved: 0.001(10 million) = 10 thousand; × 30 = 300.
  reference_instance: { vars: { C: 50, done: 80, n: 30, r: 0.1 }, answers: ['300'] },

  status: 'verified',
  bank_version: null,
};
