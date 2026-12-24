// MSTE-SURV-NEEDLE-001 — old compass reading: miss at the end of the line.
// Single item. Original scenario and wording (ROADMAP §3).
import { oldNeedle } from '../../../js/models/oldNeedle.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-NEEDLE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Old compass reading: miss at the end of the line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 200, max: 1200, step: 20, unit: 'm' },
    c: { min: 1.5, max: 4, step: 0.5, unit: '′' },
    n: { min: 25, max: 70, step: 1, unit: 'years' },
    d1: { min: 0.5, max: 2.5, step: 0.5, unit: '°' },
  },
  constraints: [
    { rule: 'the change is not the same as the old declination', test: (v) => Math.abs((v.c * v.n) / 60 - v.d1) >= 0.3 && Math.abs((v.c * v.n) / 60 - v.d1) <= 6 },
  ],

  stem: 'An old land title gives one boundary as a magnetic azimuth and a length of {L} m. The magnetic declination was {d1}° west when the line was measured, {n} years ago. Since then the declination has moved farther west by {c}′ each year. A helper starts at the correct corner and walks the full length along the old azimuth with a compass of today, but makes no correction.',

  figure: null,
  model: oldNeedle,
  live: null,

  items: [
    {
      ask: 'How far from the true far corner does the helper end?',
      pick: 'e', unit: 'm', sig: 3,
      distractors: [
        { name: 'declinationOnly', value: (v, r) => 2 * v.L * Math.sin((v.d1 * Math.PI) / 360) },
        { name: 'withOldDeclination', value: (v, r) => 2 * v.L * Math.sin(((r.d + v.d1) * Math.PI) / 360) },
        { name: 'hundredths', value: (v, r) => 2 * v.L * Math.sin((((v.c * v.n) / 100) * Math.PI) / 360) },
        { name: 'halfAngle', value: (v, r) => v.L * Math.sin((r.d * Math.PI) / 360) },
        { name: 'oneYear', value: (v, r) => 2 * v.L * Math.sin(((v.c / 60) * Math.PI) / 360) },
        { name: 'doubleAngle', value: (v, r) => 2 * v.L * Math.sin((r.d * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
  ],

  solution: (v, r) => [
    `Only the change since the old survey counts: ${v.n}(${v.c}′) = ${g(v.n * v.c)}′ = ${g(r.d)}°. The compass now points that much farther west.`,
    `The helper walks ${v.L} m in a direction that is ${g(r.d)}° off. The two end points are 2(${v.L}) sin(${g(r.d)}°/2) = ${say(r.e)} m apart.`,
    `To find the old line with a compass of today, the surveyor adds ${g(r.d)}° to the old magnetic azimuth.`,
  ],

  refs: ['Surveying: magnetic declination'],

  // Hand-solved: 2000 sin 1.
  reference_instance: { vars: { L: 1000, c: 3, n: 40, d1: 1 }, answers: ['34.9'] },

  status: 'verified',
  bank_version: null,
};
