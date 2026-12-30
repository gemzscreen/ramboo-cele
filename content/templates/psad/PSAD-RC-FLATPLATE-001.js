// PSAD-RC-FLATPLATE-001 — interior panel of a flat plate: total moment, column strip, middle strips.
// Situation. Original scenario and wording (ROADMAP §3).
import { flatPlateMoment } from '../../../js/models/flatPlateMoment.js';
import { figFlatPlate } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-FLATPLATE-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Interior panel of a flat plate: total moment, column strip, middle strips',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    l1: { min: 5, max: 8, step: 0.25, unit: 'm' },
    l2: { min: 5, max: 8, step: 0.25, unit: 'm' },
    c: { min: 400, max: 600, step: 50, unit: 'mm' },
    D: { min: 5.5, max: 8, step: 0.1, unit: 'kPa' },
    L: { min: 2, max: 4.8, step: 0.1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a panel that is not square', test: (v) => v.l1 !== v.l2 && Math.max(v.l1, v.l2) <= 1.5 * Math.min(v.l1, v.l2) },
    { rule: 'the slab fits the span', test: (v) => v.L <= 0.8 * v.D && v.D >= 0.95 * Math.max(v.l1, v.l2) },
  ],

  stem: 'A floor is a flat plate, a slab without beams, on square columns of {c} mm. An interior panel measures {l1} m by {l2} m between the centers of the columns. The service dead load is {D} kPa, including the weight of the slab, and the live load is {L} kPa. Take the moments in the direction of the {l1} m span by the direct design method. All limits of this method are met. U = 1.2D + 1.6L.',

  figure: figFlatPlate,
  model: flatPlateMoment,
  live: null,

  items: [
    {
      ask: 'Determine the total factored static moment M<sub>o</sub> of the panel.',
      pick: 'Mo', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'centerToCenter', value: (v, r) => (r.qu * v.l2 * v.l1 ** 2) / 8 },
        { name: 'swapped', value: (v, r) => (r.qu * v.l1 * (v.l2 - v.c / 1000) ** 2) / 8 },
        { name: 'halfColumn', value: (v, r) => (r.qu * v.l2 * (v.l1 - v.c / 2000) ** 2) / 8 },
        { name: 'service', value: (v, r) => ((v.D + v.L) * v.l2 * r.ln ** 2) / 8 },
        { name: 'tenth', value: (v, r) => (r.qu * v.l2 * r.ln ** 2) / 10 },
        { name: 'bothClear', value: (v, r) => (r.qu * (v.l2 - v.c / 1000) * r.ln ** 2) / 8 },
        { name: 'twelfth', value: (v, r) => (r.qu * v.l2 * r.ln ** 2) / 12 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mo) >= 0.03 * r.Mo,
    },
    {
      ask: 'How large is the factored negative moment of the column strip? An interior span gives 65% of M<sub>o</sub> to the supports.',
      pick: 'Mn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'wholeNegative', value: (v, r) => 0.65 * r.Mo },
        { name: 'sixtyPercent', value: (v, r) => 0.65 * 0.6 * r.Mo },
        { name: 'positivePart', value: (v, r) => 0.35 * 0.6 * r.Mo },
        { name: 'columnShareOnly', value: (v, r) => 0.75 * r.Mo },
        { name: 'middleStrip', value: (v, r) => 0.65 * 0.25 * r.Mo },
        { name: 'endSpan', value: (v, r) => 0.7 * 0.75 * r.Mo },
        { name: 'evenSplit', value: (v, r) => 0.65 * 0.5 * r.Mo },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mn) >= 0.03 * r.Mn,
    },
    {
      ask: 'The column strip takes 60% of the positive moment. How large is the factored positive moment per meter of width in the middle strip?',
      pick: 'mp', unit: 'kN·m/m', sig: 3,
      distractors: [
        { name: 'wholeWidth', value: (v, r) => (0.14 * r.Mo) / v.l2 },
        { name: 'columnStrip', value: (v, r) => (0.21 * r.Mo) / r.cs },
        { name: 'columnWidth', value: (v, r) => (0.14 * r.Mo) / r.cs },
        { name: 'otherSpanStrip', value: (v, r) => (0.14 * r.Mo) / (v.l1 - r.cs) },
        { name: 'negativeShare', value: (v, r) => (0.35 * 0.25 * r.Mo) / r.ms },
        { name: 'evenlySpread', value: (v, r) => (0.35 * r.Mo) / v.l2 },
        { name: 'oneHalfStrip', value: (v, r) => (0.28 * r.Mo) / r.ms },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.mp) >= 0.03 * r.mp,
    },
  ],

  solution: (v, r) => [
    `q<sub>u</sub> = 1.2(${v.D}) + 1.6(${v.L}) = ${g(r.qu)} kPa. The clear span is ${v.l1} − ${v.c / 1000} = ${g(r.ln)} m. M<sub>o</sub> = q<sub>u</sub>l<sub>2</sub>l<sub>n</sub>²/8 = ${g(r.qu)}(${v.l2})(${g(r.ln)})²/8 = ${say(r.Mo)} kN·m. The slab must carry the full load in each of the two directions, not half of it in each.`,
    `Without beams, the column strip takes 75% of the negative moment at an interior support: 0.75(0.65)(${g(r.Mo)}) = ${say(r.Mn)} kN·m.`,
    `On each side of the column line, the column strip is as wide as one fourth of the shorter span, so its width is ${g(r.cs)} m. The middle strip is ${v.l2} − ${g(r.cs)} = ${g(r.ms)} m wide. It takes 40% of the positive moment: 0.40(0.35)(${g(r.Mo)})/${g(r.ms)} = ${say(r.mp)} kN·m per meter.`,
  ],

  refs: ['NSCP 2015, Section 408.10: direct design method'],

  // Hand-solved: 8.4 + 4.8 = 13.2; ln = 6.5; 13.2(6)(42.25)/8 = 418.275; 0.4875: 203.909; 0.14(418.275)/3 = 19.5195.
  reference_instance: { vars: { l1: 7, l2: 6, c: 500, D: 7, L: 3 }, answers: ['418', '204', '19.5'] },

  status: 'verified',
  bank_version: null,
};
