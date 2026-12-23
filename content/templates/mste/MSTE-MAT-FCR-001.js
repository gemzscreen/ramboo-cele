// MSTE-MAT-FCR-001 — required average strength of a concrete mix.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { averageStrength } from '../../../js/models/averageStrength.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-MAT-FCR-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Concrete mix: average strength needed for a specified strength and plant record',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    s: { min: 2, max: 6, step: 0.2, unit: 'MPa' },
  },
  constraints: [
    { rule: 'one of the two rules clearly governs', test: (v) => Math.abs(0.99 * v.s - 3.5) >= 0.04 * v.fc },
  ],

  stem: 'A batching plant will supply concrete with a specified strength of {fc} MPa. Its record of more than 30 tests gives a standard deviation s of {s} MPa. The mix must have an average strength of at least f′<sub>c</sub> + 1.34s and also at least f′<sub>c</sub> + 2.33s − 3.5, with all values in MPa.',

  figure: null,
  model: averageStrength,
  live: null,

  items: [
    {
      ask: 'Determine the average strength for which the mix should be designed.',
      pick: 'fcr', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'tookTheSmallerValue', value: (v, r) => Math.min(r.a, r.b) },
        { name: 'addedOneStandardDeviation', value: (v, r) => v.fc + v.s },
        { name: 'forgotToSubtract', value: (v, r) => v.fc + 2.33 * v.s },
        { name: 'addedBothMargins', value: (v, r) => v.fc + 1.34 * v.s + 2.33 * v.s - 3.5 },
        { name: 'usedSpecifiedStrength', value: (v, r) => v.fc },
      ],
    },
  ],

  solution: (v, r) => [
    `First rule: ${v.fc} + 1.34(${v.s}) = ${g(r.a)} MPa.`,
    `Second rule: ${v.fc} + 2.33(${v.s}) − 3.5 = ${g(r.b)} MPa.`,
    `Both must be met, so the larger one governs: ${f(r.fcr)} MPa.`,
  ],

  refs: ['ACI 301: required average strength for f′c up to 35 MPa'],

  // Hand-solved: 28 + 6.432 = 34.432; 28 + 11.184 - 3.5 = 35.684.
  reference_instance: { vars: { fc: 28, s: 4.8 }, answers: ['35.7'] },

  status: 'verified',
  bank_version: null,
};
