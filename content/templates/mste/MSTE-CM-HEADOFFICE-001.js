// MSTE-CM-HEADOFFICE-001 — delay caused by the owner: head-office overhead for the lost days.
// Single item. Original scenario and wording (ROADMAP §3).
import { headOffice } from '../../../js/models/headOffice.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-HEADOFFICE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Delay caused by the owner: head-office overhead for the lost days',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 30, max: 120, step: 5, unit: 'million pesos' },
    C: { min: 150, max: 500, step: 10, unit: 'million pesos' },
    H: { min: 10, max: 40, step: 1, unit: 'million pesos' },
    D: { min: 240, max: 480, step: 10, unit: 'days' },
    d: { min: 25, max: 90, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'one contract of several', test: (v) => v.P <= 0.45 * v.C && v.P >= 0.12 * v.C },
  ],

  stem: 'A contract took {D} days from start to end. {d} of these days were a stop that the owner caused. During the {D} days the contractor billed ₱{P} million on this contract and ₱{C} million on all contracts together, this one included. Its head office cost ₱{H} million in the same time. The contract allows a claim for head-office costs during the stop. The head-office cost is shared among the contracts by their billings, and then spread evenly over all {D} days from start to end.',

  figure: null,
  model: headOffice,
  live: null,

  items: [
    {
      ask: 'How much may the contractor claim for the head office?',
      pick: 'X', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'noShare', value: (v, r) => (1000 * v.H * v.d) / v.D },
        { name: 'daysWithoutDelay', value: (v, r) => (1000 * r.a * v.d) / (v.D - v.d) },
        { name: 'otherContracts', value: (v, r) => (1000 * v.H * v.P * v.d) / ((v.C - v.P) * v.D) },
        { name: 'calendarYear', value: (v, r) => (1000 * r.a * v.d) / 365 },
        { name: 'contractCounted', value: (v, r) => (1000 * v.H * v.P * v.d) / ((v.C + v.P) * v.D) },
        { name: 'delayAdded', value: (v, r) => (1000 * r.a * v.d) / (v.D + v.d) },
        { name: 'evenHalf', value: (v, r) => r.X / 2 },
        { name: 'shareTwice', value: (v, r) => 1000 * v.H * v.d / v.D * (v.P / v.C) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.X) >= 0.03 * r.X,
    },
  ],

  solution: (v, r) => [
    `Share of this contract: ${v.H}(${v.P}/${v.C}) = ₱${g(r.a)} million for ${v.D} days, or ${g(1000 * r.a)}/${v.D} = ${g(1000 * r.r)} thousand pesos a day.`,
    `For ${v.d} days: ${g(1000 * r.r)}(${v.d}) = ${say(r.X)} thousand pesos. The costs at the site during the stop, such as guards and waiting machines, are claimed apart from this. Whether a claim is allowed at all depends on the contract.`,
  ],

  refs: ['Construction management: delay claims, overhead allocation'],

  // Hand-solved: 60 of 300 million, 18 million, 360 days, 50: 3.6 million/360 = 10 thousand a day: 500.
  reference_instance: { vars: { P: 60, C: 300, H: 18, D: 360, d: 50 }, answers: ['500'] },

  status: 'verified',
  bank_version: null,
};
