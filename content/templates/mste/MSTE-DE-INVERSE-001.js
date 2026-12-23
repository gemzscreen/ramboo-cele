// MSTE-DE-INVERSE-001 — inverse Laplace transform of K/[(s + a)(s + b)] read at a time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoPoleDecay } from '../../../js/models/twoPoleDecay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-INVERSE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Inverse Laplace transform of K/[(s + a)(s + b)] read at a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 10, max: 60, step: 5, unit: '' },
    a: { min: 1, max: 3, step: 1, unit: '' },
    b: { min: 2, max: 6, step: 1, unit: '' },
    t: { min: 0.2, max: 0.8, step: 0.1, unit: 's' },
  },
  constraints: [
    { rule: 'the second root is the larger', test: (v) => v.b > v.a },
    { rule: 'the answer is at least 0.5', test: (v) => { let r; try { r = twoPoleDecay(v); } catch { return false; } return r.y >= 0.5; } },
  ],

  stem: 'A heavily damped platform at rest is struck at t = 0, and its movement is found with Laplace transforms. The transform, in millimeters, is Y(s) = {K}/[(s + {a})(s + {b})], and time is in seconds.',

  figure: null,
  model: twoPoleDecay,
  live: null,

  items: [
    {
      ask: 'Determine the movement at t = {t} s.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutDivisor', value: (v, r) => v.K * (r.ea - r.eb) },
        { name: 'tookOneTerm', value: (v, r) => r.A * r.ea },
        { name: 'addedTerms', value: (v, r) => r.A * (r.ea + r.eb) },
        { name: 'multipliedExponentials', value: (v, r) => v.K * r.ea * r.eb },
        { name: 'dividedByProduct', value: (v, r) => (v.K * (r.ea - r.eb)) / (v.a * v.b) },
      ],
    },
  ],

  solution: (v, r) => [
    `Partial fractions: ${v.K}/[(s + ${v.a})(s + ${v.b})] = A/(s + ${v.a}) − A/(s + ${v.b}), with A = ${v.K}/(${v.b} − ${v.a}) = ${g(r.A)}.`,
    `The inverse of 1/(s + a) is e<sup>−at</sup>, so y = ${g(r.A)}(e<sup>−${v.a}t</sup> − e<sup>−${v.b}t</sup>).`,
    `At t = ${v.t} s: y = ${g(r.A)}(${g(r.ea)} − ${g(r.eb)}) = ${say(r.y)} mm.`,
  ],

  refs: ['Laplace transforms: partial fractions, inverse of 1/(s + a)'],

  // Hand-solved: A = 20/2 = 10; 10(0.60653 − 0.22313) = 3.834.
  reference_instance: { vars: { K: 20, a: 1, b: 3, t: 0.5 }, answers: ['3.83'] },

  status: 'verified',
  bank_version: null,
};
