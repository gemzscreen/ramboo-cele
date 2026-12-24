// MSTE-MAT-RUST-001 — steel sheet pile that rusts on both sides: years of service.
// Single item. Original scenario and wording (ROADMAP §3).
import { rustLife } from '../../../js/models/rustLife.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-RUST-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Steel sheet pile that rusts on both sides: years of service',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 10, max: 16, step: 0.5, unit: 'mm' },
    tm: { min: 6, max: 11, step: 0.5, unit: 'mm' },
    a: { min: 0.08, max: 0.2, step: 0.01, unit: 'mm/year' },
    b: { min: 0.01, max: 0.04, step: 0.01, unit: 'mm/year' },
    n: { min: 8, max: 20, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the wall serves 25 to 90 years', test: (v) => { let r; try { r = rustLife(v); } catch { return false; } return r.y >= 25 && r.y <= 90; } },
  ],

  stem: 'The sheet piles of a wharf are {t} mm thick. The least thickness that their strength requires is {tm} mm. Without protection, rust takes {a} mm a year on the water side and {b} mm a year on the soil side. A coating keeps the water side free of rust for the first {n} years. The soil side has no coating.',

  figure: null,
  model: rustLife,
  live: null,

  items: [
    {
      ask: 'After how many years do the sheets reach their least thickness?',
      pick: 'y', unit: 'years', sig: 3,
      distractors: [
        { name: 'leftOutCoating', value: (v, r) => r.y0 },
        { name: 'coatingAdded', value: (v, r) => r.y0 + v.n },
        { name: 'waterSideOnly', value: (v, r) => v.n + (v.t - v.tm) / v.a },
        { name: 'soilSideOnly', value: (v, r) => (v.t - v.tm) / v.b },
        { name: 'afterCoating', value: (v, r) => r.y - v.n },
        { name: 'meanRate', value: (v, r) => (2 * (v.t - v.tm)) / (v.a + v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.02 * r.y,
    },
  ],

  solution: (v, r) => [
    `Steel that may rust away: ${v.t} − ${v.tm} = ${g(v.t - v.tm)} mm.`,
    `In the first ${v.n} years only the soil side rusts: ${v.b}(${v.n}) = ${g(v.b * v.n)} mm. ${g(v.t - v.tm - v.b * v.n)} mm is left to lose.`,
    `After that both sides rust, ${v.a} + ${v.b} = ${g(v.a + v.b)} mm a year: ${g(v.t - v.tm - v.b * v.n)}/${g(v.a + v.b)} = ${g(r.y - v.n)} years more. Total: ${say(r.y)} years.`,
  ],

  refs: ['Materials: corrosion of steel'],

  // Hand-solved: 10 + 3.8/0.12.
  reference_instance: { vars: { t: 12, tm: 8, a: 0.1, b: 0.02, n: 10 }, answers: ['41.7'] },

  status: 'verified',
  bank_version: null,
};
