// MSTE-NM-TRAPEZOID-001 — distance from speeds at equal intervals by the trapezoidal rule.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { trapezoidDistance } from '../../../js/models/trapezoidDistance.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-NM-TRAPEZOID-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Distance from speeds at equal intervals by the trapezoidal rule',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    h: { min: 4, max: 10, step: 1, unit: 's' },
    v1: { min: 3, max: 8, step: 1, unit: 'm/s' },
    v2: { min: 6, max: 13, step: 1, unit: 'm/s' },
    v3: { min: 9, max: 17, step: 1, unit: 'm/s' },
    v4: { min: 11, max: 20, step: 1, unit: 'm/s' },
  },
  constraints: [
    { rule: 'the bus speeds up, less and less', test: (v) => v.v1 < v.v2 && v.v2 < v.v3 && v.v3 < v.v4 && v.v2 - v.v1 <= v.v1 && v.v3 - v.v2 <= v.v2 - v.v1 && v.v4 - v.v3 <= v.v3 - v.v2 },
  ],

  stem: 'A bus starts from rest at t = 0. Its speed is then read every {h} seconds. The first four readings are {v1}, {v2}, {v3} and {v4} m/s.',

  figure: null,
  model: trapezoidDistance,
  live: null,

  items: [
    {
      ask: 'Estimate the distance it travels up to the last reading, by the trapezoidal rule.',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'addedAllReadings', value: (v, r) => r.right },
        { name: 'leftOutLastReading', value: (v, r) => r.left },
        { name: 'usedSimpson', value: (v, r) => r.simpson },
        { name: 'leftOutStartFromRest', value: (v, r) => v.h * (v.v1 / 2 + v.v2 + v.v3 + v.v4 / 2) },
        { name: 'usedLastSpeedForHalfTheTime', value: (v, r) => 2 * v.h * v.v4 },
      ],
    },
  ],

  solution: (v, r) => [
    `The readings, with the start, are 0, ${v.v1}, ${v.v2}, ${v.v3} and ${v.v4} m/s: four strips of ${v.h} s.`,
    `Trapezoidal rule: d = ${v.h}[(0 + ${v.v4})/2 + ${v.v1} + ${v.v2} + ${v.v3}] = ${f(r.d)} m.`,
  ],

  refs: ['Trapezoidal rule: h[(first + last)/2 + the rest]'],

  // Hand-solved: 5(7 + 5 + 9 + 12) = 165.
  reference_instance: { vars: { h: 5, v1: 5, v2: 9, v3: 12, v4: 14 }, answers: ['165'] },

  status: 'verified',
  bank_version: null,
};
