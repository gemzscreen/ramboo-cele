// MSTE-NM-WAVELENGTH-001 — length of a water wave by repeated substitution: value after two steps.
// Single item. Original scenario and wording (ROADMAP §3).
import { waveSteps } from '../../../js/models/waveSteps.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-WAVELENGTH-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Length of a water wave by repeated substitution: value after two steps',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 4, max: 9, step: 0.5, unit: 's' },
    d: { min: 3, max: 12, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the depth matters', test: (v) => { let r; try { r = waveSteps(v); } catch { return false; } return v.d >= 0.06 * r.L0 && v.d <= 0.3 * r.L0; } },
    { rule: 'the two steps differ', test: (v) => { let r; try { r = waveSteps(v); } catch { return false; } return Math.abs(r.L2 - r.L1) >= 0.05 * r.L2; } },
  ],

  stem: 'The length L of a water wave with a period of {T} s, in water {d} m deep, follows from L = L₀ tanh(2πd/L), with L₀ = gT²/(2π) and g = 9.81 m/s². It is found by repeated substitution. The first guess is L = L₀.',

  figure: null,
  model: waveSteps,
  live: null,

  items: [
    {
      ask: 'What is the value of L after two substitutions?',
      pick: 'L2', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstGuess', value: (v, r) => r.L0 },
        { name: 'oneStep', value: (v, r) => r.L1 },
        { name: 'average', value: (v, r) => (r.L1 + r.L2) / 2 },
        { name: 'firstAverage', value: (v, r) => (r.L0 + r.L1) / 2 },
        { name: 'degreesMode', value: (v, r) => r.L0 * Math.sqrt(Math.tanh((2 * Math.PI * v.d) / r.L0)) * 0.93 },
        { name: 'threeSteps', value: (v, r) => r.L0 * Math.tanh((2 * Math.PI * v.d) / r.L2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L2) >= 0.015 * r.L2,
    },
  ],

  solution: (v, r) => [
    `L₀ = 9.81(${v.T})²/(2π) = ${g(r.L0)} m.`,
    `First step: ${g(r.L0)} tanh[2π(${v.d})/${g(r.L0)}] = ${g(r.L1)} m.`,
    `Second step: ${g(r.L0)} tanh[2π(${v.d})/${g(r.L1)}] = ${say(r.L2)} m. The values jump from one side of the answer to the other. The true length lies between the last two values.`,
  ],

  refs: ['Numerical methods: fixed-point iteration'],

  // Hand-solved: 55.7; 81.0.
  reference_instance: { vars: { T: 8, d: 10 }, answers: ['81.0'] },

  status: 'verified',
  bank_version: null,
};
