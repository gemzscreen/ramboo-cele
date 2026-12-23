// MSTE-DE-SHIFT-001 — laplace transform of a sine that dies away, read at a value of s.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { shiftedSine } from '../../../js/models/shiftedSine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-SHIFT-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Laplace transform of a sine that dies away, read at a value of s',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 5, max: 40, step: 1, unit: '' },
    a: { min: 0.5, max: 3, step: 0.5, unit: '' },
    b: { min: 2, max: 8, step: 1, unit: '' },
    s: { min: 1, max: 4, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the exponent is written with a number other than 1', test: (v) => v.a !== 1 },
    { rule: 'the transform is at least 0.2', test: (v) => { let r; try { r = shiftedSine(v); } catch { return false; } return r.Y >= 0.2; } },
  ],

  stem: 'The movement of a heavily damped machine support after a blow is y(t) = {A}e<sup>−{a}t</sup> sin {b}t millimeters, with t in seconds. Its Laplace transform is Y(s).',

  figure: null,
  model: shiftedSine,
  live: null,

  items: [
    {
      ask: 'Determine Y(s) at s = {s}.',
      pick: 'Y', unit: '', sig: 3,
      distractors: [
        { name: 'tookCosine', value: (v, r) => (v.A * (v.s + v.a)) / r.den },
        { name: 'leftOutShift', value: (v, r) => (v.A * v.b) / (v.s ** 2 + v.b ** 2) },
        { name: 'shiftedBackward', value: (v, r) => (v.A * v.b) / ((v.s - v.a) ** 2 + v.b ** 2) },
        { name: 'leftOutB', value: (v, r) => v.A / r.den },
        { name: 'multipliedTransforms', value: (v, r) => (v.A * v.b) / ((v.s + v.a) * (v.s ** 2 + v.b ** 2)) },
        { name: 'leftOutSquareOfB', value: (v, r) => (v.A * v.b) / ((v.s + v.a) ** 2 + v.b) },
      ],
    },
  ],

  solution: (v, r) => [
    `The transform of sin bt is b/(s² + b²).`,
    `The factor e<sup>−at</sup> replaces s by s + a: Y(s) = ${v.A}(${v.b})/[(s + ${v.a})² + ${v.b}²].`,
    `At s = ${v.s}: Y = ${v.A * v.b}/(${g((v.s + v.a) ** 2)} + ${v.b * v.b}) = ${say(r.Y)}.`,
  ],

  refs: ['Laplace transforms: sine and first shifting theorem'],

  // Hand-solved: 80/(12.25 + 16) = 2.83.
  reference_instance: { vars: { A: 20, a: 1.5, b: 4, s: 2 }, answers: ['2.83'] },

  status: 'verified',
  bank_version: null,
};
