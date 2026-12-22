// MSTE-CM-BILLING-001 — net amount of a progress billing.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { progressBilling } from '../../../js/models/progressBilling.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => progressBilling({ ...v, ret: 10 });

export default {
  id: 'MSTE-CM-BILLING-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Progress billing: net payment after recoupment of advance payment and retention',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 20, max: 120, step: 5, unit: 'million pesos' },
    p0: { min: 10, max: 40, step: 5, unit: '%' },
    p1: { min: 20, max: 80, step: 5, unit: '%' },
    adv: { min: 10, max: 15, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'this billing covers 10% to 30% of the work', test: (v) => v.p1 - v.p0 >= 10 && v.p1 - v.p0 <= 30 },
  ],

  stem: 'A contract for a two-storey health center is priced at {C} million pesos. The contractor received an advance payment of {adv}% of the contract price at the start. The contract says that the advance is recouped from each billing at the same {adv}%, and that 10% of the value of the work in each billing is kept as retention until the project is complete. '
    + 'Work billed earlier stands at {p0}% of the contract price and the work done to date at {p1}% of it. Neglect taxes.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the net amount due on this billing.',
      pick: 'net', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'forgotRetention', value: (v, r) => r.gross - r.recoup },
        { name: 'forgotRecoupment', value: (v, r) => r.gross - r.retained },
        { name: 'gaveGrossAmount', value: (v, r) => r.gross },
        { name: 'billedAllWorkToDate', value: (v, r) => (v.C * v.p1 / 100) * (1 - v.adv / 100 - 0.1) },
        { name: 'deductedWholeAdvance', value: (v, r) => Math.abs(r.gross - (v.C * v.adv) / 100 - r.retained) },
      ],
    },
  ],

  solution: (v, r) => [
    `Work in this billing: ${v.p1}% − ${v.p0}% = ${v.p1 - v.p0}% of ${v.C} million = ${g(r.gross)} million pesos.`,
    `Recoupment of the advance: ${v.adv}% of ${g(r.gross)} = ${g(r.recoup)} million pesos.`,
    `Retention: 10% of ${g(r.gross)} = ${g(r.retained)} million pesos.`,
    `Net amount due: ${g(r.gross)} − ${g(r.recoup)} − ${g(r.retained)} = ${f(r.net)} million pesos.`,
  ],

  refs: ['Contract administration: net billing = value of work − recoupment of advance − retention'],

  // Hand-solved: 20% of 40 = 8; less 1.2 and 0.8 = 6.00.
  reference_instance: { vars: { C: 40, p0: 15, p1: 35, adv: 15 }, answers: ['6.00'] },

  status: 'verified',
  bank_version: null,
};
