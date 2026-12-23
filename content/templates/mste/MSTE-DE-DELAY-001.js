// MSTE-DE-DELAY-001 — laplace transform of a force that starts late.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { delayedStep } from '../../../js/models/delayedStep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-DELAY-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Laplace transform of a force that starts late',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 20, max: 90, step: 5, unit: 'kN' },
    a: { min: 0.5, max: 3, step: 0.5, unit: 's' },
    s: { min: 0.2, max: 1.4, step: 0.2, unit: '/s' },
  },
  constraints: [
    { rule: 'the delay shows', test: (v) => v.a * v.s >= 0.3 && v.a * v.s <= 2 },
  ],

  stem: 'A force on a frame is zero until t = {a} s. From that moment on it is {P} kN and stays constant.',

  figure: null,
  model: delayedStep,
  live: null,

  items: [
    {
      ask: 'Determine the Laplace transform of the force at s = {s} per second.',
      pick: 'F', unit: 'kN·s', sig: 3,
      distractors: [
        { name: 'leftOutDelay', value: (v, r) => r.now },
        { name: 'usedPositiveExponent', value: (v, r) => r.now * Math.exp(v.a * v.s) },
        { name: 'leftOutDivision', value: (v, r) => v.P * Math.exp(-v.a * v.s) },
        { name: 'dividedBySquare', value: (v, r) => r.F / v.s },
        { name: 'gavePartBeforeStart', value: (v, r) => r.now * (1 - Math.exp(-v.a * v.s)) },
        { name: 'multipliedByDelay', value: (v, r) => r.now * v.a * v.s },
        { name: 'usedDelayOnly', value: (v, r) => r.now * Math.exp(-v.a) },
      ],
      valid: (x) => x > 0.5,
    },
  ],

  solution: (v, r) => [
    `The force is ${v.P}u(t − ${v.a}), a step that starts at ${v.a} s.`,
    `F(s) = ∫ ${v.P}e<sup>−st</sup> dt from ${v.a} to ∞ = ${v.P}e<sup>−${v.a === 1 ? '' : v.a}s</sup>/s.`,
    `At s = ${v.s}: ${v.P}e<sup>−${g(v.a * v.s)}</sup>/${v.s} = ${say(r.F)} kN·s. Without the delay it would be ${g(r.now)} kN·s.`,
  ],

  refs: ['Differential equations: Laplace transform of a delayed step'],

  // Hand-solved: 50e^−1.2/0.6 = 83.333(0.301194) = 25.1.
  reference_instance: { vars: { P: 50, a: 2, s: 0.6 }, answers: ['25.1'] },

  status: 'verified',
  bank_version: null,
};
