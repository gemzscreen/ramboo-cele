// MSTE-CM-FORMREUSE-001 — formwork panels used many times: cost of a square meter for each use.
// Single item. Original scenario and wording (ROADMAP §3).
import { formReuse } from '../../../js/models/formReuse.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-FORMREUSE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Formwork panels used many times: cost of a square meter for each use',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 800, max: 1800, step: 50, unit: 'pesos' },
    p: { min: 4, max: 10, step: 1, unit: '%' },
    n: { min: 4, max: 12, step: 1, unit: '' },
    h: { min: 0.8, max: 1.6, step: 0.1, unit: 'h' },
    w: { min: 90, max: 140, step: 5, unit: 'pesos' },
  },
  constraints: [
  ],

  stem: 'Plywood panels for slab forms cost {P} pesos for each square meter and are used {n} times. Before every use except the first, repairs cost {p}% of this price. Placing and stripping take {h} worker-hours for each square meter and each use, at {w} pesos an hour. The panels have no value at the end.',

  figure: null,
  model: formReuse,
  live: null,

  items: [
    {
      ask: 'What does one square meter of formwork cost for each use?',
      pick: 'C', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'noRepair', value: (v, r) => r.a + r.l },
        { name: 'repairFirstToo', value: (v, r) => r.a + (v.P * v.p) / 100 + r.l },
        { name: 'noLabor', value: (v, r) => r.a + r.b },
        { name: 'oneRepair', value: (v, r) => r.a + (v.P * v.p) / (100 * v.n) + r.l },
        { name: 'fullPrice', value: (v, r) => v.P + r.l },
        { name: 'laborOnceOnly', value: (v, r) => r.a + r.b + r.l / v.n },
        { name: 'repairNotShared', value: (v, r) => r.a + (v.P * (v.n - 1) * v.p) / 100 + r.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.025 * r.C,
    },
  ],

  solution: (v, r) => [
    `Panels: ${v.P}/${v.n} = ${g(r.a)} pesos for each use.`,
    `Repairs: ${v.n - 1} times ${v.p / 100}(${v.P}) = ${g((v.P * (v.n - 1) * v.p) / 100)} pesos, shared by ${v.n} uses: ${g(r.b)} pesos. Labor: ${v.h}(${v.w}) = ${g(r.l)} pesos.`,
    `Together ${say(r.C)} pesos. ${r.l > r.a + r.b ? 'Here labor costs more than the panels and their repairs, so forms that go up faster save more than cheaper plywood.' : 'Here the panels and their repairs cost more than the labor, so careful stripping that allows more uses saves money.'}`,
  ],

  refs: ['Construction management: cost of formwork'],

  // Hand-solved: 1200 pesos, 6%, 8 uses, 1.2 h at 110: 345.
  reference_instance: { vars: { P: 1200, p: 6, n: 8, h: 1.2, w: 110 }, answers: ['345'] },

  status: 'verified',
  bank_version: null,
};
