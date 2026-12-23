// MSTE-EDA-FLOOD-001 — chance of at least one large flood in the life of a bridge.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { floodRisk } from '../../../js/models/floodRisk.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-FLOOD-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Chance of at least one large flood in the life of a bridge',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    T: { min: 20, max: 200, step: 10, unit: 'years' },
    n: { min: 10, max: 75, step: 5, unit: 'years' },
  },
  constraints: [
    { rule: 'the chance is 10 to 85%', test: (v) => { let r; try { r = floodRisk(v); } catch { return false; } return r.p >= 10 && r.p <= 85; } },
    { rule: 'the life differs from the return period', test: (v) => v.n !== v.T },
  ],

  stem: 'A bridge is designed for the flood that is reached or passed once in {T} years on average. The years are independent of each other.',

  figure: null,
  model: floodRisk,
  live: null,

  items: [
    {
      ask: 'What is the chance that this flood comes at least once in the {n} years that the bridge must serve?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveChanceOfNone', value: (v, r) => r.safe },
        { name: 'usedRatio', value: (v, r) => (100 * v.n) / v.T },
        { name: 'usedOneYearFewer', value: (v, r) => 100 * (1 - (1 - 1 / v.T) ** (v.n - 1)) },
        { name: 'gaveExactlyOne', value: (v, r) => (100 * v.n * (1 - 1 / v.T) ** (v.n - 1)) / v.T },
        { name: 'swappedNumbers', value: (v, r) => 100 * (1 - (1 - 1 / v.n) ** v.T) },
        { name: 'gaveOneMinusRatio', value: (v, r) => 100 - (100 * v.n) / v.T },
      ],
      valid: (x) => x > 0.5 && x < 99.5,
    },
  ],

  solution: (v, r) => [
    `Chance in one year: 1/${v.T} = ${g(1 / v.T)}. Chance that a year passes without it: ${g(1 - 1 / v.T)}.`,
    `No such flood in ${v.n} years: ${g(1 - 1 / v.T)}<sup>${v.n}</sup> = ${g(r.safe / 100)}.`,
    `At least one: 1 − ${g(r.safe / 100)} = ${g(r.p / 100)}, or ${say(r.p).split(' say ').pop()}%.`,
  ],

  refs: ['Probability: independent years, return period and risk'],

  // Hand-solved: 0.98²⁵ = 0.60346; 1 − 0.60346 = 39.7%.
  reference_instance: { vars: { T: 50, n: 25 }, answers: ['39.7'] },

  status: 'verified',
  bank_version: null,
};
