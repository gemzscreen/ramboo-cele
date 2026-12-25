// MSTE-CM-BIDSCORE-001 — bids judged by quality and price: highest price that still ties with a cheaper bidder.
// Single item. Original scenario and wording (ROADMAP §3).
import { bidScore } from '../../../js/models/bidScore.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-BIDSCORE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Bids judged by quality and price: highest price that still ties with a cheaper bidder',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 50, max: 80, step: 5, unit: '%' },
    a: { min: 70, max: 86, step: 1, unit: 'points' },
    b: { min: 76, max: 96, step: 1, unit: 'points' },
    p: { min: 3, max: 9, step: 0.1, unit: 'million pesos' },
  },
  constraints: [
    { rule: 'the better bidder is clearly better', test: (v) => v.b - v.a >= 4 },
    { rule: 'the price stays in reach', test: (v) => { let r; try { r = bidScore(v); } catch { return false; } return r.f >= 45 && r.f <= 90; } },
  ],

  stem: 'Bids for a design contract are judged by quality and price. Quality counts for {w}% of the total score, and price for the rest. The price score of a bidder is 100 times the lowest price divided by the price of that bidder. Firm A has {a} points of 100 for quality and the lowest price, {p} million pesos. Firm B has {b} points for quality.',

  figure: null,
  model: bidScore,
  live: null,

  items: [
    {
      ask: 'At what price does Firm B get the same total score as Firm A?',
      pick: 'P', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'noWeights', value: (v, r) => (100 * v.p) / (100 - (v.b - v.a)) },
        { name: 'weightsSwapped', value: (v, r) => (100 * v.p) / (100 - ((100 - v.w) / v.w) * (v.b - v.a)) },
        { name: 'ratioOfPoints', value: (v, r) => (v.p * v.b) / v.a },
        { name: 'percentAdded', value: (v, r) => v.p * (2 - r.f / 100) },
        { name: 'qualityWeightOnly', value: (v, r) => (100 * v.p) / (100 - (v.w / 100) * (v.b - v.a)) },
        { name: 'squared', value: (v, r) => (r.P * r.P) / v.p },
        { name: 'allPointsLost', value: (v, r) => (100 * v.p) / (r.f - (v.b - v.a)) },
        { name: 'wholeRatio', value: (v, r) => r.P * 1.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Firm B leads by ${v.w / 100}(${v.b} − ${v.a}) = ${g((v.w / 100) * (v.b - v.a))} in the total score. It may lose as much on the price.`,
    `Firm A has 100 points for its price, so the price score of Firm B may be 100 − ${g((v.w / 100) * (v.b - v.a))}/${g(1 - v.w / 100)} = ${g(r.f)}.`,
    `100(${v.p})/P = ${g(r.f)}, so P = ${say(r.P)} million pesos. Below this price Firm B wins, even when Firm A is cheaper.`,
  ],

  refs: ['Construction management: selection by quality and cost'],

  // Hand-solved: 4(5) = 20 points: 100 - 20 = 80; 480/80 = 6.
  reference_instance: { vars: { w: 80, a: 80, b: 85, p: 4.8 }, answers: ['6.00'] },

  status: 'verified',
  bank_version: null,
};
