// MSTE-ECON-MACHINE-001 — yearly output at which a machine pays against work by hand.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ownOrHand } from '../../../js/models/ownOrHand.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-MACHINE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.breakeven',
  archetype: 'Yearly output at which a machine pays against work by hand',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 150, max: 900, step: 50, unit: 'thousand pesos' },
    F: { min: 10, max: 60, step: 5, unit: 'thousand pesos' },
    n: { min: 5, max: 12, step: 1, unit: 'years' },
    i: { min: 6, max: 15, step: 1, unit: '%' },
    m: { min: 4, max: 12, step: 1, unit: 'pesos' },
    h: { min: 18, max: 40, step: 1, unit: 'pesos' },
  },
  constraints: [
    { rule: '2,000 to 30,000 pieces a year', test: (v) => { let r; try { r = ownOrHand(v); } catch { return false; } return r.N >= 2000 && r.N <= 30000; } },
  ],

  stem: 'A bar-bending machine costs ₱{P:pesos}. It lasts {n} years, has no salvage value and needs ₱{F:pesos} of upkeep a year. Money is worth {i}% a year. A stirrup costs ₱{m} in labor and power with the machine and ₱{h} when it is bent by hand.',

  figure: null,
  model: ownOrHand,
  live: null,

  items: [
    {
      ask: 'At how many stirrups a year do the two ways cost the same?',
      pick: 'N', unit: 'pieces', sig: 3,
      distractors: [
        { name: 'leftOutInterest', value: (v, r) => (1000 * (v.P / v.n + v.F)) / (v.h - v.m) },
        { name: 'leftOutUpkeep', value: (v, r) => (1000 * v.P * r.crf) / (v.h - v.m) },
        { name: 'usedInterestOnly', value: (v, r) => (1000 * ((v.P * v.i) / 100 + v.F)) / (v.h - v.m) },
        { name: 'dividedByHandCost', value: (v, r) => (1000 * r.year) / v.h },
        { name: 'addedPieceCosts', value: (v, r) => (1000 * r.year) / (v.h + v.m) },
        { name: 'addedSimpleInterest', value: (v, r) => (1000 * (v.P / v.n + (v.P * v.i) / 100 + v.F)) / (v.h - v.m) },
        { name: 'leftOutPrice', value: (v, r) => (1000 * v.F) / (v.h - v.m) },
      ],
    },
  ],

  solution: (v, r) => [
    `Capital recovery factor: ${v.i / 100}(1 + ${v.i / 100})<sup>${v.n}</sup>/[(1 + ${v.i / 100})<sup>${v.n}</sup> − 1] = ${g(r.crf)}.`,
    `Fixed cost of the machine for a year: ${v.P}(${g(r.crf)}) + ${v.F} = ${g(r.year)} thousand pesos.`,
    `Each stirrup saves ${v.h} − ${v.m} = ${v.h - v.m} pesos.`,
    `N = ${Math.round(1000 * r.year)}/${v.h - v.m} = ${say(r.N)} pieces a year.`,
  ],

  refs: ['Engineering economy: break-even with capital recovery'],

  // Hand-solved: 400(0.187444) + 30 = 104.98 thousand; 104,978/16 = 6561, or 6560.
  reference_instance: { vars: { P: 400, F: 30, n: 8, i: 10, m: 9, h: 25 }, answers: ['6560'] },

  status: 'verified',
  bank_version: null,
};
