// MSTE-SURV-GRADE-001 — laying a sewer to grade: rod reading on the invert.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pipeGrade } from '../../../js/models/pipeGrade.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const m = (x) => x.toFixed(3);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-SURV-GRADE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Laying a sewer to grade: rod reading on the invert',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    BM: { min: 48, max: 56, step: 0.25, unit: 'm' },
    bs: { min: 0.8, max: 2, step: 0.05, unit: 'm' },
    E: { min: 45, max: 54, step: 0.1, unit: 'm' },
    s: { min: 0.5, max: 2, step: 0.1, unit: '%' },
    d: { min: 15, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the rod reading is from 1.5 to 4.8 m', test: (v) => { const q = v.BM + v.bs - v.E + (v.s * v.d) / 100; return q >= 1.5 && q <= 4.8; } },
    { rule: 'the pipe falls by 0.2 m or more', test: (v) => v.s * v.d >= 20 },
  ],

  stem: 'A sewer is laid downhill from a manhole at a slope of {s}%. The invert at the manhole is at elevation {E:mm} m. A level near the trench gives a reading of {bs:mm} m on a rod held on a benchmark at elevation {BM:mm} m. The level stays in place while the rod is moved to a point on the pipe {d} m from the manhole.',

  figure: null,
  model: pipeGrade,
  live: null,

  items: [
    {
      ask: 'Determine the reading on the rod when it stands on the invert at that point and the pipe is on grade.',
      pick: 'rod', unit: 'm', sig: 3, decimals: 3,
      distractors: [
        { name: 'leftOutSlope', value: (v, r) => r.HI - v.E },
        { name: 'slopedUp', value: (v, r) => r.HI - v.E - (v.s * v.d) / 100 },
        { name: 'leftOutBacksight', value: (v, r) => v.BM - r.inv },
        { name: 'subtractedBacksight', value: (v, r) => v.BM - v.bs - r.inv },
        { name: 'readSlopeTenTimesLess', value: (v, r) => r.HI - v.E + (v.s * v.d) / 1000 },
        { name: 'doubledTheSlope', value: (v, r) => 2 * r.rod - (r.HI - v.E) },
      ],
      valid: (value) => value > 0.2,
    },
  ],

  solution: (v, r) => [
    `Height of instrument: ${m(v.BM)} + ${m(v.bs)} = ${m(r.HI)} m.`,
    `Invert at ${v.d} m: ${m(v.E)} − ${p(v.s / 100)}(${v.d}) = ${m(r.inv)} m.`,
    `Rod reading: ${m(r.HI)} − ${m(r.inv)} = ${m(r.rod)} m.`,
  ],

  refs: ['Height of instrument = elevation + backsight; rod reading = HI − elevation'],

  // Hand-solved: 52.50 + 1.60 = 54.10; 49.80 − 0.20 = 49.60; 4.500.
  reference_instance: { vars: { BM: 52.5, bs: 1.6, E: 49.8, s: 0.5, d: 40 }, answers: ['4.500'] },

  status: 'verified',
  bank_version: null,
};
