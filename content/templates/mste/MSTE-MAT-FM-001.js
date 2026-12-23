// MSTE-MAT-FM-001 — fineness modulus of sand.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { finenessModulus } from '../../../js/models/finenessModulus.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-MAT-FM-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Sieve analysis of sand: fineness modulus',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r1: { min: 5, max: 25, step: 10, unit: 'g' },
    r2: { min: 50, max: 80, step: 10, unit: 'g' },
    r3: { min: 80, max: 110, step: 10, unit: 'g' },
    r4: { min: 100, max: 130, step: 10, unit: 'g' },
    r5: { min: 90, max: 120, step: 10, unit: 'g' },
    r6: { min: 40, max: 70, step: 10, unit: 'g' },
  },
  constraints: [
    { rule: 'at least 5 g is left for the pan', test: (v) => v.r1 + v.r2 + v.r3 + v.r4 + v.r5 + v.r6 <= 495 },
    { rule: 'fineness modulus of concrete sand, 2.3 to 3.1', test: (v) => { const x = finenessModulus(v).FM; return x >= 2.3 && x <= 3.1; } },
  ],

  stem: 'A 500 g sample of dry river sand is shaken through a stack of sieves. The masses held on the sieves are: No. 4, {r1} g; No. 8, {r2} g; No. 16, {r3} g; No. 30, {r4} g; No. 50, {r5} g; and No. 100, {r6} g. The rest falls into the pan.',

  figure: null,
  model: finenessModulus,
  live: null,

  items: [
    {
      ask: 'Determine the fineness modulus of the sand.',
      pick: 'FM', unit: '', sig: 3,
      distractors: [
        { name: 'countedThePan', value: (v, r) => r.FM + 1 },
        { name: 'addedThePercentagesPassing', value: (v, r) => 6 - r.FM },
        { name: 'leftOutTheLastSieve', value: (v, r) => r.FM - r.cum[5] / 100 },
        { name: 'dividedByNumberOfSieves', value: (v, r) => r.FM / 6 },
        { name: 'addedThePercentagesHeldOnEachSieve', value: (v, r) => r.cum[5] / 100 },
      ],
    },
  ],

  solution: (v, r) => [
    `Add the masses from the top down: ${r.mass.map((x) => g(x)).join(", ")} g.`,
    `As percentages of 500 g, the cumulative amounts held are ${r.cum.map((x) => g(x)).join(", ")}.`,
    `Fineness modulus = sum of these percentages/100 = ${g(r.FM * 100)}/100 = ${f(r.FM)}. The pan is not counted.`,
  ],

  refs: ['Fineness modulus: sum of the cumulative percentages held on the standard sieves, divided by 100'],

  // Hand-solved: cumulative 15, 75, 170, 285, 390, 445 g; sum 1380/500 = 2.76.
  reference_instance: { vars: { r1: 15, r2: 60, r3: 95, r4: 115, r5: 105, r6: 55 }, answers: ['2.76'] },

  status: 'verified',
  bank_version: null,
};
