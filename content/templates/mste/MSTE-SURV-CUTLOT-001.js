// MSTE-SURV-CUTLOT-001 — lot between parallel sides, cut by a parallel line: place of the cut.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cutLot } from '../../../js/models/cutLot.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-CUTLOT-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Lot between parallel sides, cut by a parallel line: place of the cut',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 18, max: 50, step: 1, unit: 'm' },
    b: { min: 24, max: 80, step: 1, unit: 'm' },
    h: { min: 25, max: 80, step: 1, unit: 'm' },
    p: { min: 30, max: 70, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the back is longer than the front', test: (v) => v.b >= 1.3 * v.a && v.b <= 2.5 * v.a },
  ],

  stem: 'A lot with four straight sides has a front of {a} m along a street and a back of {b} m parallel to it, {h} m behind the street. It must be divided by a fence parallel to the street, so that the part along the street has {p}% of the whole area.',

  figure: null,
  model: cutLot,
  live: null,

  items: [
    {
      ask: 'How far from the street must the fence stand?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookShareOfDepth', value: (v, r) => (v.p / 100) * v.h },
        { name: 'usedOtherPart', value: (v, r) => (v.h * (Math.sqrt(v.a * v.a + (1 - v.p / 100) * (v.b * v.b - v.a * v.a)) - v.a)) / (v.b - v.a) },
        { name: 'dividedAreaByFront', value: (v, r) => ((v.p / 100) * r.A) / v.a },
        { name: 'gaveLengthOfFence', value: (v, r) => r.w },
        { name: 'dividedAreaByBack', value: (v, r) => ((v.p / 100) * r.A) / v.b },
        { name: 'tookRootOfShare', value: (v, r) => Math.sqrt(v.p / 100) * v.h },
        { name: 'measuredFromBack', value: (v, r) => v.h - r.y },
      ],
    },
  ],

  solution: (v, r) => [
    `Whole area: (${v.a} + ${v.b})(${v.h})/2 = ${g(r.A)} m². Part along the street: ${g((v.p / 100) * r.A)} m².`,
    `At a distance y the lot is ${v.a} + ${g((v.b - v.a) / v.h)}y wide. For a trapezoid cut by a parallel line, the square of the width grows with the area: w² = ${v.a}² + ${v.p / 100}(${v.b}² − ${v.a}²) = ${g(r.w * r.w)}, so w = ${g(r.w)} m.`,
    `Distance: y = ${v.h}(${g(r.w)} − ${v.a})/(${v.b} − ${v.a}) = ${say(r.y)} m.`,
  ],

  refs: ['Surveying: division of land by a line parallel to a side'],

  // Hand-solved: w² = 400 + 0.5(1200) = 1000, w = 31.623; 60(11.623)/20 = 34.9.
  reference_instance: { vars: { a: 20, b: 40, h: 60, p: 50 }, answers: ['34.9'] },

  status: 'verified',
  bank_version: null,
};
