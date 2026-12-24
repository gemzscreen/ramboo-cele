// MSTE-CALC-ERRORSUM-001 — sag of a wooden beam from measured sizes: largest error by differentials.
// Single item. Original scenario and wording (ROADMAP §3).
import { errorSum } from '../../../js/models/errorSum.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-ERRORSUM-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Sag of a wooden beam from measured sizes: largest error by differentials',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    eL: { min: 0.2, max: 0.8, step: 0.1, unit: '%' },
    eb: { min: 1, max: 3, step: 0.5, unit: '%' },
    eh: { min: 0.5, max: 2, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the three parts differ', test: (v) => 4 * v.eL !== v.eb && 3 * v.eh !== v.eb && 4 * v.eL !== 3 * v.eh },
  ],

  stem: 'The sag of a rectangular wooden beam is computed from δ = 5wL⁴/(384EI), with I = bh³/12. The span L was measured with an error of at most {eL}%, the width b with at most {eb}%, and the depth h with at most {eh}%. The load w and the modulus E are exact.',

  figure: null,
  model: errorSum,
  live: null,

  items: [
    {
      ask: 'By differentials, what is the largest possible error of the computed sag?',
      pick: 'e', unit: '%', sig: 3,
      distractors: [
        { name: 'plainSum', value: (v, r) => v.eL + v.eb + v.eh },
        { name: 'rootOfSquares', value: (v, r) => r.rs },
        { name: 'subtracted', value: (v, r) => Math.abs(4 * v.eL - v.eb - 3 * v.eh) },
        { name: 'spanOnly', value: (v, r) => 4 * v.eL },
        { name: 'product', value: (v, r) => 4 * v.eL + v.eb + v.eh },
        { name: 'swapped', value: (v, r) => 3 * v.eL + v.eb + 4 * v.eh },
        { name: 'squaredDepth', value: (v, r) => 4 * v.eL + v.eb + 2 * v.eh },
        { name: 'allFourth', value: (v, r) => 4 * (v.eL + v.eb + v.eh) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
  ],

  solution: (v, r) => [
    `δ is a constant times L⁴b⁻¹h⁻³. Take logarithms and differentiate: dδ/δ = 4 dL/L − db/b − 3 dh/h.`,
    `The signs of the errors are not known, so in the worst case all parts add up.`,
    `4(${v.eL}) + ${v.eb} + 3(${v.eh}) = ${say(r.e)}%. The largest part, ${g(Math.max(4 * v.eL, v.eb, 3 * v.eh))}%, comes from the ${4 * v.eL > Math.max(v.eb, 3 * v.eh) ? 'span' : v.eb > 3 * v.eh ? 'width' : 'depth'}, so this size should be measured with the most care.`,
  ],

  refs: ['Calculus: total differential, propagation of errors'],

  // Hand-solved: 4(0.4) + 2 + 3(1) = 6.6%.
  reference_instance: { vars: { eL: 0.4, eb: 2, eh: 1 }, answers: ['6.60'] },

  status: 'verified',
  bank_version: null,
};
