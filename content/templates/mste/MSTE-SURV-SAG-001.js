// MSTE-SURV-SAG-001 — steel tape hung between supports: sag correction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tapeSag } from '../../../js/models/tapeSag.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-SAG-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Steel tape hung between supports: sag correction',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    w: { min: 0.12, max: 0.24, step: 0.01, unit: 'N/m' },
    L: { min: 30, max: 50, step: 5, unit: 'm' },
    P: { min: 50, max: 110, step: 5, unit: 'N' },
  },
  constraints: [
    { rule: 'the correction is from 5 to 80 mm', test: (v) => { const x = tapeSag(v).C; return x >= 5 && x <= 80; } },
  ],

  stem: 'A steel tape weighs {w} N for each meter. In the field it is held only at its two ends, {L} m apart, with a pull of {P} N. The tape was standardized lying flat on a floor.',

  figure: null,
  model: tapeSag,
  live: null,

  items: [
    {
      ask: 'Determine the size of the correction for sag for one tape length.',
      pick: 'C', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedHalf', value: (v, r) => r.C / 2 },
        { name: 'gaveMidspanSag', value: (v, r) => (1000 * v.w * v.L * v.L) / (8 * v.P) },
        { name: 'usedEight', value: (v, r) => 3 * r.C },
        { name: 'usedTwelve', value: (v, r) => 2 * r.C },
      ],
    },
  ],

  solution: (v, r) => [
    `Correction: C = w²L³/(24P²) = ${v.w}²(${v.L})³/(24 × ${v.P}²) = ${g(r.C / 1000)} m, or ${f(r.C)} mm.`,
    `The hanging tape follows a curve, so the straight distance is shorter than the reading. Subtract the correction from a measured distance.`,
  ],

  refs: ['Taping: sag correction w²L³/(24P²)'],

  // Hand-solved: 0.0324(27000)/60000 = 0.01458 m.
  reference_instance: { vars: { w: 0.18, L: 30, P: 50 }, answers: ['14.6'] },

  status: 'verified',
  bank_version: null,
};
