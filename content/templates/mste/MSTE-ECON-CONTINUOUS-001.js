// MSTE-ECON-CONTINUOUS-001 — interest that is compounded continuously: years to reach a sum.
// Single item. Original scenario and wording (ROADMAP §3).
import { continuousGrowth } from '../../../js/models/continuousGrowth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-CONTINUOUS-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.time-value',
  archetype: 'Interest that is compounded continuously: years to reach a sum',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 200, max: 600, step: 20, unit: 'thousand pesos' },
    F: { min: 700, max: 1200, step: 50, unit: 'thousand pesos' },
    r: { min: 5, max: 12, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the time is 4 to 20 years', test: (v) => { let r; try { r = continuousGrowth(v); } catch { return false; } return r.t >= 4 && r.t <= 20; } },
  ],

  stem: 'A contractor puts {P} thousand pesos in a fund that earns {r}% a year, compounded continuously. The money will buy a machine when the fund reaches {F} thousand pesos.',

  figure: null,
  model: continuousGrowth,
  live: null,

  items: [
    {
      ask: 'After how many years does the fund reach that sum?',
      pick: 't', unit: 'years', sig: 3,
      distractors: [
        { name: 'compoundedYearly', value: (v, r) => Math.log(v.F / v.P) / Math.log(1 + v.r / 100) },
        { name: 'simpleInterest', value: (v, r) => (100 * (v.F / v.P - 1)) / v.r },
        { name: 'usedCommonLog', value: (v, r) => (100 * Math.log10(v.F / v.P)) / v.r },
        { name: 'gainOverFinal', value: (v, r) => (100 * (1 - v.P / v.F)) / v.r },
        { name: 'usedRatio', value: (v, r) => (100 * v.F) / v.P / v.r },
        { name: 'halvedIt', value: (v, r) => r.t / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.02 * r.t,
    },
  ],

  solution: (v, r) => [
    `With interest added without pause, F = Pe<sup>rt</sup>.`,
    `e<sup>rt</sup> = ${v.F}/${v.P} = ${g(v.F / v.P)}, so rt = ln ${g(v.F / v.P)} = ${g(Math.log(v.F / v.P))}.`,
    `t = ${g(Math.log(v.F / v.P))}/${v.r / 100} = ${say(r.t)} years.`,
  ],

  refs: ['Engineering economy: continuous compounding'],

  // Hand-solved: ln 1.6/0.09 = 5.22.
  reference_instance: { vars: { P: 500, F: 800, r: 9 }, answers: ['5.22'] },

  status: 'verified',
  bank_version: null,
};
