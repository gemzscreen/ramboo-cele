// MSTE-HWY-CLEAR-001 — clear distance to an obstruction inside a horizontal curve.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { curveClearance } from '../../../js/models/curveClearance.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-CLEAR-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Clear distance to an obstruction inside a horizontal curve',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    S: { min: 65, max: 185, step: 5, unit: 'm' },
    R: { min: 150, max: 500, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'clear distance between 3 and 14 m', test: (v) => { const k = v.R * (1 - Math.cos(v.S / (2 * v.R))); return k >= 3 && k <= 14; } },
  ],

  stem: 'A house stands inside a long horizontal curve of a two-lane road. The center of the inside lane has a radius of {R} m, and drivers there need a stopping sight distance of {S} m, measured along that line. The curve is longer than the sight distance.',

  figure: null,
  model: curveClearance,
  live: null,

  items: [
    {
      ask: 'How far from the center of the inside lane must the nearest wall of the house be?',
      pick: 'm', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeAngle', value: (v, r) => v.R * (1 - Math.cos(v.S / v.R)) },
        { name: 'usedQuarterOfTheArc', value: (v, r) => v.R * (1 - Math.cos(v.S / (4 * v.R))) },
        { name: 'usedFourInsteadOfEight', value: (v, r) => (v.S * v.S) / (4 * v.R) },
        { name: 'usedSpiralThrow', value: (v, r) => (v.S * v.S) / (24 * v.R) },
        { name: 'usedSightDistanceAsDiameter', value: (v, r) => (v.S * v.S) / (2 * v.R) },
      ],
    },
  ],

  solution: (v, r) => [
    `The sight line is a chord whose arc is the sight distance. Half of its central angle is S/(2R) = ${v.S}/(2 × ${v.R}) rad = ${g(r.angle)}°.`,
    `The middle ordinate is the clear distance: ${v.R}(1 − cos ${g(r.angle)}°) = ${f(r.m)} m. The short formula S²/(8R) gives ${f(r.approx)} m.`,
  ],

  refs: ['Horizontal sight distance: m = R[1 − cos(28.65S/R)]'],

  // Hand-solved: 200(1 - cos 17.1887°) = 8.933.
  reference_instance: { vars: { S: 120, R: 200 }, answers: ['8.93'] },

  status: 'verified',
  bank_version: null,
};
