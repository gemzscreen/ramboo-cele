// MSTE-EDA-EXPON-001 — exponential life of a part: chance that it lasts longer than a time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { waitLonger } from '../../../js/models/waitLonger.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-EXPON-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Exponential life of a part: chance that it lasts longer than a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    T: { min: 300, max: 1500, step: 50, unit: 'hours' },
    t: { min: 100, max: 1500, step: 50, unit: 'hours' },
  },
  constraints: [
    { rule: 'the chance is 20 to 80%', test: (v) => { let r; try { r = waitLonger(v); } catch { return false; } return r.p >= 20 && r.p <= 80; } },
    { rule: 'it differs from its complement', test: (v) => { let r; try { r = waitLonger(v); } catch { return false; } return Math.abs(r.p - 50) >= 4; } },
  ],

  stem: 'The seal of a concrete pump fails at random times, with a mean life of {T:comma} hours. The life follows the exponential distribution. A project needs the pump for {t:comma} hours in all.',

  figure: null,
  model: waitLonger,
  live: null,

  items: [
    {
      ask: 'What is the chance that a new seal lasts through the whole project?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveChanceOfFailure', value: (v, r) => 100 - r.p },
        { name: 'usedStraightLine', value: (v, r) => 100 * (1 - v.t / v.T) },
        { name: 'usedRatio', value: (v, r) => (100 * v.t) / v.T },
        { name: 'invertedRatio', value: (v, r) => 100 * Math.exp(-v.T / v.t) },
        { name: 'usedPowerOfTwo', value: (v, r) => 100 * 2 ** (-v.t / v.T) },
        { name: 'usedPowerOfTen', value: (v, r) => 100 * 10 ** (-v.t / v.T) },
      ],
      valid: (x) => x > 2 && x < 98,
    },
  ],

  solution: (v, r) => [
    `Rate of failure: 1/${v.T} for each hour.`,
    `P(life > t) = e<sup>−t/T</sup> = e<sup>−${v.t}/${v.T}</sup> = e<sup>−${g(v.t / v.T)}</sup> = ${say(r.p)}%.`,
    `Half of the seals fail before ${g(r.half)} hours, earlier than the mean.`,
  ],

  refs: ['Probability: exponential distribution'],

  // Hand-solved: e^−0.8 = 0.4493 = 44.9%.
  reference_instance: { vars: { T: 500, t: 400 }, answers: ['44.9'] },

  status: 'verified',
  bank_version: null,
};
