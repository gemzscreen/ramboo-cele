// MSTE-SURV-LEVEL-001 — differential leveling over two setups: elevation of a point.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { levelRun } from '../../../js/models/levelRun.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const m = (x) => x.toFixed(3);

export default {
  id: 'MSTE-SURV-LEVEL-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Differential leveling over two setups: elevation of a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    BM: { min: 3, max: 15, step: 0.5, unit: 'm' },
    b1: { min: 1.2, max: 3.4, step: 0.05, unit: 'm' },
    f1: { min: 0.5, max: 2.4, step: 0.05, unit: 'm' },
    b2: { min: 1, max: 3.2, step: 0.05, unit: 'm' },
    f2: { min: 0.4, max: 2.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'readings differ from one another', test: (v) => new Set([v.b1, v.f1, v.b2, v.f2].map((x) => x.toFixed(2))).size === 4 && Math.abs(v.b1 + v.b2 - v.f1 - v.f2) >= 0.2 && Math.abs(v.b1 - v.f1) >= 0.2 && Math.abs(v.b2 - v.f2) >= 0.2 },
  ],

  stem: 'A level is set up between a benchmark at elevation {BM:mm} m and a turning point. The rod readings are {b1:mm} m on the benchmark and {f1:mm} m on the turning point. The level is then moved ahead. From the new setup the readings are {b2:mm} m on the turning point and {f2:mm} m on the top of a column footing.',

  figure: null,
  model: levelRun,
  live: null,

  items: [
    {
      ask: 'Determine the elevation of the top of the footing.',
      pick: 'E', unit: 'm', sig: 3, decimals: 3,
      distractors: [
        { name: 'addedReadingsOfTheTurningPoint', value: (v, r) => v.BM + v.b1 + v.f1 + v.b2 - v.f2 },
        { name: 'swappedBacksightAndForesight', value: (v, r) => v.BM - v.b1 + v.f1 - v.b2 + v.f2 },
        { name: 'stoppedAtTurningPoint', value: (v, r) => r.TP },
        { name: 'leftOutFirstSetup', value: (v, r) => v.BM + v.b2 - v.f2 },
        { name: 'gaveHeightOfInstrument', value: (v, r) => r.H2 },
        { name: 'mixedSecondReadings', value: (v, r) => r.TP - v.b2 + v.f2 },
      ],
    },
  ],

  solution: (v, r) => [
    `First setup: height of instrument = ${m(v.BM)} + ${m(v.b1)} = ${m(r.H1)} m. Turning point = ${m(r.H1)} − ${m(v.f1)} = ${m(r.TP)} m.`,
    `Second setup: height of instrument = ${m(r.TP)} + ${m(v.b2)} = ${m(r.H2)} m. Footing = ${m(r.H2)} − ${m(v.f2)} = ${m(r.E)} m.`,
  ],

  refs: ['Differential leveling: HI = elevation + backsight; elevation = HI − foresight'],

  // Hand-solved: 12 + 1.85 - 0.90 = 12.95; + 2.10 - 1.35 = 13.70.
  reference_instance: { vars: { BM: 12, b1: 1.85, f1: 0.9, b2: 2.1, f2: 1.35 }, answers: ['13.700'] },

  status: 'verified',
  bank_version: null,
};
