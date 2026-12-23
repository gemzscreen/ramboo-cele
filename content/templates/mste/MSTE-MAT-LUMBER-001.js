// MSTE-MAT-LUMBER-001 — cost of lumber by the board foot.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { boardFeet } from '../../../js/models/boardFeet.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => String(Number(x.toPrecision(5)));
const peso = (x) => Math.round(x).toLocaleString('en-US');

export default {
  id: 'MSTE-MAT-LUMBER-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Lumber in board feet and its cost',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 20, max: 80, step: 5, unit: 'pieces' },
    t: { min: 2, max: 3, step: 1, unit: 'in' },
    w: { min: 4, max: 10, step: 2, unit: 'in' },
    L: { min: 8, max: 16, step: 2, unit: 'ft' },
    p: { min: 40, max: 75, step: 5, unit: '₱' },
  },
  constraints: [
    { rule: 'the cost is exact to four significant figures', test: (v) => { const x = boardFeet(v).cost; return Math.abs(Number(x.toPrecision(4)) - x) < 1e-6; } },
  ],

  stem: 'A carpenter orders {n} pieces of {t} in × {w} in lumber, each {L} ft long, for roof framing. The supplier charges ₱{p} per board foot, based on these nominal sizes.',

  figure: null,
  model: boardFeet,
  live: null,

  items: [
    {
      ask: 'Determine the cost of the lumber.',
      pick: 'cost', unit: '₱', sig: 4,
      distractors: [
        { name: 'priceOfThePiecesPerFootOnly', value: (v, r) => v.n * v.L * v.p },
        { name: 'dividedByTen', value: (v, r) => (v.n * v.t * v.w * v.L * v.p) / 10 },
        { name: 'gaveOneInchThickness', value: (v, r) => r.cost / v.t },
        { name: 'usedFeetForTheThickness', value: (v, r) => r.cost / 12 },
        { name: 'dividedByTwentyFour', value: (v, r) => r.cost / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `One board foot is a piece 1 in thick, 12 in wide and 1 ft long, so each piece has ${v.t}(${v.w})(${v.L})/12 = ${g(r.each)} board feet.`,
    `The order has ${v.n}(${v.t})(${v.w})(${v.L})/12 = ${g(r.bf)} board feet.`,
    `Cost = ${g(r.bf)}(₱${v.p}) = ₱${peso(r.cost)}.`,
  ],

  refs: ['Board feet = thickness (in) × width (in) × length (ft)/12'],

  // Hand-solved: 30(2)(6)(12)/12 = 360 bd ft; 360(50) = 18000.
  reference_instance: { vars: { n: 30, t: 2, w: 6, L: 12, p: 50 }, answers: ['18000'] },

  status: 'verified',
  bank_version: null,
};
