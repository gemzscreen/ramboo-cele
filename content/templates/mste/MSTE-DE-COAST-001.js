// MSTE-DE-COAST-001 — barge with its engine stopped: distance until it slows down.
// Single item. Original scenario and wording (ROADMAP §3).
import { coastingBarge } from '../../../js/models/coastingBarge.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-COAST-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Barge with its engine stopped: distance until it slows down',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 150, max: 900, step: 10, unit: 't' },
    k: { min: 1.5, max: 6, step: 0.5, unit: 'kN' },
    v0: { min: 2, max: 4, step: 0.1, unit: 'm/s' },
    v1: { min: 0.5, max: 1.5, step: 0.1, unit: 'm/s' },
  },
  constraints: [
    { rule: 'the speed drops to a half or less', test: (v) => v.v1 <= 0.5 * v.v0 },
  ],

  stem: 'A loaded barge has a mass of {m} t, which includes the water that moves along with it. Its drag grows with the square of the speed and is {k} kN at 1 m/s. The tug lets go when the barge moves at {v0} m/s in still water.',

  figure: null,
  model: coastingBarge,
  live: null,

  items: [
    {
      ask: 'How far does the barge travel until its speed is {v1} m/s?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'dragLikeSpeed', value: (v, r) => (v.m / v.k) * (v.v0 - v.v1) },
        { name: 'commonLogarithm', value: (v, r) => r.x / Math.LN10 },
        { name: 'firstDragKept', value: (v, r) => (v.m * (v.v0 ** 2 - v.v1 ** 2)) / (2 * v.k * v.v0 ** 2) },
        { name: 'lastDragKept', value: (v, r) => (v.m * (v.v0 ** 2 - v.v1 ** 2)) / (2 * v.k * v.v1 ** 2) },
        { name: 'halfOnly', value: (v, r) => r.x / 2 },
        { name: 'timeInstead', value: (v, r) => r.t },
        { name: 'meanSpeed', value: (v, r) => (r.t * (v.v0 + v.v1)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `Write the acceleration as v dv/dx: ${v.m}v dv/dx = −${v.k}v², so dv/v = −(${v.k}/${v.m})dx.`,
    `ln(${v.v0}/${v.v1}) = (${v.k}/${v.m})x.`,
    `x = (${v.m}/${v.k}) ln(${v.v0}/${v.v1}) = ${say(r.x)} m. At low speed the drag is small, so the pilot must plan the stop early.`,
  ],

  refs: ['Differential equations: motion with drag'],

  // Hand-solved: 150 ln 4.
  reference_instance: { vars: { m: 300, k: 2, v0: 4, v1: 1 }, answers: ['208'] },

  status: 'verified',
  bank_version: null,
};
