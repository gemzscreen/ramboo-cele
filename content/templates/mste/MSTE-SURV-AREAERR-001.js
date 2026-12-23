// MSTE-SURV-AREAERR-001 — probable error of an area from the errors of its sides.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { areaError } from '../../../js/models/areaError.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-AREAERR-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Probable error of an area from the errors of its sides',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 40, max: 200, step: 5, unit: 'm' },
    b: { min: 20, max: 120, step: 5, unit: 'm' },
    ea: { min: 0.01, max: 0.06, step: 0.01, unit: 'm' },
    eb: { min: 0.01, max: 0.06, step: 0.01, unit: 'm' },
  },
  constraints: [
    { rule: 'the lot is longer than wide', test: (v) => v.a >= 1.2 * v.b },
    { rule: 'both errors count', test: (v) => v.a * v.eb >= 0.35 * v.b * v.ea && v.b * v.ea >= 0.35 * v.a * v.eb },
  ],

  stem: 'The sides of a rectangular lot are measured as {a} m, with a probable error of ±{ea} m, and {b} m, with a probable error of ±{eb} m. The two measurements are independent.',

  figure: null,
  model: areaError,
  live: null,

  items: [
    {
      ask: 'Determine the probable error of the computed area.',
      pick: 'E', unit: 'm²', sig: 3,
      distractors: [
        { name: 'addedErrors', value: (v, r) => v.a * v.eb + v.b * v.ea },
        { name: 'swappedSides', value: (v, r) => Math.hypot(v.a * v.ea, v.b * v.eb) },
        { name: 'usedLengthTermOnly', value: (v, r) => v.a * v.eb },
        { name: 'usedWidthTermOnly', value: (v, r) => v.b * v.ea },
        { name: 'tookMeanOfTerms', value: (v, r) => (v.a * v.eb + v.b * v.ea) / 2 },
        { name: 'usedLargerErrorOnly', value: (v, r) => Math.max(v.ea, v.eb) * Math.hypot(v.a, v.b) },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `A small error in the length changes the area by the width times that error: ${v.b}(${v.ea}) = ${g(v.b * v.ea)} m².`,
    `An error in the width changes it by ${v.a}(${v.eb}) = ${g(v.a * v.eb)} m².`,
    `Independent errors add by their squares: √(${g(v.b * v.ea)}² + ${g(v.a * v.eb)}²) = ${say(r.E)} m².`,
    `The area is ${r.A} ± ${formatSig(r.E, 3)} m².`,
  ],

  refs: ['Surveying: propagation of errors in a product'],

  // Hand-solved: 60 × 0.03 = 1.8 and 80 × 0.03 = 2.4; √(3.24 + 5.76) = 3.00.
  reference_instance: { vars: { a: 80, b: 60, ea: 0.03, eb: 0.03 }, answers: ['3.00'] },

  status: 'verified',
  bank_version: null,
};
