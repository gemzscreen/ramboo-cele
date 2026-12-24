// MSTE-EDA-WEIBULL-001 — pumps with a Weibull life: part still working after some years.
// Single item. Original scenario and wording (ROADMAP §3).
import { weibullLife } from '../../../js/models/weibullLife.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-WEIBULL-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Pumps with a Weibull life: part still working after some years',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    e: { min: 8, max: 20, step: 1, unit: 'years' },
    t: { min: 3, max: 12, step: 1, unit: 'years' },
    b: { min: 1.5, max: 3.5, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: '30 to 93% still work', test: (v) => { let r; try { r = weibullLife(v); } catch { return false; } return r.R >= 30 && r.R <= 93; } },
  ],

  stem: 'The life of a type of water pump follows a Weibull distribution. The chance that a pump still works after t years is R(t) = e<sup>−(t/η)^β</sup>, with η = {e} years and β = {b}. A city buys many of these pumps.',

  figure: null,
  model: weibullLife,
  live: null,

  items: [
    {
      ask: 'What percentage of the pumps should still work after {t} years?',
      pick: 'R', unit: '%', sig: 3,
      distractors: [
        { name: 'failed', value: (v, r) => 100 - r.R },
        { name: 'noShape', value: (v, r) => 100 * Math.exp(-v.t / v.e) },
        { name: 'straightLine', value: (v, r) => 100 * (1 - v.t / v.e) },
        { name: 'shapeOutside', value: (v, r) => 100 * Math.exp((-v.b * v.t) / v.e) },
        { name: 'inverted', value: (v, r) => 100 * Math.exp(-((v.e / v.t) ** v.b)) },
        { name: 'oneTerm', value: (v, r) => 100 * (1 - (v.t / v.e) ** v.b) },
        { name: 'halfShape', value: (v, r) => 100 * Math.exp(-((v.t / v.e) ** (v.b / 2))) },
        { name: 'rootShape', value: (v, r) => 100 * Math.exp(-((v.t / v.e) ** (v.b + 1))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `t/η = ${v.t}/${v.e} = ${g(v.t / v.e)}. Raised to the power ${v.b}: ${g((v.t / v.e) ** v.b)}.`,
    `R = e^−${g((v.t / v.e) ** v.b)} = ${g(r.R / 100)}. That is ${say(r.R)}%.`,
    `With β above 1, the pumps fail more often as they get old, so replacing them in time makes sense. After about ${r.t10.toFixed(1)} years one pump in ten has failed.`,
  ],

  refs: ['Statistics: Weibull distribution, reliability'],

  // Hand-solved: exp(-0.36) = 0.6977.
  reference_instance: { vars: { e: 10, t: 6, b: 2 }, answers: ['69.8'] },

  status: 'verified',
  bank_version: null,
};
