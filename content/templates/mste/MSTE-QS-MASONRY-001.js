// MSTE-QS-MASONRY-001 — number of concrete hollow blocks for a perimeter wall.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { blockCount, wholeBlocks as up } from '../../../js/models/blockCount.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-QS-MASONRY-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Quantity of concrete hollow blocks for a wall with an opening and an allowance for waste',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 20, max: 80, step: 2, unit: 'm' },
    H: { min: 2.4, max: 3.6, step: 0.2, unit: 'm' },
    Ao: { min: 6, max: 20, step: 1, unit: 'm²' },
    k: { min: 5, max: 10, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'at least 1300 blocks, so every choice is a whole number of four digits', test: (v) => blockCount(v).count >= 1300 },
    { rule: 'openings take 8% to 25% of the wall', test: (v) => { const k = v.Ao / (v.L * v.H); return k >= 0.08 && k <= 0.25; } },
  ],

  stem: 'A school perimeter wall is {L} m long and {H} m high. Gates and openings take up {Ao} m² of it. The wall is built of concrete hollow blocks that cover 400 mm by 200 mm each, mortar joint included. An allowance of {k}% is added for breakage and cutting.',

  figure: null,
  model: blockCount,
  live: null,

  items: [
    {
      ask: 'What is the least number of whole blocks to order?',
      pick: 'order', unit: 'blocks', sig: 4,
      distractors: [
        { name: 'forgotTheWaste', value: (v, r) => up(r.bare) },
        { name: 'forgotTheOpenings', value: (v, r) => up(r.gross * (1 + v.k / 100)) },
        { name: 'forgotBoth', value: (v, r) => up(r.gross) },
        { name: 'usedTenPerSquareMetre', value: (v, r) => up(10 * r.net * (1 + v.k / 100)) },
        { name: 'addedTheOpenings', value: (v, r) => up(((v.L * v.H + v.Ao) / 0.08) * (1 + v.k / 100)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Net wall area: ${v.L}(${v.H}) − ${v.Ao} = ${g(r.net)} m².`,
    `One block covers 0.40(0.20) = 0.08 m², so 12.5 blocks are needed per square metre: ${g(r.net)}(12.5) = ${g(r.bare)} blocks.`,
    `With ${v.k}% allowance: ${g(r.bare)}(${1 + v.k / 100}) = ${g(r.count)}. An order is rounded up to whole blocks: ${r.order}.`,
  ],

  refs: ['Quantity surveying: 400 mm × 200 mm blocks, 12.5 per square metre of wall'],

  // Hand-solved: 40(3) - 12 = 108 m2; x 12.5 = 1350; x 1.05 = 1417.5, rounded up to 1418.
  reference_instance: { vars: { L: 40, H: 3, Ao: 12, k: 5 }, answers: ['1418'] },

  status: 'verified',
  bank_version: null,
};
