// MSTE-HWY-CEMENTBASE-001 — cement-treated base: distance between rows of cement bags.
// Single item. Original scenario and wording (ROADMAP §3).
import { cementBase } from '../../../js/models/cementBase.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-CEMENTBASE-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'Cement-treated base: distance between rows of cement bags',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 150, max: 250, step: 10, unit: 'mm' },
    g: { min: 1700, max: 2000, step: 10, unit: 'kg/m³' },
    c: { min: 4, max: 8, step: 0.5, unit: '%' },
    w: { min: 5, max: 8, step: 0.5, unit: 'm' },
    n: { min: 4, max: 8, step: 1, unit: 'bags' },
    b: { min: 40, max: 40, step: 1, unit: 'kg' },
  },
  constraints: [
    { rule: 'the rows stand 1 to 4 m apart', test: (v) => { const d = (v.n * v.b * 1e5) / (v.t * v.g * v.c * v.w); return d >= 1 && d <= 4; } },
  ],

  stem: 'The soil of a road {w} m wide is mixed in place with cement to make a base {t} mm thick after rolling. The dry density of the soil in the finished base is {g} kg/m³, and the cement is {c}% of the dry soil by mass. Before mixing, the bags of {b} kg are set out in rows across the road, {n} bags in each row.',

  figure: null,
  model: cementBase,
  live: null,

  items: [
    {
      ask: 'How far apart, center to center, must the rows be?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneBag', value: (v, r) => r.d / v.n },
        { name: 'perHalf', value: (v, r) => r.d / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.d },
        { name: 'usedLooseWidth', value: (v, r) => ((v.n - 1) * v.b) / (r.a * v.w) },
        { name: 'oneMoreBag', value: (v, r) => ((v.n + 1) * v.b) / (r.a * v.w) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `Cement for 1 m²: ${v.t / 1000}(${v.g})(${g(v.c / 100)}) = ${g(r.a)} kg.`,
    `A row of ${v.n} bags holds ${v.n * v.b} kg, enough for ${v.n * v.b}/${g(r.a)} = ${g((v.n * v.b) / r.a)} m².`,
    `On a width of ${v.w} m this is ${g((v.n * v.b) / r.a)}/${v.w} = ${say(r.d)} m of road for each row.`,
  ],

  refs: ['Highway engineering: cement-treated base'],

  // Hand-solved: 240/120.
  reference_instance: { vars: { t: 200, g: 2000, c: 5, w: 6, n: 6, b: 40 }, answers: ['2.00'] },

  status: 'verified',
  bank_version: null,
};
