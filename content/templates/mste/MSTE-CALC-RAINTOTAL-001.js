// MSTE-CALC-RAINTOTAL-001 — rain that becomes weaker: total depth by integration.
// Single item. Original scenario and wording (ROADMAP §3).
import { rainTotal } from '../../../js/models/rainTotal.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-RAINTOTAL-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Rain that becomes weaker: total depth by integration',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 20, max: 80, step: 2, unit: 'mm' },
    b: { min: 0.25, max: 1.5, step: 0.25, unit: 'h' },
    T: { min: 1, max: 6, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the rain clearly becomes weaker', test: (v) => v.T >= 1.5 * v.b && v.T <= 10 * v.b && v.a / v.b <= 160 },
    { rule: 'b is not one hour', test: (v) => v.b !== 1 },
  ],

  stem: 'During a storm the intensity of the rain falls from its peak as i = {a}/(t + {b}), in mm per hour, where t is the time in hours after the start.',

  figure: null,
  model: rainTotal,
  live: null,

  items: [
    {
      ask: 'How much rain falls in the first {T} hours?',
      pick: 'P', unit: 'mm', sig: 3,
      distractors: [
        { name: 'commonLog', value: (v, r) => v.a * Math.log10((v.T + v.b) / v.b) },
        { name: 'noLowerLimit', value: (v, r) => v.a * Math.log(v.T + v.b) },
        { name: 'peakKept', value: (v, r) => r.i0 * v.T },
        { name: 'endIntensity', value: (v, r) => r.i1 * v.T },
        { name: 'meanOfEnds', value: (v, r) => ((r.i0 + r.i1) / 2) * v.T },
        { name: 'noB', value: (v, r) => v.a * Math.log(v.T) },
        { name: 'ratioWithoutB', value: (v, r) => v.a * Math.log(v.T / v.b) },
        { name: 'dropOfIntensity', value: (v, r) => r.i0 - r.i1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The depth is the area under the curve of the intensity: P = ∫₀<sup>T</sup> i dt = ${v.a}∫₀<sup>T</sup> dt/(t + ${v.b}).`,
    `The integral is a logarithm: P = ${v.a} ln[(T + ${v.b})/${v.b}] = ${v.a} ln(${g(v.T + v.b)}/${v.b}).`,
    `P = ${v.a}(${g(Math.log((v.T + v.b) / v.b))}) = ${say(r.P)} mm.`,
  ],

  refs: ['Calculus: integrals that give logarithms'],

  // Hand-solved: 60 ln(3.5/0.5) = 60 ln 7 = 116.755.
  reference_instance: { vars: { a: 60, b: 0.5, T: 3 }, answers: ['117'] },

  status: 'verified',
  bank_version: null,
};
