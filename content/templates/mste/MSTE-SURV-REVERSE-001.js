// MSTE-SURV-REVERSE-001 — reversed curve between parallel tangents: common radius.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { reversedCurve } from '../../../js/models/reversedCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-REVERSE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.horizontal-curves',
  archetype: 'Reversed curve between parallel tangents: common radius',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 8, max: 30, step: 1, unit: 'm' },
    I: { min: 8, max: 25, step: 1, unit: 'deg' },
  },
  constraints: [
    { rule: 'radius from 60 to 900 m', test: (v) => { const R = v.p / (2 * (1 - Math.cos((v.I * Math.PI) / 180))); return R >= 60 && R <= 900; } },
  ],

  stem: 'A road must shift to a parallel line {p} m away. The two parallel tangents are joined by a reversed curve whose two branches have the same radius and a central angle of {I}° each. The branches meet at a common tangent point.',

  figure: null,
  model: reversedCurve,
  live: null,

  items: [
    {
      ask: 'Determine the radius of the curves.',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedOneBranch', value: (v, r) => 2 * r.R },
        { name: 'usedSine', value: (v, r) => v.p / (2 * Math.sin((v.I * Math.PI) / 180)) },
        { name: 'usedHalfAngle', value: (v, r) => v.p / (2 * (1 - Math.cos((v.I * Math.PI) / 360))) },
        { name: 'gaveDistanceAlongTangents', value: (v, r) => r.across },
        { name: 'usedTangent', value: (v, r) => v.p / (2 * Math.tan((v.I * Math.PI) / 360)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Each branch moves the road sideways by R(1 − cos I), so two branches give p = 2R(1 − cos I).`,
    `R = ${v.p}/[2(1 − cos ${v.I}°)] = ${v.p}/[2(${g(1 - Math.cos((v.I * Math.PI) / 180))})] = ${say(r.R)} m.`,
  ],

  refs: ['Reversed curve with parallel tangents and equal radii'],

  // Hand-solved: 20/[2(0.0218524)] = 457.6.
  reference_instance: { vars: { p: 20, I: 12 }, answers: ['458'] },

  status: 'verified',
  bank_version: null,
};
