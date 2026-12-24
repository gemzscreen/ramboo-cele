// MSTE-SURV-OLDMAP-001 — old paper map that has shrunk: true area of a lot.
// Single item. Original scenario and wording (ROADMAP §3).
import { oldMap } from '../../../js/models/oldMap.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-OLDMAP-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Old paper map that has shrunk: true area of a lot',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 20, max: 180, step: 5, unit: 'cm²' },
    M: { min: 500, max: 5000, step: 500, unit: '' },
    s: { min: 2, max: 5, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the scale is a usual one', test: (v) => [500, 1000, 2000, 4000, 5000].includes(v.M) },
  ],

  stem: 'An old paper map was drawn at a scale of 1 to {M}. In the dry air of the archive the paper has shrunk evenly. A line that was drawn 100 mm long is now {s}% shorter. On the map as it is now, a lot measures {A} cm².',

  figure: null,
  model: oldMap,
  live: null,

  items: [
    {
      ask: 'What is the true area of the lot?',
      pick: 'H', unit: 'hectares', sig: 3,
      distractors: [
        { name: 'leftOut', value: (v, r) => r.plain },
        { name: 'onceOnly', value: (v, r) => r.plain / (1 - v.s / 100) },
        { name: 'wrongWay', value: (v, r) => r.plain * (1 - v.s / 100) ** 2 },
        { name: 'wrongWayOnce', value: (v, r) => r.plain * (1 - v.s / 100) },
        { name: 'fourTimes', value: (v, r) => r.plain / (1 - v.s / 100) ** 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.012 * r.H,
    },
  ],

  solution: (v, r) => [
    `Lengths on the paper are now ${g(1 - v.s / 100)} times as long as when they were drawn, so areas are ${g((1 - v.s / 100) ** 2)} times as large.`,
    `The lot was drawn with ${v.A}/${g((1 - v.s / 100) ** 2)} = ${g(v.A / (1 - v.s / 100) ** 2)} cm².`,
    `1 cm on the map is ${g(v.M / 100)} m, so 1 cm² is ${g((v.M / 100) ** 2)} m². The area is ${g(v.A / (1 - v.s / 100) ** 2)}(${g((v.M / 100) ** 2)}) = ${g(10000 * r.H)} m², or ${say(r.H)} ha.`,
  ],

  refs: ['Surveying: map scale, shrinkage of paper'],

  // Hand-solved: 100/0.9409 = 106.28 cm2 x 400 m2 = 4.25 ha.
  reference_instance: { vars: { A: 100, M: 2000, s: 3 }, answers: ['4.25'] },

  status: 'verified',
  bank_version: null,
};
