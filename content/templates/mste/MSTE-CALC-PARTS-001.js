// MSTE-CALC-PARTS-001 — integration by parts: total of a rate that rises and then dies away.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { risingDecay } from '../../../js/models/risingDecay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-PARTS-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Integration by parts: total of a rate that rises and then dies away',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 6, max: 30, step: 2, unit: 'kg/h²' },
    k: { min: 0.3, max: 0.8, step: 0.05, unit: '1/h' },
    T: { min: 3, max: 8, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the time is well past the largest rate', test: (v) => v.k * v.T >= 1.5 && v.k * v.T <= 3.5 },
  ],

  stem: 'After a leak begins, a tank loses fuel at the rate q = {A}te<sup>−{k}t</sup> kilograms per hour, where t is the time in hours since the leak began.',

  figure: null,
  model: risingDecay,
  live: null,

  items: [
    {
      ask: 'Determine the mass of fuel lost in the first {T} hours.',
      pick: 'total', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutSecondTerm', value: (v, r) => (v.A * (1 - r.e)) / v.k ** 2 },
        { name: 'gaveWholeLoss', value: (v, r) => r.all },
        { name: 'tookOnlyByPartsTerm', value: (v, r) => (v.A * v.T * r.e) / v.k },
        { name: 'dividedOnce', value: (v, r) => v.k * r.total },
        { name: 'usedLastRate', value: (v, r) => v.A * v.T ** 2 * r.e },
        { name: 'signOfSecondTerm', value: (v, r) => (v.A * (1 - r.e + v.k * v.T * r.e)) / v.k ** 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Mass = ∫ ${v.A}te<sup>−${v.k}t</sup> dt from 0 to ${v.T}. By parts, with u = t: ∫ te<sup>−kt</sup> dt = −(t/k)e<sup>−kt</sup> − e<sup>−kt</sup>/k².`,
    `Between the limits: (${v.A}/k²)[1 − (1 + kT)e<sup>−kT</sup>], with kT = ${g(v.k * v.T)} and e<sup>−kT</sup> = ${g(r.e)}.`,
    `Mass = (${v.A}/${v.k}²)[1 − ${g(1 + v.k * v.T)}(${g(r.e)})] = ${say(r.total)} kg.`,
  ],

  refs: ['Integral calculus: integration by parts'],

  // Hand-solved: 48(1 − 3e⁻²) = 48(0.59399) = 28.5.
  reference_instance: { vars: { A: 12, k: 0.5, T: 4 }, answers: ['28.5'] },

  status: 'verified',
  bank_version: null,
};
