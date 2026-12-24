// MSTE-CALC-ARCHBOX-001 — largest rectangular opening under a parabolic arch.
// Single item. Original scenario and wording (ROADMAP §3).
import { boxUnderArch } from '../../../js/models/boxUnderArch.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-ARCHBOX-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Largest rectangular opening under a parabolic arch',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 6, max: 24, step: 0.5, unit: 'm' },
    h: { min: 3, max: 12, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the height is 0.3 to 0.8 of the width', test: (v) => v.h >= 0.3 * v.b && v.h <= 0.8 * v.b },
  ],

  stem: 'A tunnel portal is a parabolic arch {b} m wide at the ground and {h} m high at the middle. A rectangular steel frame stands on the ground under the arch, with its two upper corners touching the arch.',

  figure: null,
  model: boxUnderArch,
  live: null,

  items: [
    {
      ask: 'Determine the largest area that the frame can have.',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'halfWidthHalfHeight', value: (v, r) => (v.b * v.h) / 4 },
        { name: 'usedHalfOfWidth', value: (v, r) => (3 * v.b * v.h) / 8 },
        { name: 'halfOnly', value: (v, r) => r.A / 2 },
        { name: 'areaOfArch', value: (v, r) => (2 * v.b * v.h) / 3 },
        { name: 'usedHalfArea', value: (v, r) => (v.b * v.h) / 2 },
        { name: 'usedThirds', value: (v, r) => (4 * v.b * v.h) / 9 },
        { name: 'usedTwoNinths', value: (v, r) => (2 * v.b * v.h) / 9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.05 * Math.abs(r.A),
    },
  ],

  solution: (v, r) => [
    `With x measured from the middle, the arch is y = ${v.h}(1 − 4x²/${v.b}²). The frame is 2x wide and y high.`,
    `A = 2(${v.h})(x − 4x³/${v.b}²). dA/dx = 0 gives x² = ${v.b}²/12, so x = ${g(r.w / 2)} m.`,
    `The frame is ${g(r.w)} m wide and y = ${v.h}(1 − 1/3) = ${g(r.y)} m high: A = ${say(r.A)} m².`,
  ],

  refs: ['Differential calculus: maxima and minima'],

  // Hand-solved: 6.928(4) = 27.7.
  reference_instance: { vars: { b: 12, h: 6 }, answers: ['27.7'] },

  status: 'verified',
  bank_version: null,
};
