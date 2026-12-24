// MSTE-QS-ROOFSHEETS-001 — waterproof sheets on a flat roof: number of rolls with laps.
// Single item. Original scenario and wording (ROADMAP §3).
import { roofSheets } from '../../../js/models/roofSheets.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-ROOFSHEETS-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Waterproof sheets on a flat roof: number of rolls with laps',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 250, max: 900, step: 10, unit: 'm²' },
    w: { min: 1, max: 1, step: 1, unit: 'm' },
    l: { min: 10, max: 15, step: 2.5, unit: 'm' },
    s: { min: 80, max: 120, step: 10, unit: 'mm' },
    e: { min: 100, max: 200, step: 50, unit: 'mm' },
    p: { min: 5, max: 10, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the number of rolls is clear', test: (v) => { let r; try { r = roofSheets(v); } catch { return false; } return r.x % 1 >= 0.12 && r.x % 1 <= 0.92 && r.n >= 25; } },
  ],

  stem: 'A flat roof with an area of {A} m² is covered with one layer of waterproof sheet. The sheet comes in rolls {w} m wide and {l} m long. Each sheet overlaps the next one by {s} mm along its side and by {e} mm at its end. Add {p}% to the area of the roof for edges and cutting.',

  figure: null,
  model: roofSheets,
  live: null,

  items: [
    {
      ask: 'How many rolls must be bought?',
      pick: 'n', unit: 'rolls', sig: 3, decimals: 0,
      distractors: [
        { name: 'noLaps', value: (v, r) => Math.ceil((v.A * (1 + v.p / 100)) / (v.w * v.l)) },
        { name: 'noLapsNoWaste', value: (v, r) => r.plain },
        { name: 'noWaste', value: (v, r) => Math.ceil(v.A / r.a) },
        { name: 'lapsOnBothSides', value: (v, r) => Math.ceil((v.A * (1 + v.p / 100)) / ((v.w - v.s / 500) * (v.l - v.e / 500))) },
        { name: 'wasteTwice', value: (v, r) => Math.ceil((v.A * (1 + v.p / 100) ** 2) / r.a) },
        { name: 'lapsAdded', value: (v, r) => Math.ceil((v.A * (1 + v.p / 100)) / ((v.w + v.s / 1000) * (v.l + v.e / 1000))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.015 * r.n,
    },
  ],

  solution: (v, r) => [
    `A roll covers (${v.w} − ${v.s / 1000})(${v.l} − ${v.e / 1000}) = ${g(r.a)} m² of roof.`,
    `With the allowance: ${v.A}(${g(1 + v.p / 100)}) = ${g(v.A * (1 + v.p / 100))} m².`,
    `${g(v.A * (1 + v.p / 100))}/${g(r.a)} = ${g(r.x)}, so ${r.n} rolls. The laps alone take ${g(100 * (1 - r.a / (v.w * v.l)))}% of every roll.`,
  ],

  refs: ['Quantity surveying: roofing and waterproofing'],

  // Hand-solved: 420/8.82 = 47.6, so 48.
  reference_instance: { vars: { A: 400, w: 1, l: 10, s: 100, e: 200, p: 5 }, answers: ['48'] },

  status: 'verified',
  bank_version: null,
};
