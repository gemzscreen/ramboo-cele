// MSTE-CALC-SELFPOWER-001 — slope of a function with the variable in the base and in the exponent.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { powerOfItself } from '../../../js/models/powerOfItself.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-SELFPOWER-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.limits-derivatives',
  archetype: 'Slope of a function with the variable in the base and in the exponent',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    k: { min: 0.5, max: 6, step: 0.5, unit: '' },
    x: { min: 1.4, max: 3, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the multiplier shows', test: (v) => v.k !== 1 },
    { rule: 'the slope is under 200', test: (v) => { let r; try { r = powerOfItself(v); } catch { return false; } return r.s <= 200; } },
  ],

  stem: 'A curve has the equation y = {k}x<sup>x</sup>.',

  figure: null,
  model: powerOfItself,
  live: null,

  items: [
    {
      ask: 'Determine its slope at x = {x}.',
      pick: 's', unit: '', sig: 3,
      distractors: [
        { name: 'usedPowerRule', value: (v, r) => r.y },
        { name: 'leftOutOne', value: (v, r) => r.y * Math.log(v.x) },
        { name: 'usedCommonLog', value: (v, r) => r.y * (Math.log10(v.x) + 1) },
        { name: 'leftOutMultiplier', value: (v, r) => r.s / v.k },
        { name: 'dividedByX', value: (v, r) => r.s / v.x },
        { name: 'multipliedByX', value: (v, r) => r.y * (v.x * Math.log(v.x) + 1) },
        { name: 'leftOutFunction', value: (v, r) => v.k * (Math.log(v.x) + 1) },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `Neither the power rule nor the exponential rule fits, because x is in both places. Take logarithms: ln y = ln ${v.k} + x ln x.`,
    `Differentiate: y′/y = ln x + 1.`,
    `At x = ${v.x}: y = ${v.k}(${v.x})<sup>${v.x}</sup> = ${g(r.y)}.`,
    `y′ = ${g(r.y)}(${g(Math.log(v.x))} + 1) = ${say(r.s)}.`,
  ],

  refs: ['Differential calculus: logarithmic differentiation'],

  // Hand-solved: 2.5^2.5 = 9.8821; y = 19.764; 19.764(1.91629) = 37.9.
  reference_instance: { vars: { k: 2, x: 2.5 }, answers: ['37.9'] },

  status: 'verified',
  bank_version: null,
};
