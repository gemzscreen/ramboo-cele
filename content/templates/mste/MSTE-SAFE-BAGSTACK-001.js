// MSTE-SAFE-BAGSTACK-001 — cement bags on pallets in an upper floor: layers that the floor can carry.
// Single item. Original scenario and wording (ROADMAP §3).
import { bagStack } from '../../../js/models/bagStack.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-BAGSTACK-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Cement bags on pallets in an upper floor: layers that the floor can carry',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 4, max: 12, step: 0.2, unit: 'kPa' },
    a: { min: 1.2, max: 1.6, step: 0.1, unit: 'm' },
    b: { min: 1.2, max: 1.6, step: 0.1, unit: 'm' },
    m: { min: 4, max: 8, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a stack of a usual height', test: (v) => { let r; try { r = bagStack(v); } catch { return false; } return r.N >= 3 && r.N <= 8; } },
    { rule: 'not on the edge of another number', test: (v) => { let r; try { r = bagStack(v); } catch { return false; } return r.x - Math.floor(r.x) >= 0.08 && r.x - Math.floor(r.x) <= 0.92; } },
    { rule: 'the bags fit on the area', test: (v) => 0.2 * v.m <= 0.95 * v.a * v.b },
  ],

  stem: 'Bags of cement of 40 kg are stored on pallets on an upper floor of a building under construction. The floor may be loaded with {q} kPa. Each pallet takes a floor area of {a} m × {b} m, with the narrow gaps around it, and weighs 25 kg. One layer has {m} bags. Take g = 9.81 m/s².',

  figure: null,
  model: bagStack,
  live: null,

  items: [
    {
      ask: 'How many layers may be stacked at most?',
      pick: 'N', unit: 'layers', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedUp', value: (v, r) => r.N + 1 },
        { name: 'oneLess', value: (v, r) => r.N - 1 },
        { name: 'twoMore', value: (v, r) => r.N + 2 },
        { name: 'fiftyKilograms', value: (v, r) => Math.floor((r.L / 0.00981 - 25) / (50 * v.m)) },
        { name: 'twoLess', value: (v, r) => r.N - 2 },
      ],
      valid: (x, v, r) => Math.abs(x - Math.round(x)) < 1e-9 && x >= 1 && Math.abs(x - r.N) >= 1,
    },
  ],

  solution: (v, r) => [
    `One pallet with its bags may weigh ${v.q}(${v.a})(${v.b}) = ${g(r.L)} kN, which is ${g(r.L / 0.00981)} kg.`,
    `Without the pallet ${g(r.L / 0.00981 - 25)} kg are left for the bags. One layer weighs 40(${v.m}) = ${40 * v.m} kg.`,
    `${g(r.L / 0.00981 - 25)}/${40 * v.m} = ${g(r.x)}, so ${r.N} layers. A high stack can also topple, and the pallets must stand level.`,
  ],

  refs: ['Safety: storage of materials'],

  // Hand-solved: 7.2 kPa, 1.2 by 1.2 m, 5 bags: 5.
  reference_instance: { vars: { q: 7.2, a: 1.2, b: 1.2, m: 5 }, answers: ['5'] },

  status: 'verified',
  bank_version: null,
};
