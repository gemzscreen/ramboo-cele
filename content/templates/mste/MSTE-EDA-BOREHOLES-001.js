// MSTE-EDA-BOREHOLES-001 — least number of boreholes for a wanted chance of success.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { boreholeCount } from '../../../js/models/boreholeCount.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-BOREHOLES-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Least number of boreholes for a wanted chance of success',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 12, max: 40, step: 1, unit: '%' },
    C: { min: 80, max: 98, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the count is not close to a whole number', test: (v) => { let r; try { r = boreholeCount(v); } catch { return false; } return r.x % 1 >= 0.1 && r.x % 1 <= 0.9; } },
    { rule: '4 to 25 holes', test: (v) => { let r; try { r = boreholeCount(v); } catch { return false; } return r.n >= 4 && r.n <= 25; } },
  ],

  stem: 'In a limestone area, a single borehole has a {p}% chance of meeting a cavity when there are cavities under the site. The results of different holes are independent.',

  figure: null,
  model: boreholeCount,
  live: null,

  items: [
    {
      ask: 'If there are cavities, what is the least number of holes that finds one with a chance of at least {C}%?',
      pick: 'n', unit: 'holes', sig: 3, decimals: 0,
      distractors: [
        { name: 'dividedPercents', value: (v, r) => Math.ceil(v.C / v.p) },
        { name: 'roundedDown', value: (v, r) => r.n - 1 },
        { name: 'halvedTheCount', value: (v, r) => Math.ceil(Math.log(1 - v.C / 100) / Math.log(1 - v.p / 100) / 2) },
        { name: 'addedOneHole', value: (v, r) => r.n + 1 },
        { name: 'usedMeanWait', value: (v, r) => Math.ceil(100 / v.p) },
        { name: 'usedPlainPowers', value: (v, r) => Math.ceil(Math.log(1 - v.C / 100) / Math.log(v.p / 100)) },
        { name: 'splitTheRiskInTwo', value: (v, r) => Math.ceil(Math.log((1 - v.C / 100) / 2) / Math.log(1 - v.p / 100)) },
      ],
      valid: (x) => x >= 1,
    },
  ],

  solution: (v, r) => [
    `A hole misses with a chance of 1 − ${v.p / 100} = ${g(1 - v.p / 100)}. All n holes miss with a chance of ${g(1 - v.p / 100)}ⁿ.`,
    `At least one success: 1 − ${g(1 - v.p / 100)}ⁿ ≥ ${v.C / 100}, so ${g(1 - v.p / 100)}ⁿ ≤ ${g(1 - v.C / 100)}.`,
    `n ≥ ln ${g(1 - v.C / 100)}/ln ${g(1 - v.p / 100)} = ${g(r.x)}, so ${r.n} holes.`,
  ],

  refs: ['Statistics: independent trials, chance of at least one success'],

  // Hand-solved: ln 0.1/ln 0.8 = 10.3, so 11.
  reference_instance: { vars: { p: 20, C: 90 }, answers: ['11'] },

  status: 'verified',
  bank_version: null,
};
