// MSTE-SURV-UNEQUAL-001 — vertical curve with unequal parts: distance below the point of intersection.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { unequalCurve } from '../../../js/models/unequalCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-UNEQUAL-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.vertical-curves',
  archetype: 'Vertical curve with unequal parts: distance below the point of intersection',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g1: { min: 1.5, max: 5, step: 0.5, unit: '%' },
    g2: { min: -5, max: -1.5, step: 0.5, unit: '%' },
    L1: { min: 40, max: 160, step: 10, unit: 'm' },
    L2: { min: 40, max: 160, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'the two parts differ', test: (v) => Math.abs(v.L1 - v.L2) >= 20 && Math.max(v.L1, v.L2) <= 2.5 * Math.min(v.L1, v.L2) },
    { rule: 'the curve is 0.8 m or more below', test: (v) => { let r; try { r = unequalCurve(v); } catch { return false; } return r.h >= 0.8; } },
  ],

  stem: 'A highway rises at a grade of +{g1}% and then changes to a grade of {g2:signed}%. Because of a bridge, the vertical curve starts {L1} m before the point where the grades meet and ends {L2} m after it. It is made of two parabolas that have a common tangent directly under that point.',

  figure: null,
  model: unequalCurve,
  live: null,

  items: [
    {
      ask: 'How far below the point where the grades meet does the curve pass?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookEqualParts', value: (v, r) => ((v.L1 + v.L2) * (v.g1 - v.g2)) / 800 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.h },
        { name: 'tookHalfOfDistance', value: (v, r) => r.h / 2 },
        { name: 'usedSumOfGrades', value: (v, r) => (v.L1 * v.L2 * Math.abs(v.g1 + v.g2)) / (200 * (v.L1 + v.L2)) },
        { name: 'usedFirstPartOnly', value: (v, r) => (v.L1 * (v.g1 - v.g2)) / 400 },
        { name: 'usedLastPartOnly', value: (v, r) => (v.L2 * (v.g1 - v.g2)) / 400 },
        { name: 'usedFirstGradeOnly', value: (v, r) => (v.L1 * v.g1) / 200 },
      ],
      valid: (x) => x > 0.1,
    },
  ],

  solution: (v, r) => [
    `The start of the curve is ${v.L1}(${g(v.g1 / 100)}) = ${g((v.L1 * v.g1) / 100)} m lower than the point of intersection, and its end is ${v.L2}(${g(-v.g2 / 100)}) = ${g((-v.L2 * v.g2) / 100)} m lower.`,
    `The straight line from start to end passes below the point of intersection at a distance of 2h. The curve passes halfway between them, at a distance h.`,
    `2h = L<sub>1</sub>L<sub>2</sub>(g<sub>1</sub> − g<sub>2</sub>)/(L<sub>1</sub> + L<sub>2</sub>) = ${v.L1}(${v.L2})(${g((v.g1 - v.g2) / 100)})/${v.L1 + v.L2} = ${g(2 * r.h)} m.`,
    `h = ${g(2 * r.h)}/2 = ${say(r.h)} m.`,
  ],

  refs: ['Surveying: unsymmetrical vertical curve'],

  // Hand-solved: 60(90)(0.05)/150 = 1.8; 1.8/2 = 0.900.
  reference_instance: { vars: { g1: 3, g2: -2, L1: 60, L2: 90 }, answers: ['0.900'] },

  status: 'verified',
  bank_version: null,
};
