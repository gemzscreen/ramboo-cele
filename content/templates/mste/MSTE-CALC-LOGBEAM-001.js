// MSTE-CALC-LOGBEAM-001 — strongest rectangular beam sawn from a round log: moment it can carry.
// Single item. Original scenario and wording (ROADMAP §3).
import { beamFromLog } from '../../../js/models/beamFromLog.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-LOGBEAM-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Strongest rectangular beam sawn from a round log: moment it can carry',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 200, max: 500, step: 10, unit: 'mm' },
    F: { min: 8, max: 18, step: 0.5, unit: 'MPa' },
  },
  constraints: [
  ],

  stem: 'A rectangular beam is sawn from a straight round log with a diameter of {D} mm. Its width and depth are chosen so that its bending strength, which grows with the width times the square of the depth, is as large as the log allows. The beam stands on its narrow side. The allowable bending stress is {F} MPa.',

  figure: null,
  model: beamFromLog,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment that this beam can carry.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'squareBeam', value: (v, r) => (v.F * (v.D / Math.SQRT2) ** 3) / 6e6 },
        { name: 'roundLog', value: (v, r) => (v.F * Math.PI * v.D ** 3) / 32e6 },
        { name: 'laidFlat', value: (v, r) => (v.F * r.d * r.b * r.b) / 6e6 },
        { name: 'usedCubeOverTwelve', value: (v, r) => r.M / 2 },
        { name: 'swappedRatio', value: (v, r) => (v.F * (v.D / 3) * ((2 * v.D) / 3) ** 2) / 6e6 },
        { name: 'usedHalfWidth', value: (v, r) => (v.F * (v.D / 2) * ((v.D * Math.sqrt(3)) / 2) ** 2) / 6e6 },
        { name: 'usedWholeDepth', value: (v, r) => (v.F * r.b * v.D * v.D) / 6e6 },
        { name: 'usedRadius', value: (v, r) => r.M / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.04 * r.M,
    },
  ],

  solution: (v, r) => [
    `The corners touch the log, so d² = ${v.D}² − b². Make b d² = b(${v.D}² − b²) as large as possible.`,
    `Derivative: ${v.D}² − 3b² = 0, so b = ${v.D}/√3 = ${g(r.b)} mm and d = ${v.D}√(2/3) = ${g(r.d)} mm. The depth is √2 times the width.`,
    `S = bd²/6 = ${g(r.S)} mm³. M = ${v.F}(${g(r.S)})/10⁶ = ${say(r.M)} kN·m. A square beam from the same log carries about 8% less.`,
  ],

  refs: ['Differential calculus: maxima', 'Strength of materials: section modulus'],

  // Hand-solved: 17.3.
  reference_instance: { vars: { D: 300, F: 10 }, answers: ['17.3'] },

  status: 'verified',
  bank_version: null,
};
