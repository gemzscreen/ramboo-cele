// MSTE-TRANS-CRASH-001 — crash rate of a road section.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { crashRate } from '../../../js/models/crashRate.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-CRASH-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Crash rate of a road section per 100 million vehicle-kilometres',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    n: { min: 10, max: 60, step: 1, unit: 'crashes' },
    Q: { min: 4000, max: 15000, step: 500, unit: 'vehicles' },
    L: { min: 3, max: 12, step: 0.5, unit: 'km' },
    y: { min: 2, max: 5, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'rate between 15 and 150', test: (v) => { const r = crashRate(v).rate; return r >= 15 && r <= 150; } },
  ],

  stem: 'Police records show {n} crashes in {y} years on a {L} km section of a national highway. The average daily traffic over that time was {Q} vehicles. Take 365 days in a year.',

  figure: null,
  model: crashRate,
  live: null,

  items: [
    {
      ask: 'Determine the crash rate per 100 million vehicle-kilometres.',
      pick: 'rate', unit: '', sig: 3,
      distractors: [
        { name: 'usedMillionVehicles', value: (v, r) => (v.n * 1e6) / (v.Q * 365 * v.y) },
        { name: 'forgotTheYears', value: (v, r) => r.rate * v.y },
        { name: 'forgotTheLength', value: (v, r) => r.rate * v.L },
        { name: 'usedOneMillion', value: (v, r) => r.rate / 100 },
        { name: 'multipliedByLength', value: (v, r) => r.rate * v.L * v.L },
      ],
    },
  ],

  solution: (v, r) => [
    `Exposure: ${v.Q}(365)(${v.y})(${v.L}) = ${g(r.vkm / 1e6)} million vehicle-kilometres.`,
    `Rate = ${v.n}(100)/${g(r.vkm / 1e6)} = ${f(r.rate)} crashes per 100 million vehicle-kilometres.`,
    'Dividing by the exposure lets roads of different length and traffic be compared.',
  ],

  refs: ['Traffic safety: section crash rate = crashes × 10⁸/(ADT × 365 × years × length)'],

  // Hand-solved: 8000(365)(3)(5) = 43.8 million; 2400/43.8 = 54.79.
  reference_instance: { vars: { n: 24, Q: 8000, L: 5, y: 3 }, answers: ['54.8'] },

  status: 'verified',
  bank_version: null,
};
