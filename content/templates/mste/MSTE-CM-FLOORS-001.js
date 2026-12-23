// MSTE-CM-FLOORS-001 — two crews that climb a building: earliest start that keeps the faster crew working.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lineOfBalance } from '../../../js/models/lineOfBalance.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-FLOORS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Two crews that climb a building: earliest start that keeps the faster crew working',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 6, max: 20, step: 1, unit: 'floors' },
    d1: { min: 4, max: 9, step: 1, unit: 'days' },
    d2: { min: 2, max: 7, step: 1, unit: 'days' },
    b: { min: 2, max: 5, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'the second crew is faster by 1 to 4 days', test: (v) => v.d1 - v.d2 >= 1 && v.d1 - v.d2 <= 4 },
  ],

  stem: 'In a building of {n} equal floors, a crew for masonry needs {d1} days on each floor and a crew for plaster needs {d2} days. Both work from the lowest floor up, one floor after another. On every floor the plaster may start only when the masonry has been finished for at least {b} days. The plaster crew must work without a stop once it has started.',

  figure: null,
  model: lineOfBalance,
  live: null,

  items: [
    {
      ask: 'How many days after the masonry starts should the plaster crew start, at the earliest?',
      pick: 'start2', unit: 'days', sig: 3, decimals: 0,
      distractors: [
        { name: 'usedFirstFloorOnly', value: (v, r) => v.d1 + v.b },
        { name: 'waitedForWholeMasonry', value: (v, r) => v.n * v.d1 + v.b },
        { name: 'leftOutBuffer', value: (v, r) => r.start2 - v.b },
        { name: 'countedAllFloorsOfPlaster', value: (v, r) => Math.abs(v.n * v.d1 + v.b - v.n * v.d2) },
        { name: 'gaveWholeDuration', value: (v, r) => r.T },
        { name: 'leftOutMasonryOfTopFloor', value: (v, r) => Math.max(1, (v.n - 1) * (v.d1 - v.d2) + v.b) },
        { name: 'gaveMasonryOnly', value: (v, r) => v.n * v.d1 },
      ],
      valid: (x) => x >= 1,
    },
  ],

  solution: (v, r) => [
    `The plaster crew is faster, so it comes closest to the masons on the top floor. That floor governs.`,
    `The masonry of the top floor ends on day ${v.n}(${v.d1}) = ${r.first}. Plaster may start there on day ${r.first} + ${v.b} = ${r.first + v.b}.`,
    `Before that the plaster crew needs ${v.n - 1}(${v.d2}) = ${(v.n - 1) * v.d2} days for the floors below. Start: ${r.first + v.b} − ${(v.n - 1) * v.d2} = ${r.start2} days after the masonry.`,
    `All the plaster ends on day ${r.T}.`,
  ],

  refs: ['Construction management: line of balance for repeated floors'],

  // Hand-solved: 72 + 2 − 11(4) = 30.
  reference_instance: { vars: { n: 12, d1: 6, d2: 4, b: 2 }, answers: ['30'] },

  status: 'verified',
  bank_version: null,
};
