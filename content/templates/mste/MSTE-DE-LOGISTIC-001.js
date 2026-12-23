// MSTE-DE-LOGISTIC-001 — growth toward a limit: number of people after some years.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { logisticGrowth } from '../../../js/models/logisticGrowth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-LOGISTIC-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Growth toward a limit: number of people after some years',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P0: { min: 12, max: 40, step: 1, unit: 'thousand' },
    M: { min: 60, max: 150, step: 5, unit: 'thousand' },
    k: { min: 0.03, max: 0.08, step: 0.005, unit: '/year' },
    t: { min: 10, max: 35, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the limit is far enough', test: (v) => v.M >= 2 * v.P0 },
    { rule: 'the growth is 1.3 times or more', test: (v) => { let r; try { r = logisticGrowth(v); } catch { return false; } return r.P >= 1.3 * v.P0; } },
  ],

  stem: 'A resettlement town has {P0} thousand people and room for {M} thousand. Its number of people P follows dP/dt = kP(1 − P/M), where M is the limit and k = {k} a year.',

  figure: null,
  model: logisticGrowth,
  live: null,

  items: [
    {
      ask: 'How many people should it have after {t} years?',
      pick: 'P', unit: 'thousand', sig: 3,
      distractors: [
        { name: 'leftOutLimit', value: (v, r) => r.free },
        { name: 'usedOnePlusLimitRatio', value: (v, r) => v.M / (1 + (v.M / v.P0) * Math.exp(-v.k * v.t)) },
        { name: 'usedApproachToLimit', value: (v, r) => v.M - (v.M - v.P0) * Math.exp(-v.k * v.t) },
        { name: 'usedFirstRateOnly', value: (v, r) => v.P0 * (1 + v.k * v.t * (1 - v.P0 / v.M)) },
        { name: 'leftOutOne', value: (v, r) => v.M / (r.A * Math.exp(-v.k * v.t)) },
        { name: 'usedReducedConstant', value: (v, r) => v.P0 * Math.exp(v.k * v.t * (1 - v.P0 / v.M)) },
      ],
      valid: (x, v) => x > v.P0 && x < v.M,
    },
  ],

  solution: (v, r) => [
    `Separate and use partial fractions: P/(M − P) grows as e<sup>kt</sup>.`,
    `So P = M/(1 + Ae<sup>−kt</sup>), with A = (${v.M} − ${v.P0})/${v.P0} = ${g(r.A)} from the first number.`,
    `P = ${v.M}/(1 + ${g(r.A)}e<sup>−${g(v.k * v.t)}</sup>) = ${say(r.P)} thousand.`,
    `With no limit it would be ${g(r.free)} thousand. The growth is fastest at half of the limit.`,
  ],

  refs: ['Differential equations: logistic equation'],

  // Hand-solved: A = 4; 100/(1 + 4e⁻¹) = 40.5.
  reference_instance: { vars: { P0: 20, M: 100, k: 0.05, t: 20 }, answers: ['40.5'] },

  status: 'verified',
  bank_version: null,
};
