// MSTE-SAFE-TRENCH-001 — top width of a sloped trench with a clear strip for spoil.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { slopedTrench } from '../../../js/models/slopedTrench.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SAFE-TRENCH-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Safe excavation: top width of a trench with sloped sides and a clear strip on both sides',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    D: { min: 2, max: 5, step: 0.25, unit: 'm' },
    k: { min: 0.5, max: 1.5, step: 0.25, unit: '' },
    c: { min: 1, max: 1.6, step: 0.2, unit: 'm' },
  },
  constraints: [],

  stem: 'A trench for a drain is {b} m wide at the bottom and {D} m deep. To keep it from caving in, the safety plan calls for both sides to be sloped back {k} m for every metre of depth. Excavated soil and equipment must stay at least {c} m back from each top edge.',

  figure: null,
  model: slopedTrench,
  live: null,

  items: [
    {
      ask: 'Determine the total width at ground level taken up by the sloped trench and the clear strips on both sides.',
      pick: 'total', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveTopWidthOnly', value: (v, r) => r.top },
        { name: 'slopedOneSideOnly', value: (v, r) => v.b + r.run + 2 * v.c },
        { name: 'invertedTheSlope', value: (v, r) => v.b + (2 * v.D) / v.k + 2 * v.c },
        { name: 'clearSpaceOnOneSide', value: (v, r) => r.top + v.c },
        { name: 'forgotTheBottomWidth', value: (v, r) => r.total - v.b },
        { name: 'keptSidesVertical', value: (v, r) => v.b + 2 * v.c },
      ],
    },
  ],

  solution: (v, r) => [
    `Each side is cut back ${v.k}(${v.D}) = ${g(r.run)} m.`,
    `Width at ground level: ${v.b} + 2(${g(r.run)}) = ${g(r.top)} m.`,
    `With a clear strip on both sides: ${g(r.top)} + 2(${v.c}) = ${f(r.total)} m.`,
    'Spoil piled at the edge adds load to the side of the trench, which is why the strip must stay clear.',
  ],

  refs: ['Construction safety: sloped excavations and setback of spoil from the edge'],

  // Hand-solved: 0.75(3) = 2.25; 1.2 + 4.5 = 5.7; + 2.0 = 7.70.
  reference_instance: { vars: { b: 1.2, D: 3, k: 0.75, c: 1 }, answers: ['7.70'] },

  status: 'verified',
  bank_version: null,
};
