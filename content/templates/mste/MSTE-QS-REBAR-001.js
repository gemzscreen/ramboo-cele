// MSTE-QS-REBAR-001 — mass of reinforcing bars to order, with an allowance for waste.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { barMass } from '../../../js/models/barMass.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-QS-REBAR-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Mass of reinforcing bars to order, with an allowance for waste',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    db: { min: 12, max: 28, step: 4, unit: 'mm' },
    n: { min: 20, max: 90, step: 5, unit: 'bars' },
    L: { min: 6, max: 12, step: 1.5, unit: 'm' },
    waste: { min: 3, max: 10, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'between 200 and 4000 kg', test: (v) => { const k = (v.db * v.db * v.n * v.L) / 162; return k >= 200 && k <= 4000; } },
  ],

  stem: 'A bar schedule lists {n} straight deformed bars, {db} mm in diameter and {L} m long. Steel has a density of 7850 kg/m³. Allow {waste}% for waste.',

  figure: null,
  model: barMass,
  live: null,

  items: [
    {
      ask: 'What mass of steel should be ordered?',
      pick: 'mass', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutWaste', value: (v, r) => r.net },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.mass },
        { name: 'tookWasteOff', value: (v, r) => r.net * (1 - v.waste / 100) },
        { name: 'usedSquareBar', value: (v, r) => (4 * r.mass) / Math.PI },
        { name: 'leftOutQuarterAndPi', value: (v, r) => (v.db * v.db * 7850 * v.n * v.L) / 2e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Mass of one meter: (π/4)(${p(v.db / 1000)})²(7850) = ${g(r.unit)} kg/m.`,
    `Net mass: ${g(r.unit)}(${v.n})(${v.L}) = ${g(r.net)} kg. With waste: ${g(r.net)}(1 + ${p(v.waste / 100)}) = ${f(r.mass)} kg.`,
  ],

  refs: ['Mass of a round bar: (π/4)d²ρ for each meter'],

  // Hand-solved: 1.57834(450) = 710.25; × 1.05 = 745.8.
  reference_instance: { vars: { db: 16, n: 50, L: 9, waste: 5 }, answers: ['746'] },

  status: 'verified',
  bank_version: null,
};
