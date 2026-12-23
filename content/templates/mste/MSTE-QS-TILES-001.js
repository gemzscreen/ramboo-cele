// MSTE-QS-TILES-001 — square floor tiles for a room, with an allowance for cutting and breakage.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { floorTiles } from '../../../js/models/floorTiles.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-QS-TILES-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Square floor tiles for a room, with an allowance for cutting and breakage',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 5, max: 16, step: 0.5, unit: 'm' },
    W: { min: 4, max: 10, step: 0.5, unit: 'm' },
    side: { min: 300, max: 600, step: 100, unit: 'mm' },
    waste: { min: 5, max: 10, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'rounding the net number first gives the same count', test: (v) => { const net = (v.L * v.W) / (v.side / 1000) ** 2; const w = 1 + v.waste / 100; return Math.ceil(net * w - 1e-9) === Math.ceil(Math.ceil(net - 1e-9) * w - 1e-9); } },
    { rule: 'from 60 to 990 tiles', test: (v) => { const k = (v.L * v.W) / (v.side / 1000) ** 2; return k >= 60 && k <= 900; } },
    { rule: 'the length is not less than the width', test: (v) => v.L >= v.W },
  ],

  stem: 'The floor of a clinic is {L} m by {W} m. It is to be covered with square tiles {side} mm on a side. Joints are neglected. Add {waste}% to the net number of tiles for cutting and breakage, and round up only the final number.',

  figure: null,
  model: floorTiles,
  live: null,

  items: [
    {
      ask: 'How many whole tiles should be bought?',
      pick: 'count', unit: 'tiles', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutAllowance', value: (v, r) => Math.ceil(r.area / r.tile - 1e-9) },
        { name: 'tookAllowanceOff', value: (v, r) => Math.ceil((r.area / r.tile) * (1 - v.waste / 100) - 1e-9) },
        { name: 'addedAllowanceToBothSides', value: (v, r) => Math.ceil((r.area / r.tile) * (1 + v.waste / 100) ** 2 - 1e-9) },
        { name: 'leftOutPartTiles', value: (v, r) => Math.floor(v.L / (v.side / 1000) + 1e-9) * Math.floor(v.W / (v.side / 1000) + 1e-9) },
        { name: 'usedDividedAllowance', value: (v, r) => Math.ceil(r.area / r.tile / (1 + v.waste / 100) - 1e-9) },
        { name: 'doubledAllowance', value: (v, r) => Math.ceil((r.area / r.tile) * (1 + v.waste / 50) - 1e-9) },
      ],
    },
  ],

  solution: (v, r) => [
    `Floor: ${v.L}(${v.W}) = ${p(r.area)} m². One tile: ${p(v.side / 1000)}² = ${p(r.tile)} m². Net number: ${p(Math.round((100 * r.area) / r.tile) / 100)}.`,
    `With the allowance: ${p(Math.round((100 * r.area) / r.tile) / 100)}(1 + ${p(v.waste / 100)}) = ${p(Math.round(100 * r.exact) / 100)}. Buy ${r.count} tiles.`,
  ],

  refs: ['Quantity takeoff: area of the floor over the area of a tile'],

  // Hand-solved: 24/0.16 = 150; × 1.05 = 157.5, so 158.
  reference_instance: { vars: { L: 6, W: 4, side: 400, waste: 5 }, answers: ['158'] },

  status: 'verified',
  bank_version: null,
};
