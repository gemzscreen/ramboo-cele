// MSTE-EDA-RELY-001 — chance that a pumping station with a spare pump works.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pumpReliability } from '../../../js/models/pumpReliability.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-EDA-RELY-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Probability of independent events: power supply in series with two pumps in parallel',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g: { min: 75, max: 98, step: 1, unit: '%' },
    p: { min: 55, max: 90, step: 1, unit: '%' },
  },
  constraints: [],

  stem: 'A flood-control station has two pumps, and either one alone can handle the flow. On a stormy day the chance that a pump runs when it is called on is {p}% for each pump, and the chance that electric power is available is {g}%. All three events are independent, and no pump runs without power.',

  figure: null,
  model: pumpReliability,
  live: null,

  items: [
    {
      ask: 'Determine the probability that the station works on such a day.',
      pick: 'works', unit: '', sig: 3,
      distractors: [
        { name: 'neededBothPumps', value: (v, r) => (v.g / 100) * (v.p / 100) ** 2 },
        { name: 'countedOnePumpOnly', value: (v, r) => (v.g * v.p) / 10000 },
        { name: 'ignoredThePower', value: (v, r) => r.pumps },
        { name: 'gaveChanceOfFailure', value: (v, r) => 1 - r.works },
        { name: 'exactlyOnePump', value: (v, r) => (v.g / 100) * 2 * (v.p / 100) * (1 - v.p / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Both pumps fail with probability (1 − ${v.p / 100})² = ${g(r.bothFail)}, so at least one runs with probability ${g(r.pumps)}.`,
    `The station also needs power: ${v.g / 100}(${g(r.pumps)}) = ${f(r.works)}.`,
    `With one pump only it would be ${f((v.g * v.p) / 10000)}, so the spare pump helps a great deal.`,
  ],

  refs: ['Probability: independent events, P(at least one) = 1 − P(none)'],

  // Hand-solved: 1 - 0.2^2 = 0.96; x 0.9 = 0.864.
  reference_instance: { vars: { g: 90, p: 80 }, answers: ['0.864'] },

  status: 'draft',
  bank_version: null,
};
