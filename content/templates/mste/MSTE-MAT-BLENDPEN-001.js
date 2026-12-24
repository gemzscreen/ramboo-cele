// MSTE-MAT-BLENDPEN-001 — two asphalts blended to a wanted penetration.
// Single item. Original scenario and wording (ROADMAP §3).
import { asphaltBlend } from '../../../js/models/asphaltBlend.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-BLENDPEN-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Two asphalts blended to a wanted penetration',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P1: { min: 25, max: 55, step: 1, unit: '×0.1 mm' },
    P2: { min: 130, max: 250, step: 5, unit: '×0.1 mm' },
    P: { min: 65, max: 110, step: 5, unit: '×0.1 mm' },
  },
  constraints: [
    { rule: 'both asphalts are really needed', test: (v) => { let r; try { r = asphaltBlend(v); } catch { return false; } return r.a >= 20 && r.a <= 80; } },
  ],

  stem: 'A plant has a hard asphalt with a penetration of {P1} and a soft asphalt with a penetration of {P2}, both in tenths of a millimetre. It must supply a blend with a penetration of {P}. For a blend, the logarithm of the penetration is the mean of the logarithms of the two parts, weighted by their masses.',

  figure: null,
  model: asphaltBlend,
  live: null,

  items: [
    {
      ask: 'What percentage of the blend by mass must be the hard asphalt?',
      pick: 'a', unit: '%', sig: 3,
      distractors: [
        { name: 'noLogarithms', value: (v, r) => r.linear },
        { name: 'gaveSoft', value: (v, r) => 100 - r.a },
        { name: 'usedInverses', value: (v, r) => r.inverse },
        { name: 'softNoLogarithms', value: (v, r) => 100 - r.linear },
        { name: 'softInverses', value: (v, r) => 100 - r.inverse },
        { name: 'ratioOfLogs', value: (v, r) => (100 * Math.log(v.P)) / Math.log(v.P1 * v.P2) },
        { name: 'half', value: (v, r) => 50 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
  ],

  solution: (v, r) => [
    `With a as the share of the hard asphalt: log ${v.P} = a log ${v.P1} + (1 − a) log ${v.P2}.`,
    `a = (log ${v.P2} − log ${v.P})/(log ${v.P2} − log ${v.P1}) = ${g(Math.log10(v.P2 / v.P))}/${g(Math.log10(v.P2 / v.P1))} = ${g(r.a / 100)}.`,
    `That is ${say(r.a)}% of hard asphalt. Penetration falls quickly when some hard asphalt is added, so less of it is needed than a straight-line mix would give.`,
  ],

  refs: ['Construction materials: blending of asphalts'],

  // Hand-solved: log 2/log 8 = 33.3%.
  reference_instance: { vars: { P1: 25, P2: 200, P: 100 }, answers: ['33.3'] },

  status: 'verified',
  bank_version: null,
};
