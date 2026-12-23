// MSTE-CM-OVERRUN-001 — unit price contract: payment when the quantity passes a limit.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { overrunBill } from '../../../js/models/overrunBill.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-OVERRUN-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Unit price contract: payment when the quantity passes a limit',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Q: { min: 200, max: 900, step: 20, unit: 'm³' },
    A: { min: 280, max: 1400, step: 10, unit: 'm³' },
    p: { min: 400, max: 2400, step: 50, unit: 'pesos' },
    x: { min: 10, max: 25, step: 5, unit: '%' },
    r: { min: 5, max: 20, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the quantity is 25 to 60% over the estimate, and past the limit by 8% or more', test: (v) => v.A >= 1.25 * v.Q && v.A <= 1.6 * v.Q && v.A >= v.Q * (1 + v.x / 100 + 0.08) },
  ],

  stem: 'A unit price contract gives an estimate of {Q} m³ of rock excavation at ₱{p:comma} per cubic meter. It says that quantities up to {x}% over the estimate are paid at this rate, and that anything beyond this limit is paid at a rate {r}% lower. The measured quantity is {A:comma} m³.',

  figure: null,
  model: overrunBill,
  live: null,

  items: [
    {
      ask: 'How much is the contractor paid for this item?',
      pick: 'B', unit: 'pesos', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutCut', value: (v, r) => v.A * v.p },
        { name: 'cutWholeQuantity', value: (v, r) => v.A * r.low },
        { name: 'ignoredLimit', value: (v, r) => v.Q * v.p + (v.A - v.Q) * r.low },
        { name: 'paidLimitOnly', value: (v, r) => r.limit * v.p },
        { name: 'paidEstimateOnly', value: (v, r) => v.Q * v.p },
        { name: 'raisedRate', value: (v, r) => r.limit * v.p + r.over * v.p * (1 + v.r / 100) },
        { name: 'cutPartBelowLimit', value: (v, r) => r.limit * r.low + r.over * v.p },
      ],
    },
  ],

  solution: (v, r) => [
    `Limit for the full rate: ${v.Q}(${g(1 + v.x / 100)}) = ${g(r.limit)} m³.`,
    `Beyond the limit: ${v.A} − ${g(r.limit)} = ${g(r.over)} m³ at ${v.p}(${g(1 - v.r / 100)}) = ${g(r.low)} pesos.`,
    `Payment: ${g(r.limit)}(${v.p}) + ${g(r.over)}(${g(r.low)}) = ${Math.round(r.limit * v.p)} + ${Math.round(r.over * r.low)} = ${Math.round(r.B)} pesos.`,
  ],

  refs: ['Construction management: unit price contracts'],

  // Hand-solved: 460(800) + 60(720) = 368,000 + 43,200 = 411,200.
  reference_instance: { vars: { Q: 400, A: 520, p: 800, x: 15, r: 10 }, answers: ['411200'] },

  status: 'verified',
  bank_version: null,
};
