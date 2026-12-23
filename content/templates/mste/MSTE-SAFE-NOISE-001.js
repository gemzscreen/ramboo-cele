// MSTE-SAFE-NOISE-001 — noise exposure from two tasks in a shift.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { noiseDose } from '../../../js/models/noiseDose.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-SAFE-NOISE-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Noise exposure of a worker as a percentage of the daily limit',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L1: { min: 90, max: 100, step: 5, unit: 'dBA' },
    C1: { min: 2, max: 6, step: 0.5, unit: 'h' },
    L2: { min: 95, max: 105, step: 5, unit: 'dBA' },
    C2: { min: 0.5, max: 4, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the second task is louder', test: (v) => v.L2 > v.L1 },
    { rule: 'both tasks fit in an 8-hour shift', test: (v) => v.C1 + v.C2 <= 8 },
    { rule: 'exposure between 50% and 250%', test: (v) => { const r = noiseDose(v); return r.D >= 50 && r.D <= 250; } },
  ],

  stem: 'In one shift a worker spends {C1} h beside a concrete saw at {L1} dBA and {C2} h beside a rock drill at {L2} dBA. Any other time in the shift is quiet. The site follows a limit of 8 h a day at 90 dBA, and the time allowed is cut in half for every 5 dBA above that.',

  figure: null,
  model: noiseDose,
  live: null,

  items: [
    {
      ask: 'Determine the noise exposure of the worker as a percentage of the daily limit.',
      pick: 'D', unit: '%', sig: 3,
      distractors: [
        { name: 'addedTheHoursOnly', value: (v, r) => ((v.C1 + v.C2) / 8) * 100 },
        { name: 'countedTheLouderTaskOnly', value: (v, r) => (v.C2 / r.T2) * 100 },
        { name: 'countedTheFirstTaskOnly', value: (v, r) => (v.C1 / r.T1) * 100 },
        { name: 'swappedTheTimes', value: (v, r) => (v.C1 / r.T2 + v.C2 / r.T1) * 100 },
        { name: 'halvedEveryThreeDecibels', value: (v, r) => ((v.C1 * 2 ** ((v.L1 - 90) / 3) + v.C2 * 2 ** ((v.L2 - 90) / 3)) / 8) * 100 },
        { name: 'averagedTheTwoRatios', value: (v, r) => r.D / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Time allowed at a level L: T = 8/2<sup>(L − 90)/5</sup>.`,
    `At ${v.L1} dBA, T<sub>1</sub> = ${g(r.T1)} h. At ${v.L2} dBA, T<sub>2</sub> = ${g(r.T2)} h.`,
    `Each task uses up its share of the day: ${v.C1}/${g(r.T1)} + ${v.C2}/${g(r.T2)} = ${g(r.D / 100)}, or ${f(r.D)}% of the limit.`,
    `A total above 100% means the worker is overexposed. The shares are added because the ear gets both doses on the same day.`,
  ],

  refs: ['Mixed noise exposure: C1/T1 + C2/T2, with 8 h at 90 dBA and a 5 dBA exchange rate'],

  // Hand-solved: T1 = 8 h, T2 = 2 h; 4/8 + 1.5/2 = 1.25.
  reference_instance: { vars: { L1: 90, C1: 4, L2: 100, C2: 1.5 }, answers: ['125'] },

  status: 'verified',
  bank_version: null,
};
