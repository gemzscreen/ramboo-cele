// MSTE-SURV-STADIAK-001 — stadia constant found on a known distance, then used.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { stadiaConstant } from '../../../js/models/stadiaConstant.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-STADIAK-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.stadia',
  archetype: 'Stadia constant found on a known distance, then used',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 80, max: 180, step: 5, unit: 'm' },
    i: { min: 0.8, max: 1.9, step: 0.005, unit: 'm' },
    x: { min: 0.5, max: 2.4, step: 0.005, unit: 'm' },
  },
  constraints: [
    { rule: 'the constant is near 100, but not 100', test: (v) => { let r; try { r = stadiaConstant(v); } catch { return false; } return r.K >= 94 && r.K <= 106 && Math.abs(r.K - 100) >= 2.5; } },
    { rule: 'the distances differ', test: (v) => Math.abs(v.x - v.i) >= 0.15 },
  ],

  stem: 'An old transit is checked before a stadia survey. On level ground, a rod held {D} m from the instrument shows {i} m between the stadia hairs. In the survey, a level sight to another point shows {x} m between the hairs. The additive constant is zero.',

  figure: null,
  model: stadiaConstant,
  live: null,

  items: [
    {
      ask: 'Determine the distance to that point.',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedHundred', value: (v, r) => 100 * v.x },
        { name: 'invertedConstant', value: (v, r) => (10000 * v.x) / r.K },
        { name: 'addedDifference', value: (v, r) => v.D + 100 * (v.x - v.i) },
        { name: 'invertedIntercepts', value: (v, r) => (v.D * v.i) / v.x },
        { name: 'multipliedByDistance', value: (v, r) => v.D * v.x },
        { name: 'usedHalfIntercept', value: (v, r) => r.d / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Constant of this instrument: K = ${v.D}/${v.i} = ${g(r.K)}.`,
    `Distance: ${g(r.K)}(${v.x}) = ${say(r.d)} m. The usual constant of 100 would give ${g(100 * v.x)} m, an error of about ${Math.abs(100 * v.x - r.d).toFixed(1)} m.`,
  ],

  refs: ['Surveying: stadia interval factor'],

  // Hand-solved: 120/1.165 = 103.0; × 0.85 = 87.6.
  reference_instance: { vars: { D: 120, i: 1.165, x: 0.85 }, answers: ['87.6'] },

  status: 'verified',
  bank_version: null,
};
