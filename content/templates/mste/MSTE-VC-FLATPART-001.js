// MSTE-VC-FLATPART-001 — crest curve: part of the road that is too flat to drain along the curb.
// Single item. Original scenario and wording (ROADMAP §3).
import { flatCrest } from '../../../js/models/flatCrest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-VC-FLATPART-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.vertical-curves',
  archetype: 'Crest curve: part of the road that is too flat to drain along the curb',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g1: { min: 1.5, max: 5, step: 0.25, unit: '%' },
    g2: { min: 1.5, max: 5, step: 0.25, unit: '%' },
    s: { min: 0.3, max: 0.5, step: 0.1, unit: '%' },
    L: { min: 120, max: 400, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'the grades differ', test: (v) => Math.abs(v.g1 - v.g2) >= 0.5 },
  ],

  stem: 'A street rises at {g1}% and then falls at {g2}%. The two grades are joined by a parabolic crest curve {L} m long. Water runs well along the curb only where the grade is at least {s}% either way.',

  figure: null,
  model: flatCrest,
  live: null,

  items: [
    {
      ask: 'How long is the part of the curve that is flatter than this?',
      pick: 'F', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.F / 2 },
        { name: 'usedDifference', value: (v, r) => (2 * v.s * v.L) / Math.abs(v.g1 - v.g2) },
        { name: 'usedFirstGrade', value: (v, r) => (2 * v.s * v.L) / v.g1 },
        { name: 'usedSecondGrade', value: (v, r) => (2 * v.s * v.L) / v.g2 },
        { name: 'startOfFlatPart', value: (v, r) => r.x1 },
        { name: 'restOfCurve', value: (v, r) => v.L - r.F },
        { name: 'doubled', value: (v, r) => 2 * r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `The grade changes evenly from +${v.g1}% to −${v.g2}%, which is ${g(v.g1 + v.g2)}% in ${v.L} m, or 1% in ${g(r.K)} m.`,
    `The flat part goes from +${v.s}% to −${v.s}%, a change of ${g(2 * v.s)}%: ${g(2 * v.s)}(${g(r.K)}) = ${say(r.F)} m. It starts ${g(r.x1)} m after the start of the curve. On this part the drainage depends mainly on the cross slope of the street.`,
  ],

  refs: ['Surveying: parabolic vertical curves'],

  // Hand-solved: 40 m for 1%, 1% flat.
  reference_instance: { vars: { g1: 3, g2: 2, s: 0.5, L: 200 }, answers: ['40.0'] },

  status: 'verified',
  bank_version: null,
};
