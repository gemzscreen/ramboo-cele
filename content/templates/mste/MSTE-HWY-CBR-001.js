// MSTE-HWY-CBR-001 — california bearing ratio from two penetration readings.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cbrValue } from '../../../js/models/cbrValue.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-CBR-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'California bearing ratio from two penetration readings',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P1: { min: 3, max: 9, step: 0.1, unit: 'kN' },
    P2: { min: 4.5, max: 14, step: 0.1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the two ratios differ by 5 to 25%', test: (v) => { if (v.P2 <= v.P1) return false; const r = cbrValue(v); const x = Math.abs(r.a - r.b) / r.cbr; return x >= 0.05 && x <= 0.25; } },
    { rule: 'the load grows with penetration', test: (v) => v.P2 > v.P1 },
  ],

  stem: 'In a CBR test on a compacted subbase material, the piston needs {P1} kN at a penetration of 2.5 mm and {P2} kN at 5.0 mm. The standard loads are 13.34 kN at 2.5 mm and 20.02 kN at 5.0 mm. No correction of the curve is needed. A repeated test gave the same results.',

  figure: null,
  model: cbrValue,
  live: null,

  items: [
    {
      ask: 'Determine the CBR of the material.',
      pick: 'cbr', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveSmallerRatio', value: (v, r) => Math.min(r.a, r.b) },
        { name: 'swappedStandardLoads', value: (v, r) => (100 * v.P1) / 20.02 },
        { name: 'usedSecondLoadOnFirst', value: (v, r) => (100 * v.P2) / 13.34 },
        { name: 'addedRatios', value: (v, r) => (r.a + r.b) },
        { name: 'invertedTheRatio', value: (v, r) => 1e4 / r.cbr },
      ],
    },
  ],

  solution: (v, r) => [
    `At 2.5 mm: ${v.P1}/13.34 = ${g(r.a)}%.`,
    `At 5.0 mm: ${v.P2}/20.02 = ${g(r.b)}%.`,
    `The CBR is the ratio at 2.5 mm, unless the one at 5.0 mm is larger and a repeated test confirms it. CBR = ${f(r.cbr)}%.`,
  ],

  refs: ['California bearing ratio test, AASHTO T 193'],

  // Hand-solved: 5.8/13.34 = 43.48%; 8.2/20.02 = 40.96%.
  reference_instance: { vars: { P1: 5.8, P2: 8.2 }, answers: ['43.5'] },

  status: 'verified',
  bank_version: null,
};
