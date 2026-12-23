// MSTE-QS-CEMENT-001 — bags of cement for a slab on ground, with an allowance for waste.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { slabCement } from '../../../js/models/slabCement.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-QS-CEMENT-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Bags of cement for a slab on ground, with an allowance for waste',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 8, max: 24, step: 1, unit: 'm' },
    W: { min: 5, max: 12, step: 1, unit: 'm' },
    t: { min: 100, max: 200, step: 25, unit: 'mm' },
    f: { min: 7.5, max: 9.5, step: 0.5, unit: 'bags/m³' },
    waste: { min: 3, max: 8, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'between 40 and 400 bags', test: (v) => { const k = (v.L * v.W * v.t * v.f) / 1000; return k >= 40 && k <= 400; } },
    { rule: 'the length is not less than the width', test: (v) => v.L >= v.W },
  ],

  stem: 'A concrete slab on ground is {L} m long, {W} m wide and {t} mm thick. The mix takes {f} bags of 40 kg cement for each cubic meter of concrete. Allow {waste}% for waste.',

  figure: null,
  model: slabCement,
  live: null,

  items: [
    {
      ask: 'How many whole bags of cement should be ordered?',
      pick: 'count', unit: 'bags', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutWaste', value: (v, r) => Math.ceil(r.volume * v.f - 1e-9) },
        { name: 'tookWasteOff', value: (v, r) => Math.ceil(r.volume * v.f * (1 - v.waste / 100) - 1e-9) },
        { name: 'usedFiftyKilogramBags', value: (v, r) => Math.ceil(r.bags * 0.8 - 1e-9) },
        { name: 'usedTwiceTheWaste', value: (v, r) => Math.ceil(r.volume * v.f * (1 + v.waste / 50) - 1e-9) },
        { name: 'usedNinetyFourPoundBags', value: (v, r) => Math.ceil((r.bags * 40) / 42.6 - 1e-9) },
      ],
    },
  ],

  solution: (v, r) => [
    `Volume: ${v.L}(${v.W})(${p(v.t / 1000)}) = ${p(r.volume)} m³.`,
    `Cement: ${p(r.volume)}(${v.f})(1 + ${p(v.waste / 100)}) = ${p(r.bags)} bags. Order ${r.count} bags.`,
  ],

  refs: ['Quantity takeoff: volume × cement factor × (1 + waste)'],

  // Hand-solved: 12 m³ × 9 × 1.05 = 113.4, so 114.
  reference_instance: { vars: { L: 12, W: 8, t: 125, f: 9, waste: 5 }, answers: ['114'] },

  status: 'verified',
  bank_version: null,
};
