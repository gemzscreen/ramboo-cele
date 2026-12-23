// MSTE-EDA-POISSON-001 — poisson arrivals: chance of more than a given number in a time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { poissonOver } from '../../../js/models/poissonOver.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-EDA-POISSON-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Poisson arrivals: chance of more than a given number in a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    rate: { min: 24, max: 90, step: 6, unit: 'trucks/h' },
    t: { min: 2, max: 6, step: 1, unit: 'minutes' },
    k: { min: 2, max: 5, step: 1, unit: 'trucks' },
  },
  constraints: [
    { rule: 'mean between 1.5 and 6', test: (v) => { const a = (v.rate * v.t) / 60; return a >= 1.5 && a <= 6; } },
    { rule: 'the chance is between 8% and 90%', test: (v) => { const { more } = poissonOver(v); return more >= 8 && more <= 90; } },
  ],

  stem: 'Trucks arrive at a weighbridge at random, at a mean rate of {rate} an hour. Take the arrivals as a Poisson process. The operator watches the bridge for {t} minutes, and more than {k} arrivals in that time will block the road.',

  figure: null,
  model: poissonOver,
  live: null,

  items: [
    {
      ask: 'What is the probability that the road is blocked?',
      pick: 'more', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveThatManyOrFewer', value: (v, r) => r.atMost },
        { name: 'gaveExactlyThatMany', value: (v, r) => r.exact },
        { name: 'countedThatManyToo', value: (v, r) => r.more + r.exact },
        { name: 'leftOutNone', value: (v, r) => r.more + 100 * Math.exp(-r.mean) },
        { name: 'gaveExactlyOneMore', value: (v, r) => (r.exact * r.mean) / (v.k + 1) },
      ],
      valid: (x) => x < 100,
    },
  ],

  solution: (v, r) => [
    `Mean number in ${v.t} minutes: ${v.rate}(${v.t})/60 = ${p(r.mean)} trucks.`,
    `Probability of ${v.k} or fewer: the sum of e<sup>−μ</sup>μ<sup>x</sup>/x! for x = 0 to ${v.k}, with μ = ${p(r.mean)}, is ${g(r.atMost)}%.`,
    `More than ${v.k}: 100 − ${g(r.atMost)} = ${f(r.more)}%.`,
  ],

  refs: ['Poisson distribution: P(x) = e^(−μ)μ^x/x!'],

  // Hand-solved: mean 3; 1 - e^-3(1 + 3 + 4.5) = 0.57681.
  reference_instance: { vars: { rate: 36, t: 5, k: 2 }, answers: ['57.7'] },

  status: 'verified',
  bank_version: null,
};
