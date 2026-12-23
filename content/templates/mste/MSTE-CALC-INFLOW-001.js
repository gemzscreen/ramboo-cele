// MSTE-CALC-INFLOW-001 — volume from a changing rate of flow.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { inflowVolume } from '../../../js/models/inflowVolume.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-INFLOW-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Volume from a changing rate of flow',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    a: { min: 6, max: 20, step: 1, unit: 'm³/min' },
    b: { min: 2, max: 6, step: 0.5, unit: '' },
    c: { min: 0.1, max: 0.5, step: 0.1, unit: '' },
    t1: { min: 1, max: 3, step: 1, unit: 'min' },
    t2: { min: 5, max: 9, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the flow never stops', test: (v) => v.a + v.b * v.t2 - v.c * v.t2 * v.t2 > 2 },
  ],

  stem: 'Storm water enters a pond at a rate of {a} + {b}t − {c}t² cubic meters per minute, where t is the time in minutes from the start of the rain. The pond is observed from t = {t1} to t = {t2} minutes.',

  figure: null,
  model: inflowVolume,
  live: null,

  items: [
    {
      ask: 'Determine the volume of water that enters the pond during the observation.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'startedAtZero', value: (v, r) => r.F2 },
        { name: 'usedRateAtEnd', value: (v, r) => r.at(v.t2) * (v.t2 - v.t1) },
        { name: 'usedRateAtStart', value: (v, r) => r.at(v.t1) * (v.t2 - v.t1) },
        { name: 'leftOutHalfOnSecondTerm', value: (v, r) => r.V + (v.b * (v.t2 ** 2 - v.t1 ** 2)) / 2 },
        { name: 'leftOutLastTerm', value: (v, r) => r.V + (v.c * (v.t2 ** 3 - v.t1 ** 3)) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `V = ∫ (${v.a} + ${v.b}t − ${v.c}t²) dt from ${v.t1} to ${v.t2}.`,
    `At the upper limit, ${v.a}t + ${v.b}t²/2 − ${v.c}t³/3 = ${g(r.F2)}. At the lower limit it is ${g(r.F1)}.`,
    `V = ${g(r.F2)} − ${g(r.F1)} = ${say(r.V)} m³.`,
  ],

  refs: ['Definite integral of a rate'],

  // Hand-solved: 12(4) + 2(24) − (0.5/3)(124) = 75.33.
  reference_instance: { vars: { a: 12, b: 4, c: 0.5, t1: 1, t2: 5 }, answers: ['75.3'] },

  status: 'verified',
  bank_version: null,
};
