// MSTE-MAT-FATIGUE-001 — welded bridge detail under two kinds of trucks: fatigue life by adding the damage.
// Single item. Original scenario and wording (ROADMAP §3).
import { damageSum } from '../../../js/models/damageSum.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-FATIGUE-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Welded bridge detail under two kinds of trucks: fatigue life by adding the damage',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n1: { min: 800, max: 3000, step: 100, unit: 'trucks' },
    n2: { min: 100, max: 500, step: 50, unit: 'trucks' },
    N1: { min: 20, max: 60, step: 5, unit: 'million' },
    N2: { min: 3, max: 9, step: 1, unit: 'million' },
  },
  constraints: [
    { rule: 'both kinds matter', test: (v) => v.n1 / v.N1 >= 0.35 * (v.n2 / v.N2) && v.n2 / v.N2 >= 0.35 * (v.n1 / v.N1) },
    { rule: 'the life is 15 to 80 years', test: (v) => { let r; try { r = damageSum(v); } catch { return false; } return r.y >= 15 && r.y <= 80; } },
  ],

  stem: 'Each day {n1} medium trucks and {n2} heavy trucks cross a steel bridge. Each truck stresses a welded detail once. Tests show that the detail would crack after {N1} million medium trucks alone, or after {N2} million heavy trucks alone. Use Miner’s rule, which adds the shares of the life used, and 365 days a year.',

  figure: null,
  model: damageSum,
  live: null,

  items: [
    {
      ask: 'After how many years is the fatigue life of the detail used up?',
      pick: 'y', unit: 'years', sig: 3,
      distractors: [
        { name: 'mediumOnly', value: (v, r) => v.N1 / v.n1 / 0.000365 },
        { name: 'heavyOnly', value: (v, r) => v.N2 / v.n2 / 0.000365 },
        { name: 'sumOfLives', value: (v, r) => (v.N1 + v.N2) / (v.n1 + v.n2) / 0.000365 },
        { name: 'meanOfLives', value: (v, r) => (v.N1 / v.n1 + v.N2 / v.n2) / 0.00073 },
        { name: 'halfOnly', value: (v, r) => r.y / 2 },
        { name: 'allHeavy', value: (v, r) => v.N2 / (v.n1 + v.n2) / 0.000365 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `Medium trucks use 365(${v.n1})/(${v.N1} × 10⁶) = ${g((0.000365 * v.n1) / v.N1)} of the life in a year.`,
    `Heavy trucks use 365(${v.n2})/(${v.N2} × 10⁶) = ${g((0.000365 * v.n2) / v.N2)}. Together this is ${g(r.D)}.`,
    `1/${g(r.D)} = ${say(r.y)} years. Each heavy truck does much more damage than a medium one.`,
  ],

  refs: ['Materials: fatigue, Miner’s rule'],

  // Hand-solved: 0.073; 13.7.
  reference_instance: { vars: { n1: 1000, n2: 200, N1: 40, N2: 8 }, answers: ['54.8'] },

  status: 'verified',
  bank_version: null,
};
