// MSTE-SURV-DEFLECT-001 — deflection angle to stake a point on a circular curve.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { deflectionAngle } from '../../../js/models/deflectionAngle.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-DEFLECT-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Staking a simple curve: deflection angle from the PC to a point on the curve',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    R: { min: 150, max: 500, step: 10, unit: 'm' },
    s: { min: 30, max: 120, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'central angle not over 40°', test: (v) => v.s / v.R <= 0.69 },
  ],

  stem: 'A simple circular curve of radius {R} m is being staked with a total station set over the point of curvature (PC). The instrument reads zero along the tangent toward the point of intersection. A stake is needed on the curve at an arc distance of {s} m from the PC.',

  figure: null,
  model: deflectionAngle,
  live: null,

  items: [
    {
      ask: 'What angle should be turned from the tangent to sight the stake?',
      pick: 'deflect', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveCentralAngle', value: (v, r) => r.central },
        { name: 'halvedTwice', value: (v, r) => r.deflect / 2 },
        { name: 'gaveRadians', value: (v, r) => v.s / v.R / 2 },
        { name: 'usedTangentOfFullRatio', value: (v, r) => (Math.atan(v.s / v.R) * 180) / Math.PI },
        { name: 'measuredFromTheRadius', value: (v, r) => 90 - r.deflect },
      ],
    },
  ],

  solution: (v, r) => [
    `Central angle of the arc: (${v.s}/${v.R})(180/π) = ${g(r.central)}°.`,
    'The angle between a tangent and a chord is half of the central angle that the chord spans.',
    `Deflection angle: ${g(r.central)}/2 = ${f(r.deflect)}°.`,
    `The distance to measure along the line of sight is the chord, 2R sin(θ/2) = ${g(r.chord)} m.`,
  ],

  refs: ['Surveying: deflection angle = half of the central angle'],

  // Hand-solved: 60/300 rad = 11.459 deg; half 5.730 deg.
  reference_instance: { vars: { R: 300, s: 60 }, answers: ['5.73'] },

  status: 'verified',
  bank_version: null,
};
