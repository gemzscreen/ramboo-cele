// MSTE-CM-BIDORNOT-001 — bid or not: expected gain of a bid with doubtful ground.
// Single item. Original scenario and wording (ROADMAP §3).
import { bidOrNot } from '../../../js/models/bidOrNot.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-BIDORNOT-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Bid or not: expected gain of a bid with doubtful ground',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 80, max: 250, step: 10, unit: 'thousand pesos' },
    w: { min: 20, max: 45, step: 5, unit: '%' },
    g: { min: 60, max: 85, step: 5, unit: '%' },
    G: { min: 1800, max: 4500, step: 100, unit: 'thousand pesos' },
    L: { min: 400, max: 1600, step: 100, unit: 'thousand pesos' },
  },
  constraints: [
    { rule: 'the bid is worth making', test: (v) => { let r; try { r = bidOrNot(v); } catch { return false; } return r.E >= 100; } },
  ],

  stem: 'A contractor thinks about bidding for a short drilled tunnel. Preparing the bid costs {B} thousand pesos, which is lost whether the contractor wins or not. The chance to win is {w}%. If the job is won, the ground turns out good with a chance of {g}% and the job brings {G} thousand pesos; if the ground is bad, the job loses {L} thousand pesos. These two amounts leave out the cost of the bid.',

  figure: null,
  model: bidOrNot,
  live: null,

  items: [
    {
      ask: 'Determine the expected gain of making the bid.',
      pick: 'E', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'leftOutBidCost', value: (v, r) => r.E + v.B },
        { name: 'leftOutChanceToWin', value: (v, r) => r.J - v.B },
        { name: 'leftOutLoss', value: (v, r) => (v.w * v.g * v.G) / 1e4 - v.B },
        { name: 'gaveJob', value: (v, r) => r.J },
        { name: 'addedLoss', value: (v, r) => (v.w * (v.g * v.G + (100 - v.g) * v.L)) / 1e4 - v.B },
        { name: 'costOnlyWhenWon', value: (v, r) => (v.w * (r.J - v.B)) / 100 },
        { name: 'wholeLoss', value: (v, r) => (v.w * ((v.g * v.G) / 100 - v.L)) / 100 - v.B },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
  ],

  solution: (v, r) => [
    `Once won, the job is worth ${v.g / 100}(${v.G}) − ${(100 - v.g) / 100}(${v.L}) = ${g(r.J)} thousand pesos on average.`,
    `The bid wins this with a chance of ${v.w / 100}: ${v.w / 100}(${g(r.J)}) = ${g(r.E + v.B)} thousand pesos.`,
    `The cost of the bid is paid in every case: ${g(r.E + v.B)} − ${v.B} = ${say(r.E)} thousand pesos. The gain is positive, so over many such bids it pays to bid.`,
  ],

  refs: ['Construction management: decision trees, expected value'],

  // Hand-solved: 450 − 150 = 300.
  reference_instance: { vars: { B: 150, w: 30, g: 70, G: 2400, L: 600 }, answers: ['300'] },

  status: 'verified',
  bank_version: null,
};
