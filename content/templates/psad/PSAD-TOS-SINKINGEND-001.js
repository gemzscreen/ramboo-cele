// PSAD-TOS-SINKINGEND-001 — fixed beam whose end sinks: moment from the sinking, end moment with the load, reaction.
// Situation. Original scenario and wording (ROADMAP §3).
import { sinkingEnd } from '../../../js/models/sinkingEnd.js';
import { figSinkingEnd } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-SINKINGEND-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Fixed beam whose end sinks: moment from the sinking, end moment with the load, reaction',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    EI: { min: 20, max: 60, step: 5, unit: 'MN·m²' },
    s: { min: 4, max: 15, step: 1, unit: 'mm' },
    w: { min: 12, max: 40, step: 2, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the sinking adds 20 to 90% to the moment of the load', test: (v) => { let r; try { r = sinkingEnd(v); } catch { return false; } return r.Ms >= 0.2 * r.m && r.Ms <= 0.9 * r.m && Math.abs(r.Ms / r.m - 0.5) >= 0.03; } },
  ],

  stem: 'A beam AB with a span of {L} m is fixed at both ends and carries {w} kN/m on its whole length. EI is {EI} MN·m² throughout. The support at B then sinks {s} mm without turning. The support at A does not move.',

  figure: figSinkingEnd,
  model: sinkingEnd,
  live: null,

  items: [
    {
      ask: 'Determine the end moments that the sinking alone would cause.',
      pick: 'Ms', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedTwelve', value: (v, r) => 2 * r.Ms },
        { name: 'usedThree', value: (v, r) => r.Ms / 2 },
        { name: 'usedFour', value: (v, r) => (2 * r.Ms) / 3 },
        { name: 'usedTwo', value: (v, r) => r.Ms / 3 },
        { name: 'usedEight', value: (v, r) => (4 * r.Ms) / 3 },
        { name: 'gaveLoadMoment', value: (v, r) => r.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ms) >= 0.05 * Math.abs(r.Ms),
    },
    {
      ask: 'Determine the size of the moment at A after the sinking.',
      pick: 'MA', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveB', value: (v, r) => r.MB },
        { name: 'leftOutSinking', value: (v, r) => r.m },
        { name: 'usedEighth', value: (v, r) => (v.w * v.L * v.L) / 8 + r.Ms },
        { name: 'doubledSinking', value: (v, r) => r.m + 2 * r.Ms },
        { name: 'usedTwentyFourth', value: (v, r) => r.m / 2 + r.Ms },
        { name: 'halvedSinking', value: (v, r) => r.m + r.Ms / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.MA) >= 0.04 * r.MA,
    },
    {
      ask: 'Determine the reaction at B after the sinking.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveA', value: (v, r) => r.RA },
        { name: 'leftOutSinking', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'usedOneMoment', value: (v, r) => (v.w * v.L) / 2 - r.d / 2 },
        { name: 'gaveWholeLoad', value: (v, r) => v.w * v.L },
        { name: 'usedTwoTimes', value: (v, r) => (v.w * v.L) / 2 - 2 * r.d },
        { name: 'usedMomentAtA', value: (v, r) => (v.w * v.L) / 2 - r.MA / v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.RB) >= 0.03 * r.RB,
    },
  ],

  solution: (v, r) => [
    `With both ends held against turning, a difference of level Δ gives M = 6EIΔ/L² at each end: 6(${v.EI * 1000})(${v.s / 1000})/${v.L}² = ${say(r.Ms)} kN·m.`,
    `The load alone gives wL²/12 = ${v.w}(${v.L})²/12 = ${g(r.m)} kN·m, with the top in tension at both ends. When B sinks, the beam hangs more on A, so the two add there: ${g(r.m)} + ${g(r.Ms)} = ${say(r.MA)} kN·m. At B they subtract.`,
    `The two moments of the sinking move the force 2M/L = 2(${g(r.Ms)})/${v.L} = ${g(r.d)} kN from B to A. R<sub>B</sub> = ${v.w}(${v.L})/2 − ${g(r.d)} = ${say(r.RB)} kN.`,
  ],

  refs: ['Theory of structures: fixed beams, settlement of supports'],

  // Hand-solved: 40; 100; 46.7.
  reference_instance: { vars: { L: 6, EI: 30, s: 8, w: 20 }, answers: ['40.0', '100', '46.7'] },

  status: 'verified',
  bank_version: null,
};
